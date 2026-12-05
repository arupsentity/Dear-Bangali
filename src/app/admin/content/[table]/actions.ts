"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { currentUser } from "@/lib/supabase/server";
import { SECTIONS } from "@/content/sections";
import { isTable } from "../config";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug: lowercase letters, numbers and hyphens");
const status = z.enum(["draft", "researching", "fact_check_pending", "verified", "published", "needs_revision"]);
const bn = z.string().regex(/[ঀ-৿]/, "Bengali spelling must use Bengali script");
const SCHEMAS = {
  articles: z.object({ section: z.enum(SECTIONS.map(s => s.key) as [string, ...string[]]), slug, kind: z.string().min(3), title: z.string().min(2).max(200), title_bn: z.string().max(200).optional(), answer: z.string().min(20).max(1200), period: z.string().optional(), tradition: z.string().optional(), status, meta_title: z.string().max(70).optional(), meta_description: z.string().max(170).optional() }),
  surnames: z.object({ slug, en: z.string().min(1).max(80), bn, form_of: z.string().optional(), status }),
  names: z.object({ slug, en: z.string().min(1).max(80), bn, gender: z.enum(["male", "female", "neutral"]), origin: z.enum(["sanskrit", "bengali", "perso-arabic", "other"]), status }),
  gotras: z.object({ slug, en: z.string().min(2).max(80), bn, rishi: z.string().min(2).max(80), status }),
};
const DOC_KEYS: Record<string, Record<string, string>> = {
  articles: { title_bn: "titleBn" }, surnames: { form_of: "formOf" }, names: {}, gotras: {},
};

export type SaveState = { error?: string; ok?: string } | null;

export async function saveEntity(_: SaveState, fd: FormData): Promise<SaveState> {
  const table = String(fd.get("_table")); const id = String(fd.get("_id") || "");
  if (!isTable(table)) return { error: "Unknown table" };
  const { sb, user } = await currentUser();
  if (!sb || !user) return { error: "Not signed in" };
  const raw = Object.fromEntries([...fd.entries()].filter(([k, v]) => !k.startsWith("_") && k !== "doc" && k !== "note" && v !== "").map(([k, v]) => [k, String(v).trim()]));
  const parsed = SCHEMAS[table].safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join("; ") };
  let doc: Record<string, unknown>;
  try { doc = JSON.parse(String(fd.get("doc") || "{}")); if (typeof doc !== "object" || Array.isArray(doc) || !doc) throw 0; }
  catch { return { error: "The structured document is not valid JSON." }; }
  // keep doc and columns in step: columns are the source of truth for shared fields
  const cols = parsed.data as Record<string, string | undefined>;
  for (const [k, v] of Object.entries(cols)) { if (k === "meta_title" || k === "meta_description") continue; doc[DOC_KEYS[table][k] ?? k] = v; }
  if (table === "articles") { doc.refs ??= []; doc.body ??= []; }
  if (table === "surnames") { doc.variants ??= []; doc.refs ??= []; }
  if (table === "gotras") { doc.summary ??= []; doc.refs ??= []; }
  if (table === "names") { doc.tags ??= []; doc.meaning ??= ""; }
  doc.updated = new Date().toISOString().slice(0, 10);
  const row = { ...cols, doc, updated_by: user.id };
  const res = id ? await sb.from(table).update(row).eq("id", id).select("id").single() : await sb.from(table).insert({ ...row, ...(table === "articles" ? { created_by: user.id } : {}) }).select("id").single();
  if (res.error) return { error: res.error.message.includes("verified or published") ? "Only Research Editors and Super Admins can verify or publish." : res.error.message };
  const note = String(fd.get("note") ?? "").trim().slice(0, 4000);
  if (note) await sb.from("editorial_reviews").insert({ entity_table: table, entity_id: res.data.id, to_status: cols.status, note, reviewer_id: user.id });
  revalidatePath("/", "layout");
  if (!id) redirect(`/admin/content/${table}/${res.data.id}/`);
  return { ok: "Saved." };
}

export async function deleteDraft(fd: FormData) {
  const table = String(fd.get("_table")); const id = String(fd.get("_id"));
  if (!isTable(table)) return;
  const { sb } = await currentUser();
  await sb?.from(table).delete().eq("id", id).eq("status", "draft"); // RLS also restricts to drafts + editors
  redirect(`/admin/content/${table}/`);
}
