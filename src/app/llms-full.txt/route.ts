import { articlePath, getArticles, getSurnames, surnamePath } from "@/lib/content";
import { SITE } from "@/lib/site";
import { STATUS_LABEL } from "@/lib/types";
export const revalidate = 3600;

export async function GET() {
  const [articles, surnames] = await Promise.all([getArticles(), getSurnames()]);
  const lines = [`# ${SITE.name} (${SITE.nameBn}) — full index`, "", "Each entry: title, canonical URL, research status, and the page's direct answer.", ""];
  for (const a of articles.sort((x, y) => articlePath(x).localeCompare(articlePath(y)))) {
    lines.push(`## ${a.title}${a.titleBn ? ` (${a.titleBn})` : ""}`, `URL: ${SITE.url}${articlePath(a)}`, `Status: ${STATUS_LABEL[a.status]} · Updated: ${a.updated}`, "", a.answer, "");
  }
  lines.push("## Surnames", "");
  for (const s of surnames) lines.push(`- ${s.en} (${s.bn}) — ${SITE.url}${surnamePath(s)} — ${STATUS_LABEL[s.status]}${s.variants.length ? ` — variants: ${s.variants.join(", ")}` : ""}`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
