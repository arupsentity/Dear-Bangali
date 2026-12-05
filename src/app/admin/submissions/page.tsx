import { currentUser } from "@/lib/supabase/server";
import { moderate } from "../actions";

export default async function Submissions() {
  const { sb } = await currentUser();
  const { data } = await sb!.from("community_submissions").select("id,kind,target_path,body,status,created_at").order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <h1 style={{ fontSize: "2.2rem" }}>Community submissions</h1>
      <p className="muted">Corrections, sources and new entries from signed-in, email-verified members. Nothing here is published automatically.</p>
      <table className="table"><thead><tr><th>Received</th><th>Kind</th><th>Page</th><th>Submission</th><th>Status</th><th /></tr></thead>
        <tbody>{(data ?? []).map(s => (
          <tr key={s.id}><td className="small">{s.created_at.slice(0, 10)}</td><td>{s.kind}</td><td className="small">{s.target_path}</td><td style={{ whiteSpace: "pre-wrap" }}>{s.body}</td><td>{s.status}</td>
            <td>{s.status === "pending" && ["accepted", "rejected", "spam"].map(st => <form key={st} action={moderate} style={{ display: "inline" }}><input type="hidden" name="id" value={s.id} /><input type="hidden" name="status" value={st} /><button className="chip">{st}</button></form>)}</td></tr>
        ))}</tbody></table>
    </>
  );
}
