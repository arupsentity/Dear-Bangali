import Link from "next/link";
import type { Metadata } from "next";
import { sectionByKey } from "@/content/sections";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd } from "@/components/ui/bits";

const sec = sectionByKey("family");
export const metadata: Metadata = pageMeta({ title: "Family Archives — Private Bengali Family Tree and Records", description: sec.intro, path: sec.path });

export default function FamilyLanding() {
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  return (
    <>
      <header className="page-head dark"><div className="wrap"><Crumbs items={crumbs} /><h1>{sec.title}</h1><p className="title-bn" lang="bn">{sec.titleBn}</p><p className="lede measure">{sec.intro}</p>
        <Link className="btn gold arrow" href="/family-archives/my/">Open my archive</Link></div></header>
      <div className="wrap" style={{ padding: "3rem var(--gutter) 5rem" }}>
        <div className="feature-cols">
          <div className="feature"><h3>Family tree</h3><p>Record family members with Bengali and English names, birth and death dates, ancestral villages and parent–child and marriage relationships.</p></div>
          <div className="feature"><h3>Documents & photographs</h3><p>Upload deeds, letters, kulaji extracts and photographs (JPEG, PNG, WebP, PDF up to 10 MB) to private storage only you can open.</p></div>
          <div className="feature"><h3>Oral histories & sources</h3><p>Write down what elders remember, note gotra as family-reported, and cite the source for every fact.</p></div>
        </div>
        <div className="editorial-note" style={{ marginTop: "3rem" }}><strong>Private by default.</strong> Archives are visible only to you. They are excluded from search engines, sitemaps and public APIs, and our editors cannot read them. A family history is published only if you explicitly give consent.</div>
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
