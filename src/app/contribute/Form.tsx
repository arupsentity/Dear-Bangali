"use client";
import { useActionState } from "react";
import { submitContribution, type ContribState } from "./actions";

export function ContributeForm({ token, target }: { token: string; target: string }) {
  const [st, action, pending] = useActionState<ContribState, FormData>(submitContribution, null);
  return (
    <form action={action} className="report" style={{ maxWidth: 720, marginTop: 0 }}>
      <input type="hidden" name="_t" value={token} />
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="field"><label htmlFor="kind">Type</label><select id="kind" name="kind"><option value="correction">Correction</option><option value="source">A source we should cite</option><option value="new_surname">A surname to add</option><option value="new_name">A name to add</option><option value="family_history">Family history (for editorial review)</option><option value="other">Other</option></select></div>
      <div className="field"><label htmlFor="target">Page (optional)</label><input id="target" name="target" type="text" defaultValue={target} placeholder="/surnames/mukherjee/" /></div>
      <div className="field"><label htmlFor="body">Details and sources</label><textarea id="body" name="body" required minLength={10} maxLength={5000} /><p className="hint">Please cite where the information comes from: book and page, archive and record number, or “family account”.</p></div>
      <button className="btn arrow" disabled={pending}>Send to editors</button>
      {st?.error && <p className="notice error" role="alert">{st.error}</p>}
      {st?.ok && <p className="notice ok" role="status">{st.ok}</p>}
    </form>
  );
}
