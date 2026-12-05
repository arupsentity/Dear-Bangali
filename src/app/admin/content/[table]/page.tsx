import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser } from "@/lib/supabase/server";
import { Status } from "@/components/ui/bits";
import { STATUS_LABEL, type ResearchStatus } from "@/lib/types";
import { isTable, TABLES } from "../config";

export default async function List({ params, searchParams }: { params: Promise<{ table: string }>; searchParams: Promise<{ status?: string; q?: string; page?: string }> }) {
  const { table } = await params; const { status, q, page = "1" } = await searchParams;
  if (!isTable(table)) notFound();
  const cfg = TABLES[table];
  const { sb } = await currentUser();
  const per = 50, p = Math.max(1, Number(page) || 1);
  let query = sb!.from(table).select(["id", ...cfg.cols].join(","), { count: "exact" }).order("updated_at", { ascending: false }).range((p - 1) * per, p * per - 1);
  if (status && status in STATUS_LABEL) query = query.eq("status", status);
  if (q) query = query.ilike(cfg.title, `%${q.replace(/[%_]/g, "")}%`);
  const { data, count, error } = await query;
  const rows = (data ?? []) as unknown as Record<string, string>[];
  return (
    <>
      <div className="band-head" style={{ marginBottom: "1.5rem" }}><h1 style={{ fontSize: "2.2rem", margin: 0 }}>{cfg.label}</h1><Link className="btn small" href={`/admin/content/${table}/new/`}>New</Link></div>
      <form className="filters"><input name="q" defaultValue={q} placeholder="Filter by title" style={{ maxWidth: 260 }} />
        <select name="status" defaultValue={status ?? ""} style={{ maxWidth: 220 }}><option value="">Any status</option>{(Object.keys(STATUS_LABEL) as ResearchStatus[]).map(s => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
        <button className="btn small">Filter</button></form>
      {error && <p className="notice error">{error.message}</p>}
      <table className="table"><thead><tr>{cfg.cols.map(c => <th key={c}>{c.replace(/_/g, " ")}</th>)}</tr></thead>
        <tbody>{rows.map(r => <tr key={r.id}>{cfg.cols.map(c => <td key={c}>{c === "status" ? <Status s={r[c] as ResearchStatus} /> : c === cfg.title ? <Link href={`/admin/content/${table}/${r.id}/`}>{r[c]}</Link> : c === "updated_at" ? r[c]?.slice(0, 10) : r[c]}</td>)}</tr>)}</tbody></table>
      <nav className="pagination">{p > 1 && <Link className="chip" href={`?page=${p - 1}&status=${status ?? ""}&q=${q ?? ""}`}>Previous</Link>}<span className="chip">{count ?? 0} total · page {p}</span>{(count ?? 0) > p * per && <Link className="chip" href={`?page=${p + 1}&status=${status ?? ""}&q=${q ?? ""}`}>Next</Link>}</nav>
    </>
  );
}
