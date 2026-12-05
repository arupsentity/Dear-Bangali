import { currentUser } from "@/lib/supabase/server";
import { uploadMedia } from "../actions";

export default async function Media() {
  const { sb } = await currentUser();
  const { data } = await sb!.from("media_assets").select("*").order("created_at", { ascending: false }).limit(100);
  const url = (p: string) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${p}`;
  return (
    <>
      <h1 style={{ fontSize: "2.2rem" }}>Media library</h1>
      <p className="muted">Only public-domain, licensed or authorised images. Credit is required. Reconstructions and AI-generated illustrations must be flagged so the site labels them — they are never presented as historical evidence.</p>
      <form action={uploadMedia} className="report" style={{ marginTop: 0 }}>
        <div className="form-grid">
          <div className="field"><label htmlFor="f">Image (JPEG, PNG, WebP; ≤10 MB)</label><input id="f" name="file" type="file" accept="image/jpeg,image/png,image/webp" required /></div>
          <div className="field"><label htmlFor="alt">Alt text *</label><input id="alt" name="alt" type="text" required /></div>
          <div className="field"><label htmlFor="cr">Credit *</label><input id="cr" name="credit" type="text" required placeholder="e.g. Kalighat painting, c. 1880. Public domain, via …" /></div>
          <div className="field"><label htmlFor="li">Licence</label><select id="li" name="license"><option>public-domain</option><option>cc-by</option><option>cc-by-sa</option><option>licensed</option><option>authorised</option><option>studio</option></select></div>
          <div className="field"><label htmlFor="su">Source URL</label><input id="su" name="source_url" type="text" /></div>
        </div>
        <label style={{ textTransform: "none" }}><input type="checkbox" name="is_reconstruction" /> Artistic reconstruction</label>
        <label style={{ textTransform: "none" }}><input type="checkbox" name="is_ai_generated" /> AI-generated</label>
        <button className="btn small" style={{ marginTop: "1rem" }}>Upload</button>
      </form>
      <div className="entry-grid">{(data ?? []).map(m => <figure key={m.id} className="entry" style={{ margin: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url(m.storage_path)} alt={m.alt} loading="lazy" width={300} height={200} style={{ objectFit: "cover", width: "100%", height: 160 }} />
        <figcaption className="small">{m.credit} · {m.license}{m.is_reconstruction ? " · reconstruction" : ""}{m.is_ai_generated ? " · AI-generated" : ""}</figcaption></figure>)}</div>
    </>
  );
}
