import type { Metadata } from "next";
import { sectionByKey } from "@/content/sections";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd } from "@/components/ui/bits";
import { AncestryForm } from "@/components/forms/AncestryForm";
import { issueFormToken } from "@/lib/security";
import { currentUser } from "@/lib/supabase/server";

const sec = sectionByKey("roots");
export const metadata: Metadata = pageMeta({ title: "Discover Your Bengali Roots — Surname and Ancestry Research Profile", description: sec.intro, path: sec.path });
export const dynamic = "force-dynamic";

export default async function RootsPage({ searchParams }: { searchParams: Promise<{ surname?: string }> }) {
  const { surname } = await searchParams;
  const { user } = await currentUser();
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  return (
    <>
      <header className="page-head dark"><div className="wrap"><Crumbs items={crumbs} /><h1>{sec.title}</h1><p className="title-bn" lang="bn">{sec.titleBn}</p><p className="lede measure">{sec.intro}</p></div></header>
      <div className="wrap article-layout">
        <div><AncestryForm token={issueFormToken()} defaults={{ surname: surname?.slice(0, 60) }} signedIn={Boolean(user)} /></div>
        <aside>
          <div className="aside-box"><h2>How the profile works</h2><ul>
            <li><strong>Recorded evidence</strong> — from sourced research in our directory.</li>
            <li><strong>Family-reported</strong> — what you tell us, kept as your family&apos;s account.</li>
            <li><strong>Hypothesis</strong> — historical context that may or may not apply.</li>
            <li><strong>Not established</strong> — shown plainly when evidence is unavailable.</li>
          </ul></div>
          <div className="aside-box"><h2>What we never do</h2><p className="small">We never infer a gotra, caste, religion, community or lineage from a surname, and we never invent ancestry.</p></div>
        </aside>
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
