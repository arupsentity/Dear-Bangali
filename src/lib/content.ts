// Content repository. Public pages read through these functions. Seed content ships with
// the repo (src/content); when Supabase is configured the same records live in Postgres
// (see scripts/generate-seed-sql.mjs) and editors manage them through /admin.
import "server-only";
import type { Article, GivenName, Gotra, ResearchStatus, SectionKey, Surname } from "./types";
import { ALL_ARTICLES } from "@/content/articles";
import { SURNAMES } from "@/content/surnames";
import { NAMES } from "@/content/names";
import { GOTRAS } from "@/content/gotras";
import { SECTIONS, sectionByKey } from "@/content/sections";
import { REFERENCES } from "@/content/references";
import { fetchPublished } from "./supabase/public";

/** Draft content is never public. Researching entries render as editorial placeholders. */
const PUBLIC: ResearchStatus[] = ["researching", "fact_check_pending", "verified", "published", "needs_revision"];
const isPublic = (s: ResearchStatus) => PUBLIC.includes(s);

async function merged<T extends { slug: string; status: ResearchStatus }>(table: string, seed: T[], key?: (t: T) => string): Promise<T[]> {
  const k = key ?? ((t: T) => t.slug);
  const remote = await fetchPublished<T>(table);
  if (!remote) return seed.filter(x => isPublic(x.status));
  const map = new Map(seed.map(s => [k(s), s]));
  for (const r of remote) map.set(k(r), r); // DB records override seed records
  return [...map.values()].filter(x => isPublic(x.status));
}

export const articleKey = (a: Article) => `${a.section}/${a.slug}`;
export const getArticles = () => merged("articles", ALL_ARTICLES, articleKey);
export const getSurnames = async () => (await merged("surnames", SURNAMES)).sort((a, b) => a.en.localeCompare(b.en));
export const getNames = async () => (await merged("names", NAMES)).sort((a, b) => a.en.localeCompare(b.en));
export const getGotras = () => merged("gotras", GOTRAS);
export const getReferences = async () => REFERENCES;

export async function getSectionArticles(key: SectionKey) {
  return (await getArticles()).filter(a => a.section === key);
}
export async function getArticle(section: SectionKey, slug: string) {
  return (await getArticles()).find(a => a.section === section && a.slug === slug);
}
export async function getSurname(slug: string) { return (await getSurnames()).find(s => s.slug === slug); }
export async function getName(slug: string) { return (await getNames()).find(s => s.slug === slug); }
export async function getGotra(slug: string) { return (await getGotras()).find(s => s.slug === slug); }

export const articlePath = (a: Pick<Article, "section" | "slug">) => `${sectionByKey(a.section).path}${a.slug}/`;
export const surnamePath = (s: Pick<Surname, "slug">) => `/surnames/${s.slug}/`;
export const namePath = (n: Pick<GivenName, "slug">) => `/names/${n.slug}/`;
export const gotraPath = (g: Pick<Gotra, "slug">) => `/gotra/${g.slug}/`;
export { SECTIONS };
