import Link from "next/link";
import type { Metadata } from "next";
import { getSurnames, surnamePath } from "@/lib/content";
import { breadcrumbSchema, collectionSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd, Status } from "@/components/ui/bits";
import { SearchBox } from "@/components/ui/SearchBox";

const INTRO = "A directory of Bengali surnames with Bengali spellings, Roman and anglicised variants, and a transparent research status for every entry. We never assign caste, religion, community or gotra from a surname.";
export const metadata: Metadata = pageMeta({ title: "Bengali Surnames — Spellings, Variants and Origins (বাঙালি পদবি)", description: INTRO, path: "/surnames/" });

export default async function SurnamesPage() {
  const all = await getSurnames();
  const letters = [...new Set(all.map(s => s.en[0].toUpperCase()))].sort();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Bengali Surnames", path: "/surnames/" }];
  return (
    <>
      <header className="page-head dark"><div className="wrap">
        <Crumbs items={crumbs} />
        <h1>Bengali Surnames</h1><p className="title-bn" lang="bn">বাঙালি পদবি</p>
        <p className="lede measure">{INTRO}</p>
        <div style={{ maxWidth: 640, marginTop: "1.5rem" }}><SearchBox placeholder="Search a surname in English or বাংলা — e.g. Chatterjee, চট্টোপাধ্যায়" compact /></div>
      </div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 5rem" }}>
        <p className="muted">{all.length} surnames · {all.filter(s => s.status !== "researching").length} with drafted research · the rest are in the research queue.</p>
        <ul className="alpha" aria-label="Jump to letter">{letters.map(l => <li key={l}><a href={`#letter-${l}`}>{l}</a></li>)}</ul>
        {letters.map(l => (
          <section key={l} id={`letter-${l}`} className="letter-group">
            <h2>{l}</h2>
            <div className="entry-grid">
              {all.filter(s => s.en[0].toUpperCase() === l).map(s => (
                <Link key={s.slug} href={surnamePath(s)} className="entry">
                  <span className="bn" lang="bn">{s.bn}</span><strong>{s.en}</strong>
                  {s.formOf ? <p>Form of {all.find(x => x.slug === s.formOf)?.en ?? s.formOf}</p> : s.variants.length ? <p>Also {s.variants.slice(0, 3).join(", ")}</p> : null}
                  <span className="meta"><Status s={s.status} /></span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <div className="editorial-note" style={{ marginTop: "2rem" }}><strong>Missing a surname?</strong> Our directory grows through research. <Link href="/discover-your-roots/">Start a research profile</Link> and the surname is added to the editorial queue.</div>
      </div>
      <JsonLd data={collectionSchema({ name: "Bengali Surnames", path: "/surnames/", description: INTRO, items: all.map(s => ({ name: s.en, path: surnamePath(s) })) })} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
