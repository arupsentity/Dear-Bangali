import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseConfigured } from "../site";

/**
 * Anonymous, cookie-less client for reading public content. Row Level Security limits it to
 * non-draft editorial rows. Returns null when Supabase isn't configured (seed content is used).
 */
export async function fetchPublished<T>(table: string): Promise<T[] | null> {
  if (!supabaseConfigured() || process.env.CONTENT_SOURCE !== "supabase") return null;
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  });
  const { data, error } = await sb.from(`${table}_public`).select("doc");
  if (error) { console.error(`[content] ${table}:`, error.message); return null; }
  return (data ?? []).map((r: { doc: T }) => r.doc);
}
