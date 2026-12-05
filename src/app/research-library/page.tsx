import type { Metadata } from "next";
import { sectionByKey } from "@/content/sections";
import { getArticles, getReferences, getSurnames } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd } from "@/components/ui/bits";
import { AskPanel } from "@/components/ask/AskPanel";
import { STATUS_LABEL, type ResearchStatus } from "@/lib/types";

const sec = sectionByKey("library");
export const metadata: Metadata = pageMeta({ title: "Research Library — Sources and Editorial Status", description: sec.intro, path: sec.path });

export default async function Library() {
  const [refs, articles, surnames] = await Promise.all([getReferences(), getArticles(), getSurnames()]);
  const statuses = Object.keys(STATUS_LABEL) as ResearchStatus[];
  const count = (s: ResearchStatus) => articles.filter(a => a.status === s).length + surnames.filter(x => x.status === s).length;
  const used = (id: string) => articles.filter(a => a.refs.includes(id)).length + surnames.filter(s => s.refs.includes(id)).length;
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  return (
    <>
      <header className="page-head dark"><div className="wrap"><Crumbs items={crumbs} /><h1>{sec.title}</h1><p className="title-bn" lang="bn">{sec.titleBn}</p><p className="lede measure">{sec.intro}</p></div></header>
      <div className="wrap" style={{ padding: "3rem var(--gutter) 5rem" }}>
        <AskPanel />
        <h2>Editorial status</h2>
        <div className="kpis">{statuses.map(s => <div key={s} className="kpi"><strong>{count(s)}</strong><span>{STATUS_LABEL[s]}</span></div>)}</div>
        <p className="muted measure">Content moves through Draft → Researching → Fact-check pending → Verified → Published. Only verified and published pages are offered to search engines.</p>
        <h2 style={{ marginTop: "3rem" }}>Sources</h2>
        <p className="muted measure">We prioritise Banglapedia, the Asiatic Society, university archives, the Archaeological Survey of India, the National Archives, gazetteers, census publications, manuscript collections and peer-reviewed scholarship. Bibliographic details below are checked against the item itself before being marked verified.</p>
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead><tr><th>Source</th><th>Type</th><th>Subjects</th><th>Cited by</th><th>Verification</th></tr></thead>
            <tbody>{refs.map(r => (
              <tr key={r.id} id={r.id}><td>{r.url ? <a href={r.url} rel="noopener"><cite>{r.title}</cite></a> : <cite>{r.title}</cite>}<br /><span className="small muted">{[r.author, r.publisher, r.year].filter(Boolean).join(" · ")}</span></td>
                <td className="small">{r.sourceType}</td><td className="small">{r.subjects.join(", ")}</td><td>{used(r.id)}</td>
                <td className="small">{r.verification === "verified" ? "Verified" : r.verification === "to_locate" ? "Item to locate" : "Unverified"}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
