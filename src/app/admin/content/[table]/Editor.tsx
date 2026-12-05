"use client";
import { useActionState } from "react";
import { saveEntity, type SaveState } from "./actions";

export type Field = { name: string; label: string; type?: "text" | "textarea" | "select"; options?: string[]; value?: string; hint?: string; disabledOptions?: string[] };

export function Editor({ table, id, fields, doc }: { table: string; id?: string; fields: Field[]; doc: string }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveEntity, null);
  return (
    <form action={action}>
      <input type="hidden" name="_table" value={table} /><input type="hidden" name="_id" value={id ?? ""} />
      <div className="form-grid">
        {fields.map(f => (
          <div key={f.name} className="field" style={f.type === "textarea" ? { gridColumn: "1 / -1" } : undefined}>
            <label htmlFor={f.name}>{f.label}</label>
            {f.type === "select" ? (
              <select id={f.name} name={f.name} defaultValue={f.value}><option value="">—</option>{f.options!.map(o => <option key={o} value={o} disabled={f.disabledOptions?.includes(o)}>{o}</option>)}</select>
            ) : f.type === "textarea" ? <textarea id={f.name} name={f.name} defaultValue={f.value} /> : <input id={f.name} name={f.name} type="text" defaultValue={f.value} lang={f.name.includes("bn") ? "bn" : undefined} />}
            {f.hint && <p className="hint">{f.hint}</p>}
          </div>
        ))}
      </div>
      <div className="field"><label htmlFor="doc">Structured document (JSON: body sections, claims, timeline, FAQ, references, geo…)</label>
        <textarea id="doc" name="doc" defaultValue={doc} spellCheck={false} style={{ minHeight: 420, fontFamily: "ui-monospace, Consolas, monospace", fontSize: ".85rem" }} />
        <p className="hint">Fields above override the matching keys here. Reference ids must exist in Sources. Never add a fact without a source or a claim kind.</p></div>
      <div className="field"><label htmlFor="note">Editorial note for this change (recorded in the review log)</label><textarea id="note" name="note" style={{ minHeight: 70 }} /></div>
      <button className="btn" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
      {state?.error && <p className="notice error" role="alert">{state.error}</p>}
      {state?.ok && <p className="notice ok" role="status">{state.ok}</p>}
    </form>
  );
}
