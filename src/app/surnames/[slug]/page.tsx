import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articlePath, getArticles, getSurname, getSurnames, surnamePath } from "@/lib/content";
import { abs } from "@/lib/site";
import { breadcrumbSchema, ORG_ID, pageMeta } from "@/lib/seo";
import { Claims, Crumbs, JsonLd, References, Status, StatusNote } from "@/components/ui/bits";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getSurnames()).map(s => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = await getSurname((await params).slug);
  if (!s) return {};
  const desc = `${s.en} (${s.bn}) — Bengali surname: spelling, variants${s.variants.length ? ` such as ${s.variants.slice(0, 3).join(", ")}` : ""}, meaning and research notes, with sources and research status.`;
  return pageMeta({ title: `${s.en} Surname — Meaning, Origin and Bengali Spelling (${s.bn})`, description: desc, path: surnamePath(s), status: s.status, type: "article", modified: s.updated });
}

export default async function SurnamePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getSurname((await params).slug);
  if (!s) notFound();
  const all = await getSurnames();
  const canonical = s.formOf ? all.find(x => x.slug === s.formOf) : undefined;
  const forms = all.filter(x => x.formOf === s.slug);
  const people = (await getArticles()).filter(a => s.notablePeople?.includes(a.slug));
  const path = surnamePath(s);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Bengali Surnames", path: "/surnames/" }, { name: s.en, path }];
  const answer = canonical
    ? `${s.en} (${s.bn}) is a Bengali surname; it is widely used as an alternative or anglicised form of ${canonical.en} (${canonical.bn}).`
    : `${s.en} (${s.bn}) is a Bengali surname${s.variants.length ? `, also written ${s.variants.slice(0, 4).join(", ")}` : ""}.`;

  return (
    <article>
      <header className="page-head"><div className="wrap">
        <Crumbs items={crumbs} />
        <p className="eyebrow">Bengali surname<span className="bn" lang="bn">পদবি</span></p>
        <h1>{s.en}</h1>
        <p className="title-bn" lang="bn" style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)" }}>{s.bn}</p>
        <div className="byline"><Status s={s.status} /><span>Last updated <time dateTime={s.updated}>{s.updated}</time></span></div>
      </div></header>
      <div className="wrap article-layout">
        <div className="prose">
          <StatusNote s={s.status} />
          <div className="answer"><span className="answer-label">In brief</span><p>{answer}</p></div>
          {canonical && <p>For the full research entry see <Link href={surnamePath(canonical)}>{canonical.en} ({canonical.bn})</Link>.</p>}

          <h2>Meaning</h2><Claims items={s.meaning} />
          <h2>Etymology and linguistic roots</h2><Claims items={s.etymology} />
          <h2>Historical origin and usage</h2><Claims items={s.history} />
          <h2>Geographic associations</h2><Claims items={s.regions} empty="Not established. Regional associations are added only when a source documents them." />
          <h2>Community associations</h2>
          <p>Dear Bangali does not assign caste, religion, community or lineage on the basis of a surname. Many Bengali surnames are shared across communities, regions and faiths, and a surname alone is not evidence of any of them.</p>
          <h2>Gotra</h2>
          <p>{s.gotraNote ?? "A gotra cannot be inferred from a surname. Families who share a surname may belong to different gotras, and families in the same gotra may carry different surnames. If your family records a gotra, it can be noted in your private research profile as family-reported information."} <Link href="/gotra/what-is-gotra/">What is a gotra?</Link></p>
          <h2>Genealogical records</h2>
          <p className="not-established">No genealogical records are linked to this surname yet. Family archives are private and are never shown here without the family&apos;s explicit consent.</p>
          {people.length > 0 && <><h2>Known personalities</h2><ul>{people.map(p => <li key={p.slug}><Link href={articlePath(p)}>{p.title}</Link></li>)}</ul></>}
          <h2>References</h2><References ids={s.refs} />
        </div>
        <aside>
          <div className="aside-box"><h2>Spellings</h2><dl>
            <dt>Bengali</dt><dd lang="bn" className="bn">{s.bn}{s.bnVariants?.length ? `, ${s.bnVariants.join(", ")}` : ""}</dd>
            <dt>English</dt><dd>{s.en}</dd>
            {s.variants.length > 0 && <><dt>Variants</dt><dd>{s.variants.join(", ")}</dd></>}
            {s.pronunciation && <><dt>Say it</dt><dd>{s.pronunciation}</dd></>}
          </dl></div>
          {(canonical || forms.length > 0) && <div className="aside-box"><h2>Related forms</h2><ul>
            {canonical && <li><Link href={surnamePath(canonical)}>{canonical.en} <span lang="bn">({canonical.bn})</span></Link></li>}
            {forms.map(f => <li key={f.slug}><Link href={surnamePath(f)}>{f.en} <span lang="bn">({f.bn})</span></Link></li>)}
          </ul></div>}
          <div className="aside-box"><h2>Research your family</h2><p className="small">Build a private research profile for the {s.en} family line.</p><Link className="btn small arrow" href={`/discover-your-roots/?surname=${encodeURIComponent(s.en)}`}>Start</Link></div>
        </aside>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": `${abs(path)}#webpage`, url: abs(path), name: `${s.en} (${s.bn}) — Bengali surname`, description: answer, inLanguage: "en", dateModified: s.updated, publisher: { "@id": ORG_ID }, about: { "@type": "Thing", name: s.en, alternateName: [s.bn, ...s.variants] } }} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </article>
  );
}
