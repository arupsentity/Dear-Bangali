import type { Metadata } from "next";
import { issueFormToken } from "@/lib/security";
import { supabaseConfigured } from "@/lib/site";
import { AuthForms } from "./AuthForms";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next = "/family-archives/my/" } = await searchParams;
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  return (
    <>
      <header className="page-head"><div className="wrap"><h1>Your account</h1><p className="title-bn" lang="bn">আপনার অ্যাকাউন্ট</p><p className="lede measure">Sign in to keep private research profiles and your family archive. Email verification is required.</p></div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 5rem" }}>
        {supabaseConfigured() ? <AuthForms token={issueFormToken()} next={safe} /> : <div className="placeholder"><h3>Accounts are not yet enabled</h3><p>This deployment has no Supabase project configured. See the README for setup.</p></div>}
      </div>
    </>
  );
}
