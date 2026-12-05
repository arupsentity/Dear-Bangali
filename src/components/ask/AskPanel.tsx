"use client";
import Link from "next/link";
import { useState } from "react";

type R = { answer: { text: string; cites: number[] }[]; sources: { title: string; path: string; status: string }[] };
export function AskPanel() {
  const [q, setQ] = useState(""); const [r, setR] = useState<R | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setR(null);
    const res = await fetch("/api/ask/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q }) }).catch(() => null);
    setBusy(false);
    if (!res?.ok) { setErr(res?.status === 429 ? "Hourly question limit reached. Please try later." : res?.status === 503 ? "The research assistant is not enabled on this deployment." : "Something went wrong."); return; }
    setR(await res.json());
  }
  return (
    <section className="report" aria-labelledby="ask-h">
      <h2 id="ask-h" style={{ fontSize: "1.6rem" }}>Ask the research desk</h2>
      <p className="small muted">AI-generated answers, drawn only from Dear Bangali articles and cited to them. Check the linked articles — and their research status — before relying on an answer.</p>
      <form onSubmit={go} className="search-bar" style={{ maxWidth: "100%" }}>
        <label htmlFor="ask-q" className="sr-only">Question</label>
        <input id="ask-q" type="text" value={q} onChange={e => setQ(e.target.value)} maxLength={300} placeholder="e.g. Who were the Pala kings? What is the difference between gotra and pravara?" />
        <button disabled={busy || q.trim().length < 5}>{busy ? "Reading…" : "Ask"}</button>
      </form>
      {err && <p className="notice error" role="alert">{err}</p>}
      {r && <div aria-live="polite" style={{ marginTop: "1.5rem" }}>
        <span className="answer-label">AI-generated answer</span>
        <p>{r.answer.map((a, i) => <span key={i}>{a.text}{a.cites.map(c => <sup key={c}><a href={r.sources[c]?.path}>[{c + 1}]</a></sup>)}</span>)}</p>
        {r.sources.length > 0 && <ol className="refs">{r.sources.map(s => <li key={s.path}><Link href={s.path}>{s.title}</Link> <span className="ver">{s.status}</span></li>)}</ol>}
      </div>}
    </section>
  );
}
