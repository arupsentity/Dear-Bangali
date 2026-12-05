-- =====================================================================
-- Dear Bangali — core schema
-- Editorial entities keep structured columns for querying + a `doc` JSONB
-- holding the full typed record the site renders (src/lib/types.ts).
-- =====================================================================
create extension if not exists pg_trgm;
create extension if not exists unaccent;

create type research_status as enum ('draft','researching','fact_check_pending','verified','published','needs_revision');
create type app_role as enum ('super_admin','research_editor','historical_researcher','content_editor','translator','contributor','member');
create type visibility as enum ('private','shared','public');
create type claim_kind as enum ('documented','scholarly','traditional','oral','uncertain');

-- ---------- Users ----------
-- `users` is Supabase's auth.users. user_profiles extends it 1:1.
create table public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  role app_role not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create view public.users with (security_invoker = true) as
  select id, display_name, role, created_at from public.user_profiles;

-- Role helpers (SECURITY DEFINER so policies can call them without recursion)
create or replace function public.current_role_name() returns app_role
language sql stable security definer set search_path = public as $$
  select coalesce((select role from public.user_profiles where id = auth.uid()), 'member'::app_role)
$$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select public.current_role_name() in ('super_admin','research_editor','historical_researcher','content_editor','translator')
$$;
create or replace function public.can_publish() returns boolean
language sql stable security definer set search_path = public as $$
  select public.current_role_name() in ('super_admin','research_editor')
$$;

-- New auth user -> profile row
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.user_profiles (id, display_name) values (new.id, left(coalesce(new.raw_user_meta_data->>'display_name', ''), 80));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------- Shared editorial columns ----------
-- (repeated per table for clarity and FK-ability)

create table public."references" (
  id text primary key check (id ~ '^[a-z0-9-]{2,80}$'),
  title text not null check (char_length(title) between 2 and 400),
  author text, publisher text, publication_date text,
  url text check (url is null or url ~ '^https://'),
  archival_id text,
  source_type text not null check (source_type in ('encyclopedia','archive','book','journal','government','manuscript','census','gazetteer','website','institution')),
  subjects text[] not null default '{}',
  verification text not null default 'unverified' check (verification in ('verified','unverified','to_locate')),
  note text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.historical_periods (
  key text primary key check (key in ('ancient','early-medieval','sultanate','mughal','colonial','modern')),
  title text not null, title_bn text, start_year int, end_year int, sort int not null
);
insert into public.historical_periods values
 ('ancient','Ancient Bengal','প্রাচীন বাংলা',null,600,1),('early-medieval','Early medieval','আদি মধ্যযুগ',600,1204,2),
 ('sultanate','Sultanate','সুলতানি আমল',1204,1576,3),('mughal','Mughal & Nawabi','মুঘল ও নবাবি আমল',1576,1757,4),
 ('colonial','Colonial Bengal','ঔপনিবেশিক বাংলা',1757,1947,5),('modern','Modern Bengal','আধুনিক বাংলা',1947,null,6);

create table public.cultural_categories (
  key text primary key check (key ~ '^[a-z-]{2,40}$'),
  path text not null unique check (path ~ '^/[a-z-]+/$'),
  title text not null, title_bn text not null, intro text not null, grp text not null
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  section text not null references public.cultural_categories(key) on update cascade,
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind text not null,
  title text not null check (char_length(title) between 2 and 200),
  title_bn text,
  answer text not null check (char_length(answer) between 20 and 1200),
  period text references public.historical_periods(key),
  tradition text,
  status research_status not null default 'draft',
  doc jsonb not null,
  search_tsv tsvector,
  meta_title text check (meta_title is null or char_length(meta_title) <= 70),
  meta_description text check (meta_description is null or char_length(meta_description) <= 170),
  created_by uuid references auth.users(id), updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique (section, slug)
);
create index articles_status_idx on public.articles(status);
create index articles_section_idx on public.articles(section, status);
create index articles_tsv_idx on public.articles using gin(search_tsv);
create index articles_title_trgm on public.articles using gin(title gin_trgm_ops);

create table public.article_translations (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  locale text not null check (locale in ('bn','en')),
  title text not null, answer text not null, doc jsonb not null,
  status research_status not null default 'draft',
  translator_id uuid references auth.users(id),
  updated_at timestamptz not null default now(),
  unique (article_id, locale)
);

create table public.article_sources (
  article_id uuid not null references public.articles(id) on delete cascade,
  reference_id text not null references public."references"(id) on update cascade,
  locator text, -- page / folio / section, added at fact-check
  primary key (article_id, reference_id)
);

create table public.surnames (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  en text not null, bn text not null check (bn ~ '[ঀ-৿]'),
  form_of text references public.surnames(slug) on update cascade,
  status research_status not null default 'researching',
  doc jsonb not null,
  key_roman text, key_bn text,
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index surnames_status_idx on public.surnames(status);
create index surnames_en_trgm on public.surnames using gin(en gin_trgm_ops);
create index surnames_key_idx on public.surnames(key_roman);
create table public.surname_variants (
  surname_id uuid not null references public.surnames(id) on delete cascade,
  variant text not null, script text not null check (script in ('latn','beng')),
  primary key (surname_id, variant)
);
create index surname_variants_trgm on public.surname_variants using gin(variant gin_trgm_ops);
create table public.surname_references (
  surname_id uuid not null references public.surnames(id) on delete cascade,
  reference_id text not null references public."references"(id) on update cascade,
  primary key (surname_id, reference_id)
);

create table public.names (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  en text not null, bn text not null check (bn ~ '[ঀ-৿]'),
  gender text not null check (gender in ('male','female','neutral')),
  origin text not null check (origin in ('sanskrit','bengali','perso-arabic','other')),
  status research_status not null default 'draft',
  doc jsonb not null,
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index names_en_trgm on public.names using gin(en gin_trgm_ops);
create table public.name_meanings (
  id uuid primary key default gen_random_uuid(),
  name_id uuid not null references public.names(id) on delete cascade,
  meaning text not null, etymology text, language text,
  reference_id text references public."references"(id)
);

create table public.gotras (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  en text not null, bn text not null, rishi text not null,
  status research_status not null default 'draft',
  doc jsonb not null,
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.pravara (
  id uuid primary key default gen_random_uuid(),
  gotra_id uuid not null references public.gotras(id) on delete cascade,
  rishis text[] not null, tradition_note text, reference_id text references public."references"(id),
  claim claim_kind not null default 'traditional'
);

-- Entity tables linked to articles (entity graph). Each has an optional article for its page.
create table public.dynasties (
  id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null, name_bn text,
  period text references public.historical_periods(key), start_label text, end_label text,
  article_id uuid references public.articles(id) on delete set null, status research_status not null default 'draft'
);
create table public.historical_places (
  id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null, name_bn text,
  lat double precision check (lat between -90 and 90), lng double precision check (lng between -180 and 180),
  coords_verified boolean not null default false, district text, country text check (country in ('IN','BD')),
  article_id uuid references public.articles(id) on delete set null, status research_status not null default 'draft'
);
create table public.historical_events (
  id uuid primary key default gen_random_uuid(), slug text not null unique, title text not null,
  date_label text not null, year int, period text references public.historical_periods(key),
  place_id uuid references public.historical_places(id), dynasty_id uuid references public.dynasties(id),
  article_id uuid references public.articles(id) on delete set null, claim claim_kind not null default 'documented',
  status research_status not null default 'draft'
);
create table public.personalities (
  id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null, name_bn text,
  birth_date text, death_date text, dates_verified boolean not null default false,
  birthplace_id uuid references public.historical_places(id), occupations text[] not null default '{}',
  article_id uuid references public.articles(id) on delete set null, status research_status not null default 'draft'
);
create table public.biographies (
  id uuid primary key default gen_random_uuid(),
  personality_id uuid not null references public.personalities(id) on delete cascade,
  article_id uuid not null references public.articles(id) on delete cascade, unique (personality_id)
);
create table public.religious_traditions (
  id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null, name_bn text,
  article_id uuid references public.articles(id) on delete set null, status research_status not null default 'draft'
);
create table public.deities (
  id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null, name_bn text,
  tradition_id uuid references public.religious_traditions(id),
  article_id uuid references public.articles(id) on delete set null, status research_status not null default 'draft'
);
create table public.temples (
  id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null, name_bn text,
  place_id uuid references public.historical_places(id), tradition_id uuid references public.religious_traditions(id),
  deity_id uuid references public.deities(id), visiting_info text, visiting_verified_at date,
  article_id uuid references public.articles(id) on delete set null, status research_status not null default 'draft'
);

-- ---------- Private genealogy (owner-only) ----------
create table public.genealogy_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  surname text not null check (char_length(surname) <= 80),
  input jsonb not null default '{}', report jsonb,
  visibility visibility not null default 'private',
  publish_consent_at timestamptz, -- explicit consent required before visibility='public'
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (visibility <> 'public' or publish_consent_at is not null)
);
create index genealogy_owner_idx on public.genealogy_profiles(owner_id);
create table public.family_members (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.genealogy_profiles(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  name_bn text check (char_length(name_bn) <= 120),
  gender text check (gender in ('male','female','other','unknown')),
  birth_date text check (char_length(birth_date) <= 20), death_date text check (char_length(death_date) <= 20),
  ancestral_village text check (char_length(ancestral_village) <= 120),
  gotra_reported text check (char_length(gotra_reported) <= 60),
  oral_history text check (char_length(oral_history) <= 20000),
  source_note text check (char_length(source_note) <= 2000),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index family_members_profile_idx on public.family_members(profile_id);
create table public.family_relationships (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  from_member uuid not null references public.family_members(id) on delete cascade,
  to_member uuid not null references public.family_members(id) on delete cascade,
  kind text not null check (kind in ('parent_of','spouse_of')),
  check (from_member <> to_member), unique (from_member, to_member, kind)
);
create table public.family_documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  profile_id uuid not null references public.genealogy_profiles(id) on delete cascade,
  member_id uuid references public.family_members(id) on delete set null,
  storage_path text not null unique check (storage_path ~ '^[0-9a-f-]{36}/'),
  title text not null check (char_length(title) <= 200), mime text not null check (mime in ('image/jpeg','image/png','image/webp','application/pdf')),
  bytes int not null check (bytes > 0 and bytes <= 10485760),
  created_at timestamptz not null default now()
);

-- ---------- Community, editorial, media, search, redirects, audit ----------
create table public.community_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('correction','new_surname','new_name','source','family_history','other')),
  target_path text check (target_path ~ '^/[a-z0-9/-]*$'),
  body text not null check (char_length(body) between 10 and 5000),
  status text not null default 'pending' check (status in ('pending','accepted','rejected','spam')),
  reviewed_by uuid references auth.users(id), reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.editorial_reviews (
  id uuid primary key default gen_random_uuid(),
  entity_table text not null check (entity_table in ('articles','surnames','names','gotras')),
  entity_id uuid not null,
  from_status research_status, to_status research_status not null,
  note text check (char_length(note) <= 4000),
  reviewer_id uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);
create index editorial_reviews_entity_idx on public.editorial_reviews(entity_table, entity_id);
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  alt text not null check (char_length(alt) between 3 and 300),
  credit text not null, license text not null check (license in ('public-domain','cc-by','cc-by-sa','licensed','authorised','studio')),
  source_url text check (source_url is null or source_url ~ '^https://'),
  is_reconstruction boolean not null default false,
  is_ai_generated boolean not null default false,
  width int, height int,
  uploaded_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create table public.search_index (
  path text primary key, type text not null, title text not null, title_bn text, summary text,
  roman_keys text[] not null default '{}', bengali_keys text[] not null default '{}',
  status research_status not null, tsv tsvector, updated_at timestamptz not null default now()
);
create index search_index_tsv on public.search_index using gin(tsv);
create index search_index_roman on public.search_index using gin(roman_keys);
create index search_index_title_trgm on public.search_index using gin(title gin_trgm_ops);
create table public.research_gaps (
  kind text not null check (kind in ('search','surname')), term text not null check (char_length(term) <= 80),
  hits int not null default 1, first_seen timestamptz not null default now(), last_seen timestamptz not null default now(),
  primary key (kind, term)
);
create table public.redirects (
  source text primary key check (source ~ '^/'), destination text not null check (destination ~ '^/'),
  permanent boolean not null default true, created_at timestamptz not null default now()
);
create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid, actor_role app_role, action text not null, entity_table text not null, entity_id text,
  diff jsonb, created_at timestamptz not null default now()
);
create index audit_logs_created_idx on public.audit_logs(created_at desc);
