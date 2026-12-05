import Link from "next/link";
import type { Metadata } from "next";
import { search, type SearchType } from "@/lib/search";
import { SearchBox } from "@/components/ui/SearchBox";
import { Status } from "@/components/ui/bits";
import { noteResearchGap } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: true } };
const TYPES: { v?: SearchType; label: string }[] = [{ label: "All" }, { v: "surname", label: "Surnames" }, { v: "name", label: "Names" }, { v: "gotra", label: "Gotra" }, { v: "article", label: "Articles" }];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; type?: string }> }) {
  const { q = "", type } = await searchParams;
  const t = TYPES.find(x => x.v === type)?.v;
  const results = q ? await search(q, { type: t, limit: 60 }) : [];
  if (q.trim().length >= 3 && !results.length) await noteResearchGap("search", q.trim());
  const qs = (v?: string) => `/search/?q=${encodeURIComponent(q)}${v ? `&type=${v}` : ""}`;
  return (
    <>
      <header className="page-head dark"><div className="wrap">
        <h1>Search</h1><p className="title-bn" lang="bn">অনুসন্ধান</p>
        <div style={{ maxWidth: 720 }}><SearchBox placeholder="Surname, name, gotra, temple, tradition or subject — English or বাংলা" defaultValue={q} autoFocus={!q} /></div>
        <p className="small" style={{ marginTop: "1rem", color: "rgba(237,224,201,.7)" }}>Understands Bengali script and spelling variants: Mukherjee = Mukhopadhyay = মুখোপাধ্যায়.</p>
      </div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 5rem" }}>
        {q && <nav className="filters" aria-label="Filter results">{TYPES.map(x => <Link key={x.label} className="chip" href={qs(x.v)} aria-current={t === x.v ? "page" : undefined}>{x.label}</Link>)}</nav>}
        {q && <p className="muted" aria-live="polite">{results.length} result{results.length === 1 ? "" : "s"} for “{q}”</p>}
        {q && !results.length && (
          <div className="placeholder"><h3>No results yet</h3><p>“{q}” isn&apos;t in our knowledge base yet. We&apos;ve noted it for the editorial research queue. Try another spelling, or <Link href={`/discover-your-roots/?surname=${encodeURIComponent(q)}`}>start a research profile</Link>.</p></div>
        )}
        <ol className="index-list" style={{ listStyle: "none" }}>
          {results.map((r, i) => (
            <li key={r.path}><Link href={r.path}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span><h3>{r.title}{r.titleBn && <span className="bn" lang="bn" style={{ fontSize: "1rem", color: "var(--gold-deep)" }}> · {r.titleBn}</span>}</h3><span className="small muted">{r.summary.slice(0, 180)}</span></span>
              <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: ".4rem" }}><span className="tag">{r.category}</span>{r.type !== "section" && <Status s={r.status} />}</span>
            </Link></li>
          ))}
        </ol>
      </div>
    </>
  );
}
