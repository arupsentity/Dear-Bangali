import Link from "next/link";
import type { Claim, ResearchStatus } from "@/lib/types";
import { CLAIM_LABEL, STATUS_LABEL } from "@/lib/types";
import { refById } from "@/content/references";

export function JsonLd({ data }: { data: unknown }) {
  // JSON.stringify output with "<" escaped cannot break out of the script element.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Status({ s }: { s: ResearchStatus }) {
  return <span className={`status s-${s}`} title="Research status">{STATUS_LABEL[s]}</span>;
}

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>{items.map((it, i) => <li key={it.path}>{i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path}>{it.name}</Link>}</li>)}</ol>
    </nav>
  );
}

export function StatusNote({ s }: { s: ResearchStatus }) {
  if (s === "verified" || s === "published") return null;
  const text: Record<string, string> = {
    researching: "This entry is in our research queue. Only basic, low-risk details are shown until an editor has gathered sources.",
    fact_check_pending: "This is an editorial draft awaiting fact-check against the sources listed below. Treat specific details as provisional; corrections are welcome.",
    needs_revision: "An editor has flagged this page for revision. Some details may change.",
    draft: "Draft.",
  };
  return <div className="editorial-note" role="note"><strong>Research status: </strong>{text[s]} <Link href="/about/#methodology">How we research</Link></div>;
}

export function Claims({ items, empty = "Not established — no reliable source has been recorded yet." }: { items?: Claim[]; empty?: string }) {
  if (!items?.length) return <p className="not-established">{empty}</p>;
  return (
    <ul className="claims">
      {items.map((c, i) => (
        <li key={i}>
          <span className={`claim-kind k-${c.kind}`}>{CLAIM_LABEL[c.kind]}</span>
          {c.text}
          {c.refs?.length ? <span className="small muted"> [{c.refs.map(r => refById(r)?.title ?? r).join("; ")}]</span> : null}
        </li>
      ))}
    </ul>
  );
}

export function References({ ids }: { ids: string[] }) {
  const refs = ids.map(refById).filter(Boolean);
  if (!refs.length) return <p className="not-established">No references recorded yet. This entry is in the research queue.</p>;
  return (
    <ol className="refs">
      {refs.map(r => (
        <li key={r!.id}>
          {r!.author && <>{r!.author}. </>}<cite>{r!.url ? <a href={r!.url} rel="noopener">{r!.title}</a> : r!.title}</cite>
          {r!.publisher && <>. {r!.publisher}</>}{r!.year && <>, {r!.year}</>}.
          <span className="ver">{r!.verification === "verified" ? "Verified" : r!.verification === "to_locate" ? "Specific item to locate" : "Bibliographic details unverified"}</span>
        </li>
      ))}
    </ol>
  );
}

export function Ornament() { return <div className="ornament" aria-hidden="true"><i /></div>; }
