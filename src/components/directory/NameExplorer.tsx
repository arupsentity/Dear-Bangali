"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type N = { slug: string; en: string; bn: string; gender: string; origin: string; meaning: string; tags: string[] };
const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/(ee|ea)/g, "i").replace(/oo/g, "u").replace(/h/g, "").replace(/(.)\1+/g, "$1");

export function NameExplorer({ names }: { names: N[] }) {
  const [q, setQ] = useState("");
  const [gender, setGender] = useState("");
  const [origin, setOrigin] = useState("");
  const [tag, setTag] = useState("");
  const tags = useMemo(() => [...new Set(names.flatMap(n => n.tags))].sort(), [names]);
  const list = useMemo(() => {
    const fq = fold(q.trim());
    return names.filter(n =>
      (!gender || n.gender === gender) && (!origin || n.origin === origin) && (!tag || n.tags.includes(tag)) &&
      (!q.trim() || fold(n.en).includes(fq) || n.bn.includes(q.trim()) || n.meaning.toLowerCase().includes(q.trim().toLowerCase())));
  }, [names, q, gender, origin, tag]);
  const chip = (cur: string, set: (v: string) => void, v: string, label: string) =>
    <button type="button" key={v || "all"} className="chip" aria-pressed={cur === v} onClick={() => set(v)}>{label}</button>;
  return (
    <>
      <div className="field" style={{ maxWidth: 520 }}>
        <label htmlFor="nq">Filter names (English, বাংলা or meaning)</label>
        <input id="nq" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Ananya, অনন্যা, light" />
      </div>
      <div className="filters" role="group" aria-label="Gender">{chip(gender, setGender, "", "All")}{chip(gender, setGender, "male", "Male")}{chip(gender, setGender, "female", "Female")}{chip(gender, setGender, "neutral", "Gender-neutral")}</div>
      <div className="filters" role="group" aria-label="Origin">{chip(origin, setOrigin, "", "Any origin")}{chip(origin, setOrigin, "sanskrit", "Sanskrit")}{chip(origin, setOrigin, "bengali", "Bengali")}{chip(origin, setOrigin, "perso-arabic", "Perso-Arabic")}</div>
      <div className="filters" role="group" aria-label="Category">{chip(tag, setTag, "", "Any category")}{tags.map(t => chip(tag, setTag, t, t[0].toUpperCase() + t.slice(1)))}</div>
      <p className="muted" aria-live="polite">{list.length} names</p>
      <table className="table">
        <thead><tr><th>Name</th><th>বাংলা</th><th>Meaning</th><th>Origin</th></tr></thead>
        <tbody>{list.map(n => (
          <tr key={n.slug}><td><Link href={`/names/${n.slug}/`}><strong>{n.en}</strong></Link> <span className="tag">{n.gender === "neutral" ? "neutral" : n.gender}</span></td><td lang="bn" className="bn">{n.bn}</td><td>{n.meaning}</td><td className="small">{n.origin}</td></tr>
        ))}</tbody>
      </table>
    </>
  );
}
