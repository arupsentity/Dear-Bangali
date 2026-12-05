# Dear Bangali · ডিয়ার বাঙালি

**Our Roots. Our History. Our Identity.**

A research-driven Bengali heritage platform: surnames, names, gotra and lineage, the history of Bengal, religion, deities, temples, festivals, language, literature, culture, a private family archive, and an editorial CMS.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript | SSR plus static generation for ~640 editorial pages. Built-in metadata API. Runs as a plain Node app on Hostinger. |
| Data | Supabase (Postgres, Auth, Storage) | Row Level Security, auth with email verification, private storage buckets |
| Search | In-process index with spelling-variant keys (`src/lib/translit.ts`) and Postgres FTS/trigram indexes for the DB | Handles Bengali Unicode, Roman transliteration, variants (Mukherjee = Mukhopadhyay = মুখোপাধ্যায়) and partial matches |
| AI | Anthropic Claude (`@anthropic-ai/sdk`), server-side only | Answers are drawn only from site articles, with citations. Disabled when no key is set. |
| Map | Leaflet + OpenStreetMap tiles | |
| Fonts | Self-hosted via Fontsource: Noto Serif/Sans Bengali, Cormorant Garamond, Inter | No third-party font requests, no layout shift from late swaps |

TanStack Start was the preferred framework in the brief. Next.js was chosen instead because it is mature on Hostinger's Node.js hosting and covers SSR, SSG, sitemaps and metadata with less custom code.

## Brand

The logo is the Bengali wordmark **ডিয়ার বাঙালি** and nothing else. There is no separate icon. `scripts/build-wordmark.mjs` shapes the text with HarfBuzz using Noto Serif Bengali Bold, so the ি vowel sign and conjuncts render exactly as the font intends. It then outlines the glyphs to SVG paths, which means the logo looks identical on every device, with or without the font installed.

Outputs go to `public/brand/`, as SVG and 2400px PNG:
- full lockup with the DEAR BANGALI secondary wordmark, in maroon, ivory and gold, with transparent or solid backgrounds
- Bengali-only versions
- tight-cropped versions

Run `npm run wordmark` to regenerate.

The favicon (`public/icon.svg`) uses the wordmark's own opening glyphs, because a favicon is too small for the full wordmark.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values (see below)
npm run dev                  # http://localhost:3000
npm test                     # content-integrity + transliteration tests
npm run build && npm start   # production
```

The site runs without Supabase, serving the bundled seed content. Accounts, the family archive, the CMS and community submissions need Supabase.

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Canonical origin, e.g. `https://dearbangali.com` (canonicals, sitemaps, JSON-LD) |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Anon key. Safe in the browser because RLS enforces access. |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Research-gap logging only. Never exposed to the client. |
| `CONTENT_SOURCE` | server | `supabase` to read editorial content from the DB (CMS edits go live). Unset means bundled seed content. |
| `FORM_SIGNING_SECRET` | **server only** | HMAC secret for form timing tokens (long random string) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | public / **server only** | Cloudflare Turnstile for suspicious submissions (optional) |
| `ANTHROPIC_API_KEY` | **server only** | Enables the research assistant. Empty means disabled. |
| `ANTHROPIC_MODEL` | server | Defaults to `claude-opus-5-5` |
| `INDEX_UNVERIFIED` | server | Keep `false`. Only verified or published content is indexed. |
| `AI_TRAINING_CRAWLERS` | server | `allow` (default) or `disallow`. Search and answer crawlers are always allowed. |

Only `NEXT_PUBLIC_*` values reach the browser. Everything else is read in server-only modules, which import `server-only` so they cannot be bundled into client code.

## Database (Supabase)

1. Create a Supabase project.
2. Run the migrations in order, using the SQL editor or the CLI (`supabase db push`):
   - `supabase/migrations/0001_schema.sql`: tables, constraints, foreign keys, indexes
   - `supabase/migrations/0002_security.sql`: RLS policies, workflow guard, audit triggers, public views, storage buckets and policies, `admin_stats()`
3. Load the seed: `supabase/seed.sql`. Regenerate it with `node scripts/generate-seed-sql.mjs` after editing `src/content`.
4. Auth settings: turn on **email confirmations** and set the Site URL and redirect URL to `https://YOUR-DOMAIN/account/callback/`.
5. Make yourself an admin. Sign up on the site, then run this in the SQL editor:
   ```sql
   update public.user_profiles set role = 'super_admin' where id = (select id from auth.users where email = 'you@example.com');
   ```
6. Set `CONTENT_SOURCE=supabase` once you want CMS edits to drive the public site.

**Tables:** the 33 required tables plus `research_gaps`:
- `users` is a view over `user_profiles`, extending `auth.users`
- `references`, `articles`, `article_translations`, `article_sources`
- `surnames`, `surname_variants`, `surname_references`, `names`, `name_meanings`, `gotras`, `pravara`
- `historical_periods`, `dynasties`, `historical_events`, `historical_places`, `personalities`, `biographies`, `temples`, `religious_traditions`, `deities`, `cultural_categories`
- `genealogy_profiles`, `family_members`, `family_relationships`, `family_documents`
- `community_submissions`, `editorial_reviews`, `media_assets`, `search_index`, `redirects`, `audit_logs`

Editorial entities keep structured columns for querying, plus a typed `doc` JSONB that the site renders.

**Security model, enforced in Postgres:**
- Anonymous users read non-draft editorial rows only.
- Staff roles write. Only Super Admin and Research Editor can set `verified` or `published` (trigger `guard_status`), and every status change is logged to `editorial_reviews`.
- Every write to an administrative table is recorded in `audit_logs` by a trigger. Clients cannot modify the log.
- Only a Super Admin can change roles (trigger `guard_role`).
- Genealogy tables are **owner-only**. Staff have no access. A profile can become public only with a recorded consent timestamp (CHECK constraint).
- Family documents live in a private bucket, under paths prefixed with the owner's user id. They are served only through 5-minute signed URLs.

All of this was verified against an embedded Postgres (PGlite) during development:
- migrations, seed and views load cleanly
- members cannot write articles, promote themselves or read drafts
- users cannot see each other's genealogy, and neither can editors
- publishing without consent is blocked
- content editors cannot publish
- reviews and audit rows are recorded

**Backups:** turn on Supabase daily backups or Point-in-Time Recovery. For an off-site copy, schedule `supabase db dump --data-only > backup.sql` (or `pg_dump`) to a private location. Also back up the `family-documents` bucket, and test restores quarterly.

## Deploying to Hostinger (GitHub)

1. Push this repository to GitHub. `.env*` files are git-ignored.
2. In hPanel, go to **Websites → Add website → Node.js app** (Business or Cloud plan) and choose **Import from GitHub**. Select the repository and branch.
3. Build settings:
   - Node version **20.9 or later** (22 LTS recommended)
   - install: `npm ci`
   - build: `npm run build`
   - start: `npm start` (Next.js reads `PORT` from the environment)
4. Add every environment variable from the table above in the app's **Environment variables** panel.
5. Connect your domain and enable SSL. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` origin and redeploy, because canonicals and sitemaps are built from it.
6. After deploying, check:
   - `/robots.txt`, `/sitemap-index.xml` and `/llms.txt` load
   - `/admin/` redirects to sign-in
   - a private archive URL returns noindex headers
7. Submit `https://YOUR-DOMAIN/sitemap-index.xml` to Google Search Console and Bing Webmaster Tools.

**Rate limiting:** the built-in limiter keeps its counts in memory, which is correct for a single Node instance. If you scale to several instances, move it to Redis or Upstash (`src/lib/security.ts`). If you put Cloudflare in front, keep "Bot Fight Mode" off for verified bots so that legitimate crawlers aren't challenged.

**Redirects** added in the CMS take effect on the next build or redeploy.

## SEO, AEO and GEO

- **Per page:** unique title and description, canonical URL, one H1, Open Graph and Twitter tags, and breadcrumbs.
- **JSON-LD:** Organization, WebSite with SearchAction, CollectionPage, Article and BreadcrumbList. Person markup carries only recorded dates; disputed death dates are left out. Place markup is added only for verified coordinates. FAQPage markup is deliberately not used; FAQs are visible content only.
- **Robots and sitemaps:** `/robots.txt` allows search and answer crawlers, sets the training-crawler policy from an environment variable, and blocks private paths. `/sitemap.xml` and `/sitemap-index.xml` point to `/sitemaps/{categories,articles,history,temples,personalities,surnames,names,gotra}.xml`.
- **Indexing rule:** only **verified or published** entries go into sitemaps and get `index`. Everything else is served with `noindex, follow` and shows its research status. All seed content is currently `fact_check_pending` or `researching`, so the sitemaps contain only the section hubs until editors verify entries.
- **LLM files:** `/llms.txt` and `/llms-full.txt` describe the site, its methodology, citation policy and usage terms. They contain no personal data.
- **Private routes:** admin, account, the family archive, search, contribute and API routes all send an `X-Robots-Tag: noindex` header.

## Editorial workflow

The statuses are Draft → Researching → Fact-check pending → Verified → Published, with Needs revision as a side state.

The CMS is at `/admin/` and has:
- a dashboard with counts, the status breakdown, searches with no results, and the backlog
- editors for articles, surnames, names and gotras
- sources and redirects
- a media library, which requires a licence and credit, and flags reconstructions and AI-generated images
- the community submissions queue
- the audit log
- users and roles

Roles are Super Admin, Research Editor, Historical Researcher, Content Editor, Translator, Contributor and Member.

**Content policy:**
- Never fabricate origins, gotras, genealogies, dates, temple histories, scriptural references, quotations or citations.
- Never infer gotra, caste, religion, community or lineage from a surname.
- Label claims as documented, scholarly interpretation, traditional belief, family oral history or uncertain.
- AI-assisted text must pass editorial review before publication.

## What's in the seed content

| | Count | Status |
|---|---|---|
| Articles (history, regions, dynasties, personalities, language and literature, religion, deities, temples, festivals, culture, food, architecture, folklore, family traditions, gotra concepts) | 153 | Fact-check pending |
| Surnames | 177 | Mostly Researching. 37 carry a cautious word-meaning note. |
| First names | 259 | Fact-check pending |
| Gotras | 12 | Fact-check pending |
| References (real works and institutions; bibliographic details are marked unverified until checked) | 21 | |

The seed content was drafted with AI assistance and is **not yet verified**. Editors should fact-check each entry against the cited sources, add page-level citations, then move it to Verified and Published.

## Imagery

All illustrations on the site are original SVG compositions, captioned as such: the riverscape with a chala temple, manuscript leaves, a terracotta pattern, a lamp and a map. Deities are never drawn as decoration.

For authentic historical artwork, such as Kalighat paintings, Patachitra and terracotta panels, upload public-domain or licensed images through the media library with a credit and licence.
