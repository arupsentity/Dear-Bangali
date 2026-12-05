import "server-only";
import crypto from "node:crypto";
import { headers } from "next/headers";

// ---- Rate limiting -------------------------------------------------------------
// Fixed-window counters in process memory: correct for a single Node instance (Hostinger
// Node.js app). For multiple instances, back this with Redis/Upstash or the Postgres
// `rate_limits` table (see supabase/migrations) — the interface stays the same.
const buckets = new Map<string, { n: number; reset: number }>();
export const LIMITS = {
  search: { limit: 120, windowMs: 60_000 },
  ancestry: { limit: 10, windowMs: 60 * 60_000 },
  ai: { limit: 15, windowMs: 60 * 60_000 },
  form: { limit: 8, windowMs: 60 * 60_000 },
  upload: { limit: 30, windowMs: 60 * 60_000 },
  auth: { limit: 10, windowMs: 15 * 60_000 },
} as const;

export function rateLimit(kind: keyof typeof LIMITS, id: string) {
  const { limit, windowMs } = LIMITS[kind];
  const key = `${kind}:${id}`, now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) { buckets.set(key, { n: 1, reset: now + windowMs }); return { ok: true, remaining: limit - 1 }; }
  b.n++;
  if (buckets.size > 50_000) for (const [k, v] of buckets) if (v.reset < now) buckets.delete(k);
  return { ok: b.n <= limit, remaining: Math.max(0, limit - b.n), retryAfter: Math.ceil((b.reset - now) / 1000) };
}

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("cf-connecting-ip") || h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
}

// ---- Form timing tokens + honeypot -------------------------------------------
const secret = () => process.env.FORM_SIGNING_SECRET || "dev-only-secret-change-me";
export function issueFormToken(): string {
  const t = Date.now().toString(36);
  return `${t}.${crypto.createHmac("sha256", secret()).update(t).digest("base64url").slice(0, 22)}`;
}
/** Rejects bots that submit instantly, replay stale forms, or fill the hidden field. */
export function checkForm(fd: FormData, minMs = 2500, maxMs = 2 * 60 * 60_000): string | null {
  if (String(fd.get("website") ?? "").trim() !== "") return "spam";
  const tok = String(fd.get("_t") ?? "");
  const [t, sig] = tok.split(".");
  if (!t || !sig) return "expired";
  const good = crypto.createHmac("sha256", secret()).update(t).digest("base64url").slice(0, 22);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return "expired";
  const age = Date.now() - parseInt(t, 36);
  if (age < minMs) return "too_fast";
  if (age > maxMs) return "expired";
  return null;
}

export async function verifyTurnstile(token: string | null, ip: string): Promise<boolean> {
  const key = process.env.TURNSTILE_SECRET_KEY;
  if (!key) return true; // not configured
  if (!token) return false;
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret: key, response: token, remoteip: ip }),
  }).catch(() => null);
  return Boolean(r && (await r.json()).success);
}

// ---- Input hygiene ------------------------------------------------------------
/** Trim, strip control characters, normalise Unicode, cap length. Output is rendered as text
 *  by React (auto-escaped) and stored via parameterised Supabase queries — never interpolated. */
export function clean(v: FormDataEntryValue | null, max = 200): string {
  return String(v ?? "").normalize("NFC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}

// ---- Uploads ------------------------------------------------------------------
export const UPLOAD = { maxBytes: 10 * 1024 * 1024, types: { "image/jpeg": [0xff, 0xd8, 0xff], "image/png": [0x89, 0x50, 0x4e, 0x47], "image/webp": [0x52, 0x49, 0x46, 0x46], "application/pdf": [0x25, 0x50, 0x44, 0x46] } as Record<string, number[]> };
/** Validates size, declared type AND magic bytes (declared MIME types are not trusted). */
export async function validateUpload(f: File): Promise<string | null> {
  if (!f || f.size === 0) return "No file selected.";
  if (f.size > UPLOAD.maxBytes) return "Files must be 10 MB or smaller.";
  const magic = UPLOAD.types[f.type];
  if (!magic) return "Only JPEG, PNG, WebP images and PDF documents are accepted.";
  const head = new Uint8Array(await f.slice(0, 8).arrayBuffer());
  if (!magic.every((b, i) => head[i] === b)) return "The file's contents don't match its type.";
  return null;
}
