"use client";
import Link from "next/link";
import { useActionState } from "react";
import { runProfile, type ProfileState } from "@/app/discover-your-roots/actions";

const LABEL = { evidence: "Recorded evidence", family: "Family-reported", hypothesis: "Hypothesis / context", not_established: "Not established" } as const;
const KIND = { evidence: "k-documented", family: "k-oral", hypothesis: "k-scholarly", not_established: "k-uncertain" } as const;
const CK: Record<string, string> = { documented: "Documented", scholarly: "Scholarly interpretation", traditional: "Traditional belief", oral: "Family oral history", uncertain: "Uncertain" };

export function AncestryForm({ token, defaults, signedIn }: { token: string; defaults: { surname?: string }; signedIn: boolean }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(runProfile, null);
  const p = state?.profile;
  return (
    <>
      <form action={action} className="report" style={{ marginTop: 0 }} aria-describedby="privacy-note">
        <input type="hidden" name="_t" value={token} />
        <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <h2 style={{ fontSize: "1.6rem" }}>Your family</h2>
        <div className="form-grid">
          <div className="field"><label htmlFor="firstName">First name</label><input id="firstName" name="firstName" type="text" autoComplete="given-name" /></div>
          <div className="field"><label htmlFor="surname">Surname *</label><input id="surname" name="surname" type="text" defaultValue={defaults.surname} autoComplete="family-name" placeholder="e.g. Mukherjee" /></div>
          <div className="field"><label htmlFor="surnameBn">Bengali spelling</label><input id="surnameBn" name="surnameBn" type="text" lang="bn" placeholder="যেমন মুখোপাধ্যায়" /></div>
          <div className="field"><label htmlFor="district">Ancestral district</label><input id="district" name="district" type="text" placeholder="e.g. Hooghly, Faridpur" /></div>
          <div className="field"><label htmlFor="village">Ancestral village</label><input id="village" name="village" type="text" /></div>
          <div className="field"><label htmlFor="region">Family&apos;s original region</label><input id="region" name="region" type="text" placeholder="e.g. East Bengal, Rarh" /></div>
          <div className="field"><label htmlFor="tradition">Community or tradition (optional)</label><input id="tradition" name="tradition" type="text" /><p className="hint">Only what your family itself reports.</p></div>
          <div className="field"><label htmlFor="gotra">Gotra, if known</label><input id="gotra" name="gotra" type="text" /><p className="hint">Recorded as family-reported. Never inferred.</p></div>
          <div className="field"><label htmlFor="pravara">Pravara, if known</label><input id="pravara" name="pravara" type="text" /></div>
        </div>
        <div className="field"><label htmlFor="documents">Family historical documents (optional)</label><textarea id="documents" name="documents" placeholder="e.g. a 1920s land deed from the village, a kulaji entry held by an uncle, a 1951 refugee registration card" /></div>
        {signedIn ? <label style={{ textTransform: "none", letterSpacing: 0, fontWeight: 500 }}><input type="checkbox" name="save" /> Save this profile privately to my Family Archive</label>
          : <p className="small muted"><Link href="/account/login/?next=/discover-your-roots/">Sign in</Link> to save profiles privately.</p>}
        <p id="privacy-note" className="small muted">Your entries are used only to build this profile. They are not published, not indexed and not shared.</p>
        <button className="btn arrow" disabled={pending}>{pending ? "Researching…" : "Build research profile"}</button>
        {state?.error && <p className="notice error" role="alert">{state.error}</p>}
      </form>

      {p && (
        <section className="report" aria-labelledby="report-title" aria-live="polite">
          <p className="eyebrow">Research profile<span className="bn" lang="bn">গবেষণা প্রতিবেদন</span></p>
          <h2 id="report-title">{[p.input.firstName, p.surname?.en ?? p.input.surname].filter(Boolean).join(" ")}{(p.canonical ?? p.surname) && <span className="bn" lang="bn" style={{ color: "var(--gold-deep)" }}> · {(p.canonical ?? p.surname)!.bn}</span>}</h2>
          {p.matchedBy && <p className="small muted">Matched to our directory by {p.matchedBy}.</p>}
          {state?.saved && <p className="notice ok">Saved privately to your Family Archive.</p>}
          <div style={{ margin: "1rem 0 1.5rem" }}>
            <strong>Research confidence: {p.confidenceText}</strong>
            <div className="confidence" aria-label={`${p.confidence} of 5`}>{[1, 2, 3, 4, 5].map(i => <span key={i} className={i <= p.confidence ? "on" : ""} />)}</div>
          </div>
          {p.items.map((it, i) => (
            <div key={i} className="report-section">
              <span className="n">{i + 1}</span>
              <div>
                <h3>{it.title}</h3>
                <span className={`claim-kind ${KIND[it.status]}`}>{LABEL[it.status]}</span>
                {it.text && <p style={{ margin: ".3rem 0" }}>{it.text}</p>}
                {it.claims?.map((c, j) => <p key={j} style={{ margin: ".3rem 0" }}><span className="small muted">[{CK[c.kind]}]</span> {c.text}</p>)}
                {it.links?.length ? <p className="small">{it.links.map((l, j) => <span key={l.href}>{j > 0 && " · "}<Link href={l.href}>{l.label}</Link></span>)}</p> : null}
              </div>
            </div>
          ))}
          <div className="report-section"><span className="n">{p.items.length + 1}</span><div><h3>Research confidence</h3><p>{p.confidenceText}. Confidence rises only with sourced, verified research and your own documents.</p></div></div>
          <div className="report-section"><span className="n">{p.items.length + 2}</span><div><h3>Bibliography</h3>
            {p.bibliography.length ? <ol className="refs">{p.bibliography.map((b, i) => <li key={i}>{b.author && `${b.author}. `}<cite>{b.title}</cite>{b.year && `, ${b.year}`}. <span className="ver">{b.verification}</span></li>)}</ol> : <p className="not-established">No sources recorded for this surname yet.</p>}
          </div></div>
          <p className="small muted" style={{ marginTop: "1.5rem" }}>Generated {new Date(p.generatedAt).toLocaleString("en-GB")}. This profile separates recorded evidence from family-reported information and hypotheses. It does not establish ancestry.</p>
        </section>
      )}
    </>
  );
}
