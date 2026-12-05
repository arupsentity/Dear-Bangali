-- =====================================================================
-- Triggers, Row Level Security, public views, storage policies
-- =====================================================================

-- updated_at
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
do $$ declare t text; begin
  foreach t in array array['user_profiles','references','articles','surnames','names','gotras','genealogy_profiles','family_members'] loop
    execute format('create trigger touch_%1$s before update on public.%2$I for each row execute function public.touch_updated_at()', replace(t,'"',''), t);
  end loop;
end $$;

-- Full-text vector for articles (simple config: works for English + Bengali Unicode tokens)
create or replace function public.articles_tsv() returns trigger language plpgsql as $$
begin
  new.search_tsv :=
    setweight(to_tsvector('simple', coalesce(new.title,'') || ' ' || coalesce(new.title_bn,'')), 'A') ||
    setweight(to_tsvector('simple', coalesce(new.answer,'')), 'B') ||
    setweight(to_tsvector('simple', coalesce(new.doc->>'body','')), 'C');
  return new;
end $$;
create trigger articles_tsv before insert or update on public.articles for each row execute function public.articles_tsv();

-- Editorial workflow guard: only Super Admin / Research Editor may verify or publish,
-- and every status change is recorded in editorial_reviews.
create or replace function public.guard_status() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if; -- service role / migrations
  if (tg_op = 'INSERT' or new.status is distinct from old.status) and new.status in ('verified','published') and not public.can_publish() then
    raise exception 'Only research editors can mark content verified or published';
  end if;
  if tg_op = 'UPDATE' and new.status is distinct from old.status then
    insert into public.editorial_reviews(entity_table, entity_id, from_status, to_status, reviewer_id)
    values (tg_table_name, new.id, old.status, new.status, auth.uid());
  end if;
  return new;
end $$;
do $$ declare t text; begin
  foreach t in array array['articles','surnames','names','gotras'] loop
    execute format('create trigger guard_status_%1$s before insert or update on public.%1$I for each row execute function public.guard_status()', t);
  end loop;
end $$;

-- Audit log for every write to administrative tables
create or replace function public.audit() returns trigger language plpgsql security definer set search_path = public as $$
declare rid text;
begin
  rid := coalesce(to_jsonb(new)->>'id', to_jsonb(old)->>'id', to_jsonb(new)->>'slug', to_jsonb(new)->>'source', to_jsonb(new)->>'key');
  insert into public.audit_logs(actor_id, actor_role, action, entity_table, entity_id, diff)
  values (auth.uid(), case when auth.uid() is null then null else public.current_role_name() end, lower(tg_op), tg_table_name, rid,
          case tg_op when 'DELETE' then jsonb_build_object('old', to_jsonb(old)) when 'INSERT' then jsonb_build_object('new', to_jsonb(new))
               else jsonb_build_object('old', to_jsonb(old), 'new', to_jsonb(new)) end);
  return coalesce(new, old);
end $$;
do $$ declare t text; begin
  foreach t in array array['references','articles','article_translations','article_sources','surnames','surname_variants','surname_references','names','name_meanings','gotras','pravara','dynasties','historical_places','historical_events','personalities','biographies','religious_traditions','deities','temples','cultural_categories','media_assets','redirects','user_profiles','community_submissions'] loop
    execute format('create trigger audit_%1$s after insert or update or delete on public.%2$I for each row execute function public.audit()', replace(t,'"',''), t);
  end loop;
end $$;

-- Prevent members from escalating their own role
create or replace function public.guard_role() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and new.role is distinct from old.role and public.current_role_name() <> 'super_admin' then
    raise exception 'Only a Super Admin can change roles';
  end if;
  return new;
end $$;
create trigger guard_role before update on public.user_profiles for each row execute function public.guard_role();

-- Research gap recorder (callable only with service role from the server)
create or replace function public.note_research_gap(p_kind text, p_term text) returns void
language sql security definer set search_path = public as $$
  insert into public.research_gaps(kind, term) values (p_kind, left(lower(p_term), 80))
  on conflict (kind, term) do update set hits = research_gaps.hits + 1, last_seen = now();
$$;
revoke all on function public.note_research_gap(text, text) from public, anon, authenticated;

-- ---------- RLS ----------
do $$ declare t text; begin
  foreach t in array array['user_profiles','references','historical_periods','cultural_categories','articles','article_translations','article_sources','surnames','surname_variants','surname_references','names','name_meanings','gotras','pravara','dynasties','historical_places','historical_events','personalities','biographies','religious_traditions','deities','temples','genealogy_profiles','family_members','family_relationships','family_documents','community_submissions','editorial_reviews','media_assets','search_index','research_gaps','redirects','audit_logs'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- Editorial entities: anyone may read non-draft rows; staff read/write everything.
do $$ declare t text; begin
  foreach t in array array['articles','surnames','names','gotras','dynasties','historical_places','historical_events','personalities','religious_traditions','deities','temples'] loop
    execute format('create policy "public read non-draft" on public.%I for select using (status <> ''draft'')', t);
    execute format('create policy "staff read all" on public.%I for select to authenticated using (public.is_staff())', t);
    execute format('create policy "staff insert" on public.%I for insert to authenticated with check (public.is_staff())', t);
    execute format('create policy "staff update" on public.%I for update to authenticated using (public.is_staff()) with check (public.is_staff())', t);
    execute format('create policy "editors delete drafts" on public.%I for delete to authenticated using (public.can_publish() and status = ''draft'')', t);
  end loop;
end $$;
-- Child/lookup tables: public read, staff write
do $$ declare t text; begin
  foreach t in array array['references','historical_periods','cultural_categories','article_sources','surname_variants','surname_references','name_meanings','pravara','biographies','media_assets','redirects'] loop
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('create policy "staff write" on public.%I for all to authenticated using (public.is_staff()) with check (public.is_staff())', t);
  end loop;
end $$;
create policy "public read published translations" on public.article_translations for select using (status in ('verified','published'));
create policy "staff translations" on public.article_translations for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "public read index" on public.search_index for select using (status <> 'draft');
create policy "staff index" on public.search_index for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Profiles: users see/edit their own; staff can see all; only super_admin changes roles (trigger).
create policy "own profile" on public.user_profiles for select to authenticated using (id = auth.uid() or public.is_staff());
create policy "update own profile" on public.user_profiles for update to authenticated using (id = auth.uid() or public.current_role_name() = 'super_admin');

-- Private genealogy: owner only. Public only with explicit consent recorded.
create policy "owner all" on public.genealogy_profiles for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "consented public profiles" on public.genealogy_profiles for select using (visibility = 'public' and publish_consent_at is not null);
create policy "owner all" on public.family_members for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid() and exists (select 1 from public.genealogy_profiles p where p.id = profile_id and p.owner_id = auth.uid()));
create policy "owner all" on public.family_relationships for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid() and exists (select 1 from public.family_members m where m.id = from_member and m.owner_id = auth.uid()) and exists (select 1 from public.family_members m where m.id = to_member and m.owner_id = auth.uid()));
create policy "owner all" on public.family_documents for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid() and storage_path like auth.uid()::text || '/%');
-- NOTE: staff deliberately get NO access to private genealogy tables.

-- Community submissions: authenticated users create & read their own; staff moderate.
create policy "submit" on public.community_submissions for insert to authenticated with check (user_id = auth.uid() and status = 'pending');
create policy "read own" on public.community_submissions for select to authenticated using (user_id = auth.uid() or public.is_staff());
create policy "moderate" on public.community_submissions for update to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "staff read reviews" on public.editorial_reviews for select to authenticated using (public.is_staff());
create policy "staff add review" on public.editorial_reviews for insert to authenticated with check (public.is_staff() and reviewer_id = auth.uid());
create policy "staff read gaps" on public.research_gaps for select to authenticated using (public.is_staff());
create policy "admins read audit" on public.audit_logs for select to authenticated using (public.current_role_name() in ('super_admin','research_editor'));
-- audit_logs: no insert/update/delete policies -> only SECURITY DEFINER trigger writes; immutable to clients.

-- ---------- Public read views (what the site's anonymous client reads) ----------
create view public.articles_public with (security_invoker = true) as
  select doc || jsonb_build_object('status', status, 'section', section, 'slug', slug, 'updated', to_char(updated_at, 'YYYY-MM-DD')) as doc from public.articles where status <> 'draft';
create view public.surnames_public with (security_invoker = true) as
  select doc || jsonb_build_object('status', status, 'slug', slug, 'updated', to_char(updated_at, 'YYYY-MM-DD')) as doc from public.surnames where status <> 'draft';
create view public.names_public with (security_invoker = true) as
  select doc || jsonb_build_object('status', status, 'slug', slug) as doc from public.names where status <> 'draft';
create view public.gotras_public with (security_invoker = true) as
  select doc || jsonb_build_object('status', status, 'slug', slug, 'updated', to_char(updated_at, 'YYYY-MM-DD')) as doc from public.gotras where status <> 'draft';

-- ---------- Storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('family-documents', 'family-documents', false, 10485760, array['image/jpeg','image/png','image/webp','application/pdf']),
  ('media', 'media', true, 10485760, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;
create policy "family docs owner read" on storage.objects for select to authenticated using (bucket_id = 'family-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "family docs owner write" on storage.objects for insert to authenticated with check (bucket_id = 'family-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "family docs owner delete" on storage.objects for delete to authenticated using (bucket_id = 'family-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media staff write" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_staff());
create policy "media staff delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_staff());

-- Admin analytics (staff only; aggregates, no private genealogy content)
create or replace function public.admin_stats() returns jsonb language sql stable security definer set search_path = public as $$
  select case when not public.is_staff() then null else jsonb_build_object(
    'articles', (select count(*) from articles), 'published', (select count(*) from articles where status in ('verified','published')),
    'surnames', (select count(*) from surnames), 'names', (select count(*) from names), 'gotras', (select count(*) from gotras),
    'references', (select count(*) from "references"), 'events', (select count(*) from historical_events),
    'by_status', (select jsonb_object_agg(status, n) from (select status, count(*) n from articles group by status) s),
    'submissions_pending', (select count(*) from community_submissions where status = 'pending'),
    'backlog', (select count(*) from articles where status in ('draft','researching','fact_check_pending','needs_revision')),
    'top_gaps', (select coalesce(jsonb_agg(g), '[]') from (select kind, term, hits from research_gaps order by hits desc limit 25) g),
    'profiles_total', (select count(*) from genealogy_profiles) -- count only, never content
  ) end
$$;
