import { currentUser } from "@/lib/supabase/server";
import { setRole } from "../actions";

const ROLES = ["super_admin", "research_editor", "historical_researcher", "content_editor", "translator", "contributor", "member"];
export default async function Users() {
  const { sb, role } = await currentUser();
  const { data } = await sb!.from("user_profiles").select("id,display_name,role,created_at").order("created_at");
  return (
    <>
      <h1 style={{ fontSize: "2.2rem" }}>Users & roles</h1>
      <p className="muted">Super Admin · Research Editor · Historical Researcher · Content Editor · Translator · Contributor. Only a Super Admin can change roles (enforced in the database).</p>
      <table className="table"><thead><tr><th>User</th><th>Joined</th><th>Role</th></tr></thead>
        <tbody>{(data ?? []).map(u => <tr key={u.id}><td>{u.display_name || u.id.slice(0, 8)}</td><td className="small">{u.created_at.slice(0, 10)}</td>
          <td>{role === "super_admin" ? <form action={setRole} style={{ display: "flex", gap: ".5rem" }}><input type="hidden" name="id" value={u.id} /><select name="role" defaultValue={u.role} style={{ maxWidth: 220 }}>{ROLES.map(r => <option key={r}>{r}</option>)}</select><button className="btn small">Set</button></form> : u.role}</td></tr>)}</tbody></table>
    </>
  );
}
