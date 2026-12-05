import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUser, STAFF_ROLES } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/site";

export const metadata: Metadata = { title: "Editorial CMS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!supabaseConfigured()) return <div className="wrap" style={{ padding: "4rem var(--gutter)" }}><div className="placeholder"><h3>The CMS needs Supabase</h3><p>Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY, run the migrations, and grant your user the super_admin role (see README).</p></div></div>;
  const { user, role } = await currentUser();
  if (!user) redirect("/account/login/?next=/admin/");
  if (!role || !STAFF_ROLES.includes(role)) return <div className="wrap" style={{ padding: "4rem var(--gutter)" }}><div className="notice error">Your account ({role}) does not have editorial access.</div></div>;
  return (
    <div className="admin-shell">
      <nav className="admin-nav" aria-label="CMS">
        <p style={{ color: "var(--gold)", fontSize: ".8rem", margin: "0 .7rem 1rem" }}>Signed in as {role.replace(/_/g, " ")}</p>
        <Link href="/admin/">Dashboard</Link>
        <h2>Content</h2>
        <Link href="/admin/content/articles/">Articles</Link>
        <Link href="/admin/content/surnames/">Surnames</Link>
        <Link href="/admin/content/names/">First names</Link>
        <Link href="/admin/content/gotras/">Gotras</Link>
        <h2>Research</h2>
        <Link href="/admin/library/">Sources & redirects</Link>
        <Link href="/admin/media/">Media library</Link>
        <Link href="/admin/submissions/">Submissions</Link>
        <h2>Governance</h2>
        <Link href="/admin/audit/">Audit log</Link>
        <Link href="/admin/users/">Users & roles</Link>
      </nav>
      <div className="admin-main">{children}</div>
    </div>
  );
}
