import Link from "next/link";
import type { Metadata } from "next";
import { articlePath, getGotras, getSectionArticles, gotraPath } from "@/lib/content";
import { sectionByKey } from "@/content/sections";
import { breadcrumbSchema, collectionSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd, Status } from "@/components/ui/bits";

const sec = sectionByKey("gotra");
export const metadata: Metadata = pageMeta({ title: "Gotra and Lineage — Gotra, Pravara, Kula and Kulapanjika (গোত্র)", description: sec.intro, path: "/gotra/" });

export default async function GotraHub() {
  const [gotras, concepts] = await Promise.all([getGotras(), getSectionArticles("gotra")]);
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  return (
    <>
      <header className="page-head dark"><div className="wrap"><Crumbs items={crumbs} /><h1>{sec.title}</h1><p className="title-bn" lang="bn">{sec.titleBn}</p><p className="lede measure">{sec.intro}</p></div></header>
      <div className="wrap" style={{ padding: "3rem var(--gutter) 5rem" }}>
        <div className="editorial-note"><strong>Our principle:</strong> a gotra is a traditional, patrilineal religious affiliation recorded by families and priests. It cannot be inferred from a surname, and Dear Bangali never assigns one. Traditional belief is shown separately from independently documented genealogy.</div>
        <section className="letter-group"><h2>Understanding lineage</h2>
          <div className="entry-grid">{concepts.map(a => <Link key={a.slug} href={articlePath(a)} className="entry">{a.titleBn && <span className="bn" lang="bn">{a.titleBn}</span>}<strong>{a.title}</strong><p>{a.answer.slice(0, 140)}…</p><span className="meta"><Status s={a.status} /></span></Link>)}</div>
        </section>
        <section className="letter-group"><h2>Gotra reference library</h2>
          <div className="entry-grid">{gotras.map(g => <Link key={g.slug} href={gotraPath(g)} className="entry"><span className="bn" lang="bn">{g.bn}</span><strong>{g.en}</strong><p>Rishi: {g.rishi}</p><span className="meta"><Status s={g.status} /></span></Link>)}</div>
        </section>
      </div>
      <JsonLd data={collectionSchema({ name: sec.title, path: sec.path, description: sec.intro, items: [...concepts.map(a => ({ name: a.title, path: articlePath(a) })), ...gotras.map(g => ({ name: `${g.en} gotra`, path: gotraPath(g) }))] })} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
