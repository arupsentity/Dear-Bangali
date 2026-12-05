import { NextResponse, type NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { ask } from "@/lib/ask";
import { rateLimit } from "@/lib/security";

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "disabled" }, { status: 503 });
  if (req.headers.get("origin") && new URL(req.headers.get("origin")!).host !== req.nextUrl.host) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = rateLimit("ai", ip);
  if (!rl.ok) return NextResponse.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter ?? 60) } });
  const body = await req.json().catch(() => null) as { q?: unknown } | null;
  const q = typeof body?.q === "string" ? body.q.trim().slice(0, 300) : "";
  if (q.length < 5) return NextResponse.json({ error: "question_too_short" }, { status: 400 });
  try {
    return NextResponse.json(await ask(q), { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ error: "busy" }, { status: 503 });
    if (e instanceof Anthropic.APIError) { console.error("[ask]", e.status, e.message); return NextResponse.json({ error: "upstream" }, { status: 502 }); }
    throw e;
  }
}
