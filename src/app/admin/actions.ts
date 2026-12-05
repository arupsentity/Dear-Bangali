"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { currentUser } from "@/lib/supabase/server";
import { clean, validateUpload } from "@/lib/security";

export async function moderate(fd: FormData) {
  const { sb, user } = await currentUser();
  const status = z.enum(["accepted", "rejected", "spam"]).safeParse(fd.get("status"));
  if (!sb || !user || !status.success) return;
  await sb.from("community_submissions").update({ status: status.data, reviewed_by: user.id, reviewed_at: new Date().toISOString() }).eq("id", clean(fd.get("id"), 40));
  revalidatePath("/admin/submissions/");
}

export async function setRole(fd: FormData) {
  const { sb } = await currentUser();
  const role = z.enum(["super_admin", "research_editor", "historical_researcher", "content_editor", "translator", "contributor", "member"]).safeParse(fd.get("role"));
  if (!sb || !role.success) return;
  await sb.from("user_profiles").update({ role: role.data }).eq("id", clean(fd.get("id"), 40)); // trigger enforces super_admin only
  revalidatePath("/admin/users/");
}

const Ref = z.object({ id: z.string().regex(/^[a-z0-9-]{2,80}$/), title: z.string().min(2).max(400), author: z.string().max(200).optional(), publisher: z.string().max(200).optional(), publication_date: z.string().max(40).optional(), url: z.string().url().startsWith("https://").optional(), archival_id: z.string().max(200).optional(), source_type: z.enum(["encyclopedia", "archive", "book", "journal", "government", "manuscript", "census", "gazetteer", "website", "institution"]), verification: z.enum(["verified", "unverified", "to_locate"]) });
export async function saveReference(fd: FormData) {
  const { sb } = await currentUser();
  const raw = Object.fromEntries([...fd.entries()].filter(([, v]) => v !== "").map(([k, v]) => [k, String(v).trim()]));
  const p = Ref.safeParse(raw);
  if (!sb || !p.success) return;
  await sb.from("references").upsert({ ...p.data, subjects: clean(fd.get("subjects"), 300).split(",").map(s => s.trim()).filter(Boolean) });
  revalidatePath("/admin/library/");
}

export async function saveRedirect(fd: FormData) {
  const { sb } = await currentUser();
  const source = clean(fd.get("source"), 300), destination = clean(fd.get("destination"), 300);
  if (!sb || !source.startsWith("/") || !destination.startsWith("/") || destination.startsWith("//")) return;
  await sb.from("redirects").upsert({ source, destination, permanent: fd.get("permanent") === "on" });
  revalidatePath("/admin/library/");
}

export async function uploadMedia(fd: FormData) {
  const { sb, user } = await currentUser();
  const file = fd.get("file") as File | null;
  const alt = clean(fd.get("alt"), 300), credit = clean(fd.get("credit"), 300);
  const license = z.enum(["public-domain", "cc-by", "cc-by-sa", "licensed", "authorised", "studio"]).safeParse(fd.get("license"));
  if (!sb || !user || !file || alt.length < 3 || !credit || !license.success || (await validateUpload(file)) || file.type === "application/pdf") return;
  const path = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
  const up = await sb.storage.from("media").upload(path, file, { contentType: file.type });
  if (up.error) return;
  const src = clean(fd.get("source_url"), 500);
  await sb.from("media_assets").insert({ storage_path: path, alt, credit, license: license.data, source_url: src.startsWith("https://") ? src : null, is_reconstruction: fd.get("is_reconstruction") === "on", is_ai_generated: fd.get("is_ai_generated") === "on", uploaded_by: user.id });
  revalidatePath("/admin/media/");
}
