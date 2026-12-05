import "server-only";
import { articlePath, getArticles, getGotras, getNames, getSurnames, gotraPath, namePath, surnamePath, SECTIONS } from "./content";
import { abs, isIndexable } from "./site";

export type UrlEntry = { loc: string; lastmod?: string };

/** Only published/verified, canonical, public URLs — never admin, account, family, search or drafts. */
export async function sitemapGroups(): Promise<Record<string, UrlEntry[]>> {
  const [articles, surnames, names, gotras] = await Promise.all([getArticles(), getSurnames(), getNames(), getGotras()]);
  const ok = articles.filter(a => isIndexable(a.status));
  const art = (pred: (s: string) => boolean) => ok.filter(a => pred(a.section)).map(a => ({ loc: abs(articlePath(a)), lastmod: a.updated }));
  return {
    categories: [{ loc: abs("/") }, ...SECTIONS.map(s => ({ loc: abs(s.path) }))],
    articles: art(s => !["history", "ancient", "dynasties", "temples", "personalities"].includes(s)),
    history: art(s => ["history", "ancient", "dynasties"].includes(s)),
    temples: art(s => s === "temples"),
    personalities: art(s => s === "personalities"),
    surnames: surnames.filter(s => isIndexable(s.status)).map(s => ({ loc: abs(surnamePath(s)), lastmod: s.updated })),
    names: names.filter(n => isIndexable(n.status)).map(n => ({ loc: abs(namePath(n)) })),
    gotra: gotras.filter(g => isIndexable(g.status)).map(g => ({ loc: abs(gotraPath(g)), lastmod: g.updated })),
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export const urlset = (urls: UrlEntry[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`;
export async function sitemapIndex() {
  const groups = await sitemapGroups();
  const today = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(groups).map(k => `  <sitemap><loc>${abs(`/sitemaps/${k}.xml`)}</loc><lastmod>${today}</lastmod></sitemap>`).join("\n")}\n</sitemapindex>\n`;
}
export const xml = (body: string) => new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=3600" } });
