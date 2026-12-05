import { currentUser } from "@/lib/supabase/server";
import { saveRedirect, saveReference } from "../actions";

export default async function LibraryAdmin() {
  const { sb } = await currentUser();
  const [{ data: refs }, { data: redirects }] = await Promise.all([sb!.from("references").select("*").order("title"), sb!.from("redirects").select("*").order("source")]);
  return (
    <>
      <h1 style={{ fontSize: "2.2rem" }}>Sources</h1>
      <p className="muted">Never add a URL you have not opened, and never record a reference you have not seen. Mark “verified” only after checking the item itself.</p>
      <form action={saveReference} className="report" style={{ marginTop: 0 }}>
        <div className="form-grid">
          {[["id", "Id (kebab-case)"], ["title", "Title"], ["author", "Author"], ["publisher", "Publisher"], ["publication_date", "Date"], ["url", "URL (https)"], ["archival_id", "Archival identifier"], ["subjects", "Subjects (comma-separated)"]].map(([n, l]) => <div key={n} className="field"><label htmlFor={n}>{l}</label><input id={n} name={n} type="text" /></div>)}
          <div className="field"><label htmlFor="st">Source type</label><select id="st" name="source_type">{["encyclopedia", "archive", "book", "journal", "government", "manuscript", "census", "gazetteer", "website", "institution"].map(t => <option key={t}>{t}</option>)}</select></div>
          <div className="field"><label htmlFor="vs">Verification</label><select id="vs" name="verification"><option>unverified</option><option>to_locate</option><option>verified</option></select></div>
        </div>
        <button className="btn small">Save source</button>
      </form>
      <table className="table"><thead><tr><th>Id</th><th>Title</th><th>Type</th><th>Verification</th></tr></thead><tbody>{(refs ?? []).map(r => <tr key={r.id}><td className="small">{r.id}</td><td>{r.title}</td><td>{r.source_type}</td><td>{r.verification}</td></tr>)}</tbody></table>
      <h2 style={{ marginTop: "3rem" }}>Redirects</h2>
      <form action={saveRedirect} className="filters"><input name="source" placeholder="/old-path/" style={{ maxWidth: 240 }} /><input name="destination" placeholder="/new-path/" style={{ maxWidth: 240 }} /><label style={{ textTransform: "none" }}><input type="checkbox" name="permanent" defaultChecked /> 301</label><button className="btn small">Add</button></form>
      <table className="table"><tbody>{(redirects ?? []).map(r => <tr key={r.source}><td>{r.source}</td><td>→ {r.destination}</td><td>{r.permanent ? "301" : "302"}</td></tr>)}</tbody></table>
    </>
  );
}
