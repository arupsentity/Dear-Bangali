import { currentUser } from "@/lib/supabase/server";

export default async function Audit() {
  const { sb } = await currentUser();
  const { data, error } = await sb!.from("audit_logs").select("id,actor_id,actor_role,action,entity_table,entity_id,created_at").order("created_at", { ascending: false }).limit(200);
  return (
    <>
      <h1 style={{ fontSize: "2.2rem" }}>Audit log</h1>
      <p className="muted">Every create, update and delete on editorial and administrative tables is recorded by a database trigger. Entries cannot be edited or deleted from the application.</p>
      {error && <p className="notice error">Only Super Admins and Research Editors can read the audit log.</p>}
      <table className="table"><thead><tr><th>When</th><th>Actor</th><th>Role</th><th>Action</th><th>Table</th><th>Record</th></tr></thead>
        <tbody>{(data ?? []).map(a => <tr key={a.id}><td className="small">{a.created_at.slice(0, 19).replace("T", " ")}</td><td className="small">{a.actor_id?.slice(0, 8) ?? "system"}</td><td>{a.actor_role ?? "—"}</td><td>{a.action}</td><td>{a.entity_table}</td><td className="small">{a.entity_id}</td></tr>)}</tbody></table>
    </>
  );
}
