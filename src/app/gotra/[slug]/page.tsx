import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articlePath, getArticle, getGotra, getGotras, getSectionArticles, gotraPath } from "@/lib/content";
import { abs } from "@/lib/site";
import { breadcrumbSchema, ORG_ID, pageMeta } from "@/lib/seo";
import { ArticleView } from "@/components/article/ArticleView";
import { Claims, Crumbs, JsonLd, References, Status, StatusNote } from "@/components/ui/bits";

export const dynamicParams = false;
export async function generateStaticParams() {
  const [g, c] = await Promise.all([getGotras(), getSectionArticles("gotra")]);
  return [...g.map(x => ({ slug: x.slug })), ...c.map(x => ({ slug: x.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle("gotra", slug);
  if (a) return pageMeta({ title: a.titleBn ? `${a.title} (${a.titleBn})` : a.title, description: a.answer, path: articlePath(a), status: a.status, type: "article" });
  const g = await getGotra(slug);
  if (!g) return {};
  return pageMeta({ title: `${g.en} Gotra (${g.bn}) — Rishi, Tradition and Pravara`, description: `${g.en} (${g.bn}) gotra: its traditional association with the rishi ${g.rishi}, what pravara means for it, and why gotra is never inferred from a surname.`, path: gotraPath(g), status: g.status, type: "article" });
}

export default async function GotraPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticle("gotra", slug);
  if (a) return <ArticleView a={a} />;
  const g = await getGotra(slug);
  if (!g) notFound();
  const path = gotraPath(g);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Gotra and Lineage", path: "/gotra/" }, { name: `${g.en} gotra`, path }];
  return (
    <article>
      <header className="page-head"><div className="wrap">
        <Crumbs items={crumbs} /><p className="eyebrow">Gotra<span className="bn" lang="bn">গোত্র</span></p>
        <h1>{g.en} gotra</h1><p className="title-bn" lang="bn">{g.bn} গোত্র</p>
        <div className="byline"><Status s={g.status} /><span>Last updated {g.updated}</span></div>
      </div></header>
      <div className="wrap article-layout">
        <div className="prose">
          <StatusNote s={g.status} />
          <div className="answer"><span className="answer-label">In brief</span><p>{g.en} ({g.bn}) is a gotra traditionally traced to the rishi {g.rishi}. Membership is a matter of family and religious tradition; it is not something that can be inferred from a surname.</p></div>
          <h2>Tradition and attribution</h2><Claims items={g.summary} />
          <h2>Pravara</h2><Claims items={g.pravaraNote} empty="Pravara lists for this gotra are not yet recorded from a verified source." />
          <h2>Families and surnames</h2><p>Families of many different surnames record the {g.en} gotra, and families sharing a surname may record different gotras. Dear Bangali does not list surnames against gotras unless a specific genealogical source documents a specific family.</p>
          <p><Link href="/gotra/gotra-and-pravara/">Gotra and pravara explained</Link> · <Link href="/gotra/kula-and-kulapanjika/">Kula and kulapanjika</Link></p>
          <h2>References</h2><References ids={g.refs} />
        </div>
        <aside><div className="aside-box"><h2>At a glance</h2><dl><dt>Bengali</dt><dd lang="bn">{g.bn}</dd><dt>Rishi</dt><dd>{g.rishi}</dd><dt>Basis</dt><dd>Traditional</dd></dl></div></aside>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", url: abs(path), name: `${g.en} gotra`, publisher: { "@id": ORG_ID }, about: { "@type": "Thing", name: `${g.en} gotra`, alternateName: g.bn } }} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </article>
  );
}
