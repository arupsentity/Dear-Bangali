"use server";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { checkForm, clean, clientIp, rateLimit, verifyTurnstile } from "@/lib/security";
import { SITE } from "@/lib/site";

export type AuthState = { error?: string; ok?: string } | null;
const safeNext = (v: FormDataEntryValue | null) => { const s = String(v ?? "/"); return s.startsWith("/") && !s.startsWith("//") ? s : "/"; };

export async function signIn(_: AuthState, fd: FormData): Promise<AuthState> {
  const sb = await supabaseServer();
  if (!sb) return { error: "Accounts are not configured on this deployment yet." };
  const ip = await clientIp();
  if (!rateLimit("auth", ip).ok) return { error: "Too many attempts. Please wait a few minutes." };
  if (checkForm(fd, 800)) return { error: "Please reload the page and try again." };
  const { error } = await sb.auth.signInWithPassword({ email: clean(fd.get("email"), 200), password: String(fd.get("password") ?? "").slice(0, 200) });
  if (error) return { error: "Email or password is incorrect, or the email is not yet verified." };
  redirect(safeNext(fd.get("next")));
}

export async function signUp(_: AuthState, fd: FormData): Promise<AuthState> {
  const sb = await supabaseServer();
  if (!sb) return { error: "Accounts are not configured on this deployment yet." };
  const ip = await clientIp();
  const rl = rateLimit("auth", ip);
  if (!rl.ok) return { error: "Too many attempts. Please wait a few minutes." };
  const bad = checkForm(fd, 3000);
  if (bad) return { error: bad === "spam" ? "Registration failed." : "Please take a moment and try again." };
  if (!(await verifyTurnstile(String(fd.get("cf-turnstile-response") ?? "") || null, ip))) return { error: "Please complete the verification challenge." };
  const password = String(fd.get("password") ?? "");
  if (password.length < 10) return { error: "Use a password of at least 10 characters." };
  const { error } = await sb.auth.signUp({
    email: clean(fd.get("email"), 200), password,
    options: { emailRedirectTo: `${SITE.url}/account/callback/`, data: { display_name: clean(fd.get("name"), 80) } },
  });
  if (error) return { error: "We couldn't create that account. If you already registered, sign in instead." };
  return { ok: "Check your inbox to verify your email address, then sign in." };
}

export async function signOut() {
  const sb = await supabaseServer();
  await sb?.auth.signOut();
  redirect("/");
}
