import Link from "next/link";
import { currentUser } from "@/lib/supabase/server";
import { STATUS_LABEL, type ResearchStatus } from "@/lib/types";

export default async function Dashboard() {
  const { sb } = await currentUser();
  const { data: s } = await sb!.rpc("admin_stats");
  const stats = (s ?? {}) as Record<string, unknown> & { by_status?: Record<string, number>; top_gaps?: { kind: string; term: string; hits: number }[] };
  const kpi = (k: string, label: string) => <div className="kpi"><strong>{String(stats[k] ?? 0)}</strong><span>{label}</span></div>;
  return (
    <>
      <h1 style={{ fontSize: "2.4rem" }}>Editorial dashboard</h1>
      {!s && <p className="notice">No statistics yet — run the migrations and <code>supabase/seed.sql</code>.</p>}
      <div className="kpis">
        {kpi("articles", "Articles")}{kpi("published", "Verified / published")}{kpi("surnames", "Surnames")}{kpi("names", "First names")}
        {kpi("gotras", "Gotras")}{kpi("references", "References")}{kpi("events", "Historical events")}{kpi("backlog", "Editorial backlog")}
        {kpi("submissions_pending", "Pending submissions")}{kpi("profiles_total", "Private research profiles (count)")}
      </div>
      <h2>Research verification status</h2>
      <div className="kpis">{(Object.keys(STATUS_LABEL) as ResearchStatus[]).map(k => <div key={k} className="kpi"><strong>{stats.by_status?.[k] ?? 0}</strong><span>{STATUS_LABEL[k]}</span></div>)}</div>
      <h2>Search terms and surnames with no results</h2>
      <p className="muted small">Aggregated terms only. No personal data or private genealogy is recorded here.</p>
      <table className="table"><thead><tr><th>Term</th><th>Kind</th><th>Times</th><th /></tr></thead>
        <tbody>{(stats.top_gaps ?? []).map(g => <tr key={g.kind + g.term}><td>{g.term}</td><td>{g.kind}</td><td>{g.hits}</td><td><Link href={`/admin/content/${g.kind === "surname" ? "surnames" : "articles"}/new/?title=${encodeURIComponent(g.term)}`}>Add to research queue</Link></td></tr>)}</tbody></table>
      <h2 style={{ marginTop: "2rem" }}>Search-engine indexing</h2>
      <p className="small muted">Only verified and published entries appear in the sitemaps. Connect Google Search Console and Bing Webmaster Tools to <code>/sitemap-index.xml</code> for indexing status.</p>
    </>
  );
}
