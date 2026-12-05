import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getName, getNames, namePath } from "@/lib/content";
import { abs } from "@/lib/site";
import { breadcrumbSchema, ORG_ID, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd, Status, StatusNote } from "@/components/ui/bits";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getNames()).map(n => ({ slug: n.slug })); }
const G = { male: "boy's", female: "girl's", neutral: "gender-neutral" } as const;
const O = { sanskrit: "Sanskrit", bengali: "Bengali", "perso-arabic": "Perso-Arabic", other: "other" } as const;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = await getName((await params).slug);
  if (!n) return {};
  return pageMeta({ title: `${n.en} (${n.bn}) — Meaning of the Bengali Name ${n.en}`, description: `${n.en} (${n.bn}) is a ${G[n.gender]} Bengali name of ${O[n.origin]} origin meaning “${n.meaning}”. Spelling, pronunciation, etymology and related names.`, path: namePath(n), status: n.status });
}

export default async function NamePage({ params }: { params: Promise<{ slug: string }> }) {
  const n = await getName((await params).slug);
  if (!n) notFound();
  const all = await getNames();
  const related = (n.related ?? []).map(r => all.find(x => x.slug === r)).filter(Boolean) as typeof all;
  const path = namePath(n);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Bengali Names", path: "/names/" }, { name: n.en, path }];
  const answer = `${n.en} (${n.bn}) is a ${G[n.gender]} name of ${O[n.origin]} origin, meaning “${n.meaning}”.`;
  return (
    <article>
      <header className="page-head"><div className="wrap">
        <Crumbs items={crumbs} /><p className="eyebrow">Bengali name<span className="bn" lang="bn">নাম</span></p>
        <h1>{n.en}</h1><p className="title-bn" lang="bn" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)" }}>{n.bn}</p>
        <div className="byline"><Status s={n.status} /></div>
      </div></header>
      <div className="wrap article-layout">
        <div className="prose">
          <StatusNote s={n.status} />
          <div className="answer"><span className="answer-label">Meaning</span><p>{answer}</p></div>
          <h2>Etymology</h2>{n.etymology ? <p>{n.etymology}</p> : <p className="not-established">Etymology not yet recorded.</p>}
          <h2>Cultural association</h2>{n.association ? <p>{n.association}</p> : <p className="not-established">No specific cultural association recorded.</p>}
          {related.length > 0 && <><h2>Related names</h2><p>{related.map((r, i) => <span key={r.slug}>{i > 0 && ", "}<Link href={namePath(r)}>{r.en}</Link> <span lang="bn">({r.bn})</span></span>)}</p></>}
        </div>
        <aside><div className="aside-box"><h2>At a glance</h2><dl>
          <dt>Bengali</dt><dd lang="bn" className="bn">{n.bn}</dd><dt>Roman</dt><dd>{n.en}</dd>
          {n.pronunciation && <><dt>Say it</dt><dd>{n.pronunciation}</dd></>}
          <dt>Gender</dt><dd>{n.gender === "neutral" ? "Gender-neutral" : n.gender === "male" ? "Male" : "Female"}</dd>
          <dt>Origin</dt><dd>{O[n.origin]}</dd><dt>Category</dt><dd>{n.tags.join(", ")}</dd>
        </dl></div></aside>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", url: abs(path), name: `${n.en} (${n.bn})`, description: answer, publisher: { "@id": ORG_ID }, about: { "@type": "Thing", name: n.en, alternateName: n.bn, description: n.meaning } }} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </article>
  );
}
