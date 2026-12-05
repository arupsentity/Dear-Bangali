import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Service-role client. Bypasses RLS — use ONLY in trusted server code after an explicit
 *  authorisation check, or for non-personal operational writes (search misses, research queue). */
export function supabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Records a no-result search term or unknown surname for the editorial research queue. No personal data. */
export async function noteResearchGap(kind: "search" | "surname", term: string) {
  const sb = supabaseAdmin();
  if (!sb || !term) return;
  await sb.rpc("note_research_gap", { p_kind: kind, p_term: term.slice(0, 80).toLowerCase() }).then(() => {}, () => {});
}
