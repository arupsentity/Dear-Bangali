import "server-only";
import { bengaliKey, bengaliToRoman, hasBengali, romanKey } from "./translit";
import { articlePath, getArticles, getGotras, getNames, getSurnames, gotraPath, namePath, surnamePath, SECTIONS } from "./content";
import type { ResearchStatus } from "./types";

export type SearchType = "surname" | "name" | "gotra" | "article" | "section";
export interface SearchDoc {
  type: SearchType; title: string; titleBn?: string; path: string; summary: string;
  category: string; status: ResearchStatus;
  rkeys: string[]; bkeys: string[]; words: string;
}
export interface SearchHit extends Omit<SearchDoc, "rkeys" | "bkeys" | "words"> { score: number }

let cache: { at: number; docs: SearchDoc[] } | null = null;

const mk = (d: Omit<SearchDoc, "rkeys" | "bkeys" | "words"> & { aliases?: string[]; bnAliases?: string[]; text?: string }): SearchDoc => {
  const roman = [d.title, ...(d.aliases ?? [])];
  const bn = [d.titleBn, ...(d.bnAliases ?? [])].filter(Boolean) as string[];
  return {
    type: d.type, title: d.title, titleBn: d.titleBn, path: d.path, summary: d.summary, category: d.category, status: d.status,
    rkeys: [...new Set([...roman.flatMap(t => [romanKey(t), ...t.split(/[\s-]+/).map(romanKey)]), ...bn.map(b => romanKey(bengaliToRoman(b)))].filter(Boolean))],
    bkeys: [...new Set(bn.map(bengaliKey).filter(Boolean))],
    words: `${roman.join(" ")} ${d.text ?? ""}`.toLowerCase(),
  };
};

export async function getIndex(): Promise<SearchDoc[]> {
  if (cache && Date.now() - cache.at < 5 * 60_000) return cache.docs;
  const [surnames, names, gotras, articles] = await Promise.all([getSurnames(), getNames(), getGotras(), getArticles()]);
  const docs: SearchDoc[] = [
    ...SECTIONS.map(s => mk({ type: "section", title: s.title, titleBn: s.titleBn, path: s.path, summary: s.intro, category: "Section", status: "published", text: s.intro })),
    ...surnames.map(s => mk({
      type: "surname", title: s.en, titleBn: s.bn, path: surnamePath(s), category: "Surname", status: s.status,
      summary: s.formOf ? `Bengali surname (${s.bn}); a common form of ${s.formOf.replace(/-/g, " ")}.` : `Bengali surname — ${s.bn}.`,
      aliases: s.variants, bnAliases: [...(s.bnVariants ?? []), ...(s.formOf ? [surnames.find(c => c.slug === s.formOf)?.bn ?? ""] : [])].filter(Boolean),
    })),
    ...names.map(n => mk({ type: "name", title: n.en, titleBn: n.bn, path: namePath(n), category: `Name · ${n.gender}`, status: n.status, summary: n.meaning, text: n.meaning })),
    ...gotras.map(g => mk({ type: "gotra", title: `${g.en} gotra`, titleBn: g.bn, path: gotraPath(g), category: "Gotra", status: g.status, summary: g.summary[0]?.text ?? "", aliases: [g.en, g.rishi] })),
    ...articles.map(a => mk({
      type: "article", title: a.title, titleBn: a.titleBn, path: articlePath(a), summary: a.answer, status: a.status,
      category: SECTIONS.find(s => s.key === a.section)?.nav ?? "Article",
      text: `${a.answer} ${a.body.map(b => b.heading).join(" ")} ${a.geo?.district ?? ""}`,
    })),
  ];
  cache = { at: Date.now(), docs };
  return docs;
}

function lev(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

const STATUS_BOOST: Partial<Record<ResearchStatus, number>> = { published: 12, verified: 10, fact_check_pending: 4, researching: 0 };
const TYPE_BOOST: Record<SearchType, number> = { surname: 6, gotra: 5, name: 3, article: 4, section: 2 };

export async function search(q: string, opts: { type?: SearchType; limit?: number } = {}): Promise<SearchHit[]> {
  const query = q.trim().slice(0, 80);
  if (!query) return [];
  const docs = await getIndex();
  const bn = hasBengali(query);
  const bq = bn ? bengaliKey(query) : "";
  const rq = romanKey(bn ? bengaliToRoman(query) : query);
  const lower = query.toLowerCase();
  const hits: SearchHit[] = [];
  for (const d of docs) {
    if (opts.type && d.type !== opts.type) continue;
    let s = 0;
    if (bn && bq) {
      for (const k of d.bkeys) {
        if (k === bq) s = Math.max(s, 100); else if (k.startsWith(bq)) s = Math.max(s, 75); else if (k.includes(bq)) s = Math.max(s, 50);
      }
    }
    if (rq.length >= 2) {
      for (const k of d.rkeys) {
        if (k === rq) s = Math.max(s, 95);
        else if (k.startsWith(rq)) s = Math.max(s, 70 - Math.min(20, k.length - rq.length));
        else if (rq.length >= 4 && k.includes(rq)) s = Math.max(s, 40);
        else if (rq.length >= 4 && lev(k, rq, 2) <= (rq.length > 7 ? 2 : 1)) s = Math.max(s, 55);
      }
    }
    if (!bn && lower.length >= 3 && d.words.includes(lower)) s = Math.max(s, 30);
    if (s > 0) {
      const { rkeys: _r, bkeys: _b, words: _w, ...rest } = d;
      hits.push({ ...rest, score: s + (STATUS_BOOST[d.status] ?? 0) + TYPE_BOOST[d.type] });
    }
  }
  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, opts.limit ?? 30);
}
