"use server";
import { z } from "zod";
import { currentUser } from "@/lib/supabase/server";
import { checkForm, clean, clientIp, rateLimit } from "@/lib/security";

export type ContribState = { error?: string; ok?: string } | null;
export async function submitContribution(_: ContribState, fd: FormData): Promise<ContribState> {
  if (checkForm(fd)) return { error: "Please reload the page and try again." };
  const { sb, user } = await currentUser();
  if (!sb || !user) return { error: "Please sign in with a verified email to contribute." };
  if (!rateLimit("form", `${user.id}:${await clientIp()}`).ok) return { error: "You've sent several contributions recently. Please try again later." };
  const kind = z.enum(["correction", "new_surname", "new_name", "source", "family_history", "other"]).safeParse(fd.get("kind"));
  const body = String(fd.get("body") ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, 5000);
  const target = clean(fd.get("target"), 300);
  if (!kind.success || body.length < 10) return { error: "Please choose a type and write at least a sentence." };
  const { error } = await sb.from("community_submissions").insert({ user_id: user.id, kind: kind.data, body, target_path: /^\/[a-z0-9/-]*$/.test(target) ? target : null });
  return error ? { error: "Your contribution couldn't be saved." } : { ok: "Thank you — an editor will review your contribution. Nothing is published without review." };
}
