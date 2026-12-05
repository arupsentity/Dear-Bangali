"use server";
import { buildProfile, type ResearchProfile } from "@/lib/ancestry";
import { checkForm, clean, clientIp, rateLimit, verifyTurnstile } from "@/lib/security";
import { noteResearchGap } from "@/lib/supabase/admin";
import { currentUser } from "@/lib/supabase/server";

export type ProfileState = { error?: string; profile?: ResearchProfile; saved?: boolean } | null;

export async function runProfile(_: ProfileState, fd: FormData): Promise<ProfileState> {
  const ip = await clientIp();
  const bad = checkForm(fd, 1500);
  if (bad === "spam") return { error: "Your submission could not be processed." };
  if (bad) return { error: "This form has expired or was submitted too quickly. Please try again." };
  const rl = rateLimit("ancestry", ip);
  if (!rl.ok) return { error: `You've reached the hourly limit for research profiles. Please try again in ${Math.ceil((rl.retryAfter ?? 60) / 60)} minutes.` };
  if (rl.remaining < 3 && !(await verifyTurnstile(String(fd.get("cf-turnstile-response") ?? "") || null, ip))) return { error: "Please complete the verification challenge." };

  const input = {
    firstName: clean(fd.get("firstName"), 60), surname: clean(fd.get("surname"), 60), surnameBn: clean(fd.get("surnameBn"), 60),
    district: clean(fd.get("district"), 80), village: clean(fd.get("village"), 80), region: clean(fd.get("region"), 120),
    tradition: clean(fd.get("tradition"), 120), gotra: clean(fd.get("gotra"), 60), pravara: clean(fd.get("pravara"), 160),
    documents: clean(fd.get("documents"), 600),
  };
  if (!input.surname && !input.surnameBn) return { error: "Please enter a surname in English or Bengali." };
  const profile = await buildProfile(input);
  if (!profile.surname) await noteResearchGap("surname", input.surname || input.surnameBn);

  // Signed-in users can keep the profile in their private archive (RLS: owner-only).
  let saved = false;
  if (fd.get("save") === "on") {
    const { sb, user } = await currentUser();
    if (sb && user) {
      const { error } = await sb.from("genealogy_profiles").insert({ owner_id: user.id, surname: input.surname || input.surnameBn, input, report: profile, visibility: "private" });
      saved = !error;
    }
  }
  return { profile, saved };
}
