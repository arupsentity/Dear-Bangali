import Link from "next/link";
import type { Metadata } from "next";
import { currentUser } from "@/lib/supabase/server";
import { issueFormToken } from "@/lib/security";
import { ContributeForm } from "./Form";

export const metadata: Metadata = { title: "Contribute a correction or source", robots: { index: false, follow: true } };
export const dynamic = "force-dynamic";

export default async function Contribute({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page = "" } = await searchParams;
  const { user } = await currentUser();
  return (
    <>
      <header className="page-head"><div className="wrap"><h1>Contribute</h1><p className="title-bn" lang="bn">অবদান রাখুন</p><p className="lede measure">Corrections, sources and suggestions help Dear Bangali stay accurate. Every contribution is reviewed by an editor before anything changes.</p></div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 5rem" }}>
        {user ? <ContributeForm token={issueFormToken()} target={page.slice(0, 300)} /> : <div className="placeholder"><h3>Sign in to contribute</h3><p>Contributions require an account with a verified email address. <Link href={`/account/login/?next=/contribute/?page=${encodeURIComponent(page)}`}>Sign in or register</Link>.</p></div>}
      </div>
    </>
  );
}
