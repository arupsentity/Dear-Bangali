"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Hit = { title: string; titleBn?: string; path: string; category: string };

export function SearchBox({ placeholder, autoFocus, defaultValue = "", compact }: { placeholder: string; autoFocus?: boolean; defaultValue?: string; compact?: boolean }) {
  const [q, setQ] = useState(defaultValue);
  const [hits, setHits] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const router = useRouter();
  const id = useId();
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) { setHits([]); return; }
    const t = setTimeout(async () => {
      ctl.current?.abort();
      const c = new AbortController(); ctl.current = c;
      try {
        const r = await fetch(`/api/search/?q=${encodeURIComponent(term)}&limit=8`, { signal: c.signal });
        if (r.ok) { const j = await r.json(); setHits(j.results ?? []); setOpen(true); setActive(-1); }
      } catch { /* aborted */ }
    }, 140);
    return () => clearTimeout(t);
  }, [q]);

  const go = (path?: string) => {
    setOpen(false);
    if (path) router.push(path);
    else if (q.trim()) router.push(`/search/?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <form role="search" className="search-bar" style={compact ? { maxWidth: "100%" } : undefined}
      onSubmit={(e) => { e.preventDefault(); go(active >= 0 ? hits[active]?.path : undefined); }}>
      <label htmlFor={`${id}-q`} className="sr-only">Search Dear Bangali</label>
      <input id={`${id}-q`} type="search" name="q" value={q} autoComplete="off" autoFocus={autoFocus}
        placeholder={placeholder} lang="und"
        role="combobox" aria-expanded={open && hits.length > 0} aria-controls={`${id}-list`} aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${id}-o${active}` : undefined}
        onChange={(e) => setQ(e.target.value)} onFocus={() => hits.length && setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(a + 1, hits.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(a - 1, -1)); }
          else if (e.key === "Escape") setOpen(false);
        }} />
      <button type="submit">Search</button>
      {open && hits.length > 0 && (
        <ul className="suggest" id={`${id}-list`} role="listbox">
          {hits.map((h, i) => (
            <li key={h.path} id={`${id}-o${i}`} role="option" aria-selected={i === active}>
              <a href={h.path} onMouseDown={(e) => { e.preventDefault(); go(h.path); }}>
                <span>{h.title}{h.titleBn && <span className="bn muted" lang="bn"> · {h.titleBn}</span>}</span>
                <span className="cat">{h.category}</span>
              </a>
            </li>
          ))}
          <li><button type="button" onMouseDown={(e) => { e.preventDefault(); go(); }}>See all results for “{q}”</button></li>
        </ul>
      )}
    </form>
  );
}
