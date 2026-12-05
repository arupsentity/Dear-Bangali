import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser } from "@/lib/supabase/server";
import { SECTIONS } from "@/content/sections";
import { STATUS_LABEL } from "@/lib/types";
import { isTable, TABLES } from "../../config";
import { Editor, type Field } from "../Editor";
import { deleteDraft } from "../actions";

const STATUSES = Object.keys(STATUS_LABEL);

export default async function EditPage({ params, searchParams }: { params: Promise<{ table: string; id: string }>; searchParams: Promise<{ title?: string }> }) {
  const { table, id } = await params; const { title: preset } = await searchParams;
  if (!isTable(table)) notFound();
  const { sb, role } = await currentUser();
  const isNew = id === "new";
  const { data: row } = isNew ? { data: null } : await sb!.from(table).select("*").eq("id", id).maybeSingle();
  if (!isNew && !row) notFound();
  const r = (row ?? {}) as Record<string, string>;
  const canPublish = role === "super_admin" || role === "research_editor";
  const status: Field = { name: "status", label: "Research status", type: "select", options: STATUSES, value: r.status ?? (table === "surnames" ? "researching" : "draft"), disabledOptions: canPublish ? [] : ["verified", "published"], hint: canPublish ? "Verified/Published require sources checked against the item." : "Only Research Editors can verify or publish." };
  const F: Record<string, Field[]> = {
    articles: [
      { name: "section", label: "Section", type: "select", options: SECTIONS.map(s => s.key), value: r.section },
      { name: "slug", label: "Slug", value: r.slug, hint: "URL: /section/slug/" },
      { name: "kind", label: "Kind", type: "select", options: ["history", "region", "dynasty", "religion", "deity", "temple", "festival", "culture", "language", "literature", "food", "personality", "architecture", "folklore", "family", "concept"], value: r.kind },
      { name: "title", label: "Title (English)", value: r.title ?? preset }, { name: "title_bn", label: "Title (Bengali)", value: r.title_bn },
      { name: "period", label: "Period", type: "select", options: ["ancient", "early-medieval", "sultanate", "mughal", "colonial", "modern"], value: r.period },
      { name: "tradition", label: "Tradition", value: r.tradition }, status,
      { name: "meta_title", label: "SEO title (≤70)", value: r.meta_title }, { name: "meta_description", label: "Meta description (≤170)", value: r.meta_description },
      { name: "answer", label: "Direct answer (AEO summary)", type: "textarea", value: r.answer },
    ],
    surnames: [{ name: "slug", label: "Slug", value: r.slug }, { name: "en", label: "English spelling", value: r.en ?? preset }, { name: "bn", label: "Bengali spelling", value: r.bn }, { name: "form_of", label: "Form of (canonical slug)", value: r.form_of }, status],
    names: [{ name: "slug", label: "Slug", value: r.slug }, { name: "en", label: "Roman spelling", value: r.en }, { name: "bn", label: "Bengali spelling", value: r.bn }, { name: "gender", label: "Gender", type: "select", options: ["male", "female", "neutral"], value: r.gender }, { name: "origin", label: "Origin", type: "select", options: ["sanskrit", "bengali", "perso-arabic", "other"], value: r.origin }, status],
    gotras: [{ name: "slug", label: "Slug", value: r.slug }, { name: "en", label: "Name", value: r.en }, { name: "bn", label: "Bengali", value: r.bn }, { name: "rishi", label: "Rishi (traditional)", value: r.rishi }, status],
  };
  const doc = JSON.stringify((row as { doc?: unknown } | null)?.doc ?? {}, null, 2);
  const { data: reviews } = isNew ? { data: [] } : await sb!.from("editorial_reviews").select("from_status,to_status,note,created_at").eq("entity_table", table).eq("entity_id", id).order("created_at", { ascending: false }).limit(20);
  return (
    <>
      <p><Link href={`/admin/content/${table}/`}>← {TABLES[table].label}</Link></p>
      <h1 style={{ fontSize: "2.2rem" }}>{isNew ? `New ${TABLES[table].label.toLowerCase().replace(/s$/, "")}` : r[TABLES[table].title]}</h1>
      <Editor table={table} id={isNew ? undefined : id} fields={F[table]} doc={doc} />
      {!isNew && r.status === "draft" && canPublish && <form action={deleteDraft} style={{ marginTop: "1rem" }}><input type="hidden" name="_table" value={table} /><input type="hidden" name="_id" value={id} /><button className="btn ghost small">Delete draft</button></form>}
      {!!reviews?.length && <><h2 style={{ marginTop: "2.5rem" }}>Review history</h2><table className="table"><tbody>{reviews.map((v, i) => <tr key={i}><td className="small">{v.created_at.slice(0, 16).replace("T", " ")}</td><td>{v.from_status ? `${v.from_status} → ` : ""}{v.to_status}</td><td>{v.note}</td></tr>)}</tbody></table></>}
    </>
  );
}
