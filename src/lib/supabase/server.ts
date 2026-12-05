import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseConfigured } from "../site";

/** Per-request client bound to the signed-in user's session cookies (RLS applies as that user). */
export async function supabaseServer() {
  if (!supabaseConfigured()) return null;
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* read-only in RSC */ }
      },
    },
  });
}

export type Role = "super_admin" | "research_editor" | "historical_researcher" | "content_editor" | "translator" | "contributor" | "member";
export const STAFF_ROLES: Role[] = ["super_admin", "research_editor", "historical_researcher", "content_editor", "translator"];

export async function currentUser() {
  const sb = await supabaseServer();
  if (!sb) return { sb: null, user: null, role: null as Role | null };
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { sb, user: null, role: null as Role | null };
  const { data } = await sb.from("user_profiles").select("role").eq("id", user.id).maybeSingle();
  return { sb, user, role: (data?.role ?? "member") as Role };
}
