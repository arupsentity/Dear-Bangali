import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/site";
import { addMember, addRelationship, createArchive, deleteMember, setVisibility, uploadDocument } from "./actions";
import { signOut } from "@/app/account/actions/auth";

export const metadata: Metadata = { title: "My family archive", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Member = { id: string; full_name: string; name_bn: string | null; birth_date: string | null; death_date: string | null; ancestral_village: string | null; gotra_reported: string | null; oral_history: string | null; source_note: string | null };
type Rel = { from_member: string; to_member: string; kind: string };

function generations(members: Member[], rels: Rel[]) {
  const parents = new Map<string, string[]>();
  rels.filter(r => r.kind === "parent_of").forEach(r => parents.set(r.to_member, [...(parents.get(r.to_member) ?? []), r.from_member]));
  const depth = new Map<string, number>();
  const d = (id: string, seen = new Set<string>()): number => {
    if (depth.has(id)) return depth.get(id)!;
    if (seen.has(id)) return 0; seen.add(id);
    const ps = parents.get(id) ?? [];
    const v = ps.length ? Math.max(...ps.map(p => d(p, seen))) + 1 : 0;
    depth.set(id, v); return v;
  };
  members.forEach(m => d(m.id));
  const max = Math.max(0, ...depth.values());
  return Array.from({ length: max + 1 }, (_, g) => members.filter(m => depth.get(m.id) === g));
}

export default async function MyArchive() {
  if (!supabaseConfigured()) return <div className="wrap" style={{ padding: "4rem var(--gutter)" }}><div className="placeholder"><h3>Family archives are not yet enabled</h3><p>Configure Supabase to enable private archives (see README).</p></div></div>;
  const { sb, user } = await currentUser();
  if (!sb || !user) redirect("/account/login/?next=/family-archives/my/");
  const { data: profiles } = await sb.from("genealogy_profiles").select("id,surname,visibility,created_at").order("created_at");
  const profile = profiles?.[0];
  const [{ data: members }, { data: rels }, { data: docs }] = profile
    ? await Promise.all([
        sb.from("family_members").select("*").eq("profile_id", profile.id).order("created_at"),
        sb.from("family_relationships").select("from_member,to_member,kind"),
        sb.from("family_documents").select("id,title,mime,bytes,storage_path,member_id").eq("profile_id", profile.id).order("created_at"),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }];
  const ms = (members ?? []) as Member[];
  const signed = docs?.length ? (await sb.storage.from("family-documents").createSignedUrls(docs.map(d => d.storage_path), 300)).data ?? [] : [];
  const gens = generations(ms, (rels ?? []) as Rel[]);
  const name = (id: string) => ms.find(m => m.id === id)?.full_name ?? "—";

  return (
    <>
      <header className="page-head"><div className="wrap">
        <p className="eyebrow">Private · visible only to you<span className="bn" lang="bn">ব্যক্তিগত</span></p>
        <h1>{profile ? `The ${profile.surname} family archive` : "My family archive"}</h1>
        <form action={signOut}><button className="btn ghost small">Sign out</button></form>
      </div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 5rem" }}>
        {!profile ? (
          <form action={createArchive} className="report" style={{ maxWidth: 520 }}>
            <h2>Start your archive</h2>
            <div className="field"><label htmlFor="surname">Family surname</label><input id="surname" name="surname" type="text" required /></div>
            <button className="btn arrow">Create private archive</button>
          </form>
        ) : (
          <>
            <h2>Family tree</h2>
            {ms.length === 0 ? <p className="muted">No members yet. Add the first person below.</p> : (
              <div className="tree">{gens.map((g, i) => <div key={i} className="tree-gen" aria-label={`Generation ${i + 1}`}>{g.map(m => (
                <div key={m.id} className="person"><strong>{m.full_name}</strong>{m.name_bn && <span lang="bn" className="bn">{m.name_bn}</span>}
                  <div className="small muted">{[m.birth_date, m.death_date].filter(Boolean).join(" – ")}</div>
                  {m.ancestral_village && <div className="small">{m.ancestral_village}</div>}
                  {m.gotra_reported && <div className="small muted">Gotra (family-reported): {m.gotra_reported}</div>}
                  <form action={deleteMember}><input type="hidden" name="id" value={m.id} /><button className="small" style={{ background: "none", border: 0, color: "var(--terracotta-deep)", cursor: "pointer" }}>Remove</button></form>
                </div>))}</div>)}</div>
            )}
            {(rels ?? []).length > 0 && <ul className="small" style={{ marginTop: "1.5rem" }}>{(rels as Rel[]).map((r, i) => <li key={i}>{name(r.from_member)} {r.kind === "parent_of" ? "is a parent of" : "is married to"} {name(r.to_member)}</li>)}</ul>}

            <div className="feature-cols" style={{ marginTop: "3rem", gridTemplateColumns: "1fr 1fr" }}>
              <form action={addMember} className="report" style={{ margin: 0 }}>
                <h3>Add a family member</h3><input type="hidden" name="profile_id" value={profile.id} />
                <div className="field"><label htmlFor="fn">Full name *</label><input id="fn" name="full_name" type="text" required /></div>
                <div className="field"><label htmlFor="bn">Name in Bengali</label><input id="bn" name="name_bn" type="text" lang="bn" /></div>
                <div className="form-grid">
                  <div className="field"><label htmlFor="bd">Born</label><input id="bd" name="birth_date" type="text" placeholder="1921 or 1921-04-14" /></div>
                  <div className="field"><label htmlFor="dd">Died</label><input id="dd" name="death_date" type="text" /></div>
                </div>
                <div className="field"><label htmlFor="g">Gender</label><select id="g" name="gender"><option value="unknown">—</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option></select></div>
                <div className="field"><label htmlFor="v">Ancestral village</label><input id="v" name="ancestral_village" type="text" /></div>
                <div className="field"><label htmlFor="gr">Gotra (family-reported)</label><input id="gr" name="gotra_reported" type="text" /></div>
                <div className="field"><label htmlFor="oh">Oral history</label><textarea id="oh" name="oral_history" /></div>
                <div className="field"><label htmlFor="sn">Source of this information</label><input id="sn" name="source_note" type="text" placeholder="e.g. Grandmother's account, 2024; 1931 land deed" /></div>
                <button className="btn small arrow">Add member</button>
              </form>
              <div>
                <form action={addRelationship} className="report" style={{ marginTop: 0 }}>
                  <h3>Add a relationship</h3>
                  <div className="field"><label htmlFor="rf">Person</label><select id="rf" name="from">{ms.map(m => <option key={m.id} value={m.id}>{m.full_name}</option>)}</select></div>
                  <div className="field"><label htmlFor="rk">Relationship</label><select id="rk" name="kind"><option value="parent_of">is a parent of</option><option value="spouse_of">is married to</option></select></div>
                  <div className="field"><label htmlFor="rt">Person</label><select id="rt" name="to">{ms.map(m => <option key={m.id} value={m.id}>{m.full_name}</option>)}</select></div>
                  <button className="btn small arrow" disabled={ms.length < 2}>Add relationship</button>
                </form>
                <form action={uploadDocument} className="report">
                  <h3>Upload a document or photograph</h3><input type="hidden" name="profile_id" value={profile.id} />
                  <div className="field"><label htmlFor="dt">Title</label><input id="dt" name="title" type="text" /></div>
                  <div className="field"><label htmlFor="dm">Related person</label><select id="dm" name="member_id"><option value="">—</option>{ms.map(m => <option key={m.id} value={m.id}>{m.full_name}</option>)}</select></div>
                  <div className="field"><label htmlFor="df">File (JPEG, PNG, WebP or PDF, max 10 MB)</label><input id="df" name="file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required /></div>
                  <button className="btn small arrow">Upload privately</button>
                </form>
              </div>
            </div>

            <h2 style={{ marginTop: "3rem" }}>Documents</h2>
            {docs?.length ? <ul>{docs.map((d, i) => <li key={d.id}>{signed[i]?.signedUrl ? <a href={signed[i].signedUrl} rel="noopener noreferrer" target="_blank">{d.title}</a> : d.title} <span className="small muted">({Math.round(d.bytes / 1024)} KB · link valid 5 minutes)</span></li>)}</ul> : <p className="muted">No documents yet.</p>}

            <h2 style={{ marginTop: "3rem" }}>Sharing</h2>
            <form action={setVisibility} className="report" style={{ maxWidth: 640 }}>
              <input type="hidden" name="profile_id" value={profile.id} />
              <p>Current visibility: <strong>{profile.visibility}</strong></p>
              <div className="field"><label htmlFor="vis">Visibility</label><select id="vis" name="visibility" defaultValue={profile.visibility}><option value="private">Private (only me)</option><option value="public">Publish family history</option></select></div>
              <label style={{ textTransform: "none", letterSpacing: 0, fontWeight: 500 }}><input type="checkbox" name="consent" /> I consent to publishing this family history, and I have permission from living family members named in it.</label>
              <button className="btn small" style={{ marginTop: "1rem" }}>Update</button>
            </form>
            <p className="small muted"><Link href="/discover-your-roots/">Build a research profile</Link></p>
          </>
        )}
      </div>
    </>
  );
}
