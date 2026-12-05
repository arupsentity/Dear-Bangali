"use server";
import { revalidatePath } from "next/cache";
import { currentUser } from "@/lib/supabase/server";
import { clean, clientIp, rateLimit, validateUpload } from "@/lib/security";

async function owner() {
  const { sb, user } = await currentUser();
  if (!sb || !user) throw new Error("Not signed in");
  return { sb, user };
}
const done = () => revalidatePath("/family-archives/my/");

export async function createArchive(fd: FormData) {
  const { sb, user } = await owner();
  await sb.from("genealogy_profiles").insert({ owner_id: user.id, surname: clean(fd.get("surname"), 80) || "My family", visibility: "private" });
  done();
}

export async function addMember(fd: FormData) {
  const { sb, user } = await owner();
  const name = clean(fd.get("full_name"), 120);
  if (!name) return;
  await sb.from("family_members").insert({
    owner_id: user.id, profile_id: clean(fd.get("profile_id"), 40), full_name: name, name_bn: clean(fd.get("name_bn"), 120) || null,
    gender: ["male", "female", "other", "unknown"].includes(String(fd.get("gender"))) ? fd.get("gender") : "unknown",
    birth_date: clean(fd.get("birth_date"), 20) || null, death_date: clean(fd.get("death_date"), 20) || null,
    ancestral_village: clean(fd.get("ancestral_village"), 120) || null, gotra_reported: clean(fd.get("gotra_reported"), 60) || null,
    oral_history: String(fd.get("oral_history") ?? "").slice(0, 20000) || null, source_note: clean(fd.get("source_note"), 2000) || null,
  });
  done();
}

export async function addRelationship(fd: FormData) {
  const { sb, user } = await owner();
  const kind = fd.get("kind") === "spouse_of" ? "spouse_of" : "parent_of";
  const from = clean(fd.get("from"), 40), to = clean(fd.get("to"), 40);
  if (from && to && from !== to) await sb.from("family_relationships").insert({ owner_id: user.id, from_member: from, to_member: to, kind });
  done();
}

export async function deleteMember(fd: FormData) {
  const { sb } = await owner();
  await sb.from("family_members").delete().eq("id", clean(fd.get("id"), 40));
  done();
}

export async function uploadDocument(fd: FormData): Promise<void> {
  const { sb, user } = await owner();
  if (!rateLimit("upload", `${user.id}:${await clientIp()}`).ok) return;
  const file = fd.get("file") as File | null;
  if (!file || (await validateUpload(file))) return;
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" }[file.type]!;
  const path = `${user.id}/${crypto.randomUUID()}.${ext}`; // never trust the client filename
  const up = await sb.storage.from("family-documents").upload(path, file, { contentType: file.type, upsert: false });
  if (up.error) return;
  await sb.from("family_documents").insert({ owner_id: user.id, profile_id: clean(fd.get("profile_id"), 40), member_id: clean(fd.get("member_id"), 40) || null, storage_path: path, title: clean(fd.get("title"), 200) || file.name.slice(0, 200), mime: file.type, bytes: file.size });
  done();
}

export async function setVisibility(fd: FormData) {
  const { sb } = await owner();
  const id = clean(fd.get("profile_id"), 40);
  const publish = fd.get("visibility") === "public";
  if (publish && fd.get("consent") !== "on") return; // explicit consent required
  await sb.from("genealogy_profiles").update(publish ? { visibility: "public", publish_consent_at: new Date().toISOString() } : { visibility: "private", publish_consent_at: null }).eq("id", id);
  done();
}
