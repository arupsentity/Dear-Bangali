import { NextResponse, type NextRequest } from "next/server";
import { search, type SearchType } from "@/lib/search";
import { rateLimit } from "@/lib/security";
import { noteResearchGap } from "@/lib/supabase/admin";

const TYPES: SearchType[] = ["surname", "name", "gotra", "article", "section"];

export async function GET(req: NextRequest) {
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = rateLimit("search", ip);
  if (!rl.ok) return NextResponse.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter ?? 60) } });
  const q = (req.nextUrl.searchParams.get("q") ?? "").slice(0, 80);
  const t = req.nextUrl.searchParams.get("type") as SearchType | null;
  const limit = Math.min(50, Math.max(1, Number(req.nextUrl.searchParams.get("limit")) || 20));
  const results = await search(q, { type: t && TYPES.includes(t) ? t : undefined, limit });
  if (!results.length && q.trim().length >= 3) noteResearchGap("search", q.trim());
  return NextResponse.json({ q, results: results.map(({ score: _s, ...r }) => r) }, { headers: { "Cache-Control": "public, max-age=60, s-maxage=300", "X-Robots-Tag": "noindex" } });
}
