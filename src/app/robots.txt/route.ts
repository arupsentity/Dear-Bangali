import { SITE } from "@/lib/site";
export const dynamic = "force-static";

// Crawler policy
// - Search & user-request agents (they fetch pages to show/cite them in results or answers): ALLOWED.
// - AI *training* agents: governed by AI_TRAINING_CRAWLERS (default "allow", matching the
//   project brief). Set to "disallow" to stay visible in search/answer engines while opting
//   out of model training. Allowing a crawler never guarantees inclusion in any answer, and
//   not every bot honours robots.txt — abuse is handled by rate limits, not by UA blocking.
const PRIVATE = ["/admin/", "/account/", "/dashboard/", "/api/", "/family-archives/my/", "/family/private/", "/uploads/private/", "/search/", "/contribute/"];
const SEARCH_AGENTS = ["Googlebot", "Bingbot", "Applebot", "DuckDuckBot", "YandexBot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"];
const TRAINING_AGENTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Amazonbot", "CCBot", "Meta-ExternalAgent"];

export function GET() {
  const training = (process.env.AI_TRAINING_CRAWLERS ?? "allow") === "allow";
  const block = (agents: string[], allow: boolean) =>
    agents.map(a => `User-agent: ${a}`).join("\n") + "\n" + (allow ? "Allow: /\n" + PRIVATE.map(p => `Disallow: ${p}`).join("\n") : "Disallow: /") + "\n";
  const body = [
    `# Dear Bangali (ডিয়ার বাঙালি) — ${SITE.url}`,
    "# Public editorial content may be crawled and cited with attribution. Private family records are never public.",
    "# LLM-readable summary: /llms.txt",
    "",
    "User-agent: *",
    "Allow: /",
    "Allow: /_next/static/",
    "Allow: /brand/",
    ...PRIVATE.map(p => `Disallow: ${p}`),
    "",
    "# Search engines and user-requested AI fetchers",
    block(SEARCH_AGENTS, true),
    `# AI training crawlers (policy: ${training ? "allowed" : "opted out"})`,
    block(TRAINING_AGENTS, training),
    `Sitemap: ${SITE.url}/sitemap-index.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
