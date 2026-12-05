"use client";
import { useActionState, useState } from "react";
import { signIn, signUp, type AuthState } from "../actions/auth";

export function AuthForms({ token, next }: { token: string; next: string }) {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [inState, inAction, inPending] = useActionState<AuthState, FormData>(signIn, null);
  const [upState, upAction, upPending] = useActionState<AuthState, FormData>(signUp, null);
  const st = mode === "in" ? inState : upState;
  return (
    <div className="report" style={{ maxWidth: 520 }}>
      <div className="filters"><button className="chip" aria-pressed={mode === "in"} onClick={() => setMode("in")}>Sign in</button><button className="chip" aria-pressed={mode === "up"} onClick={() => setMode("up")}>Create account</button></div>
      <form action={mode === "in" ? inAction : upAction}>
        <input type="hidden" name="_t" value={token} /><input type="hidden" name="next" value={next} />
        <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {mode === "up" && <div className="field"><label htmlFor="name">Display name</label><input id="name" name="name" type="text" autoComplete="nickname" /></div>}
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" required minLength={mode === "up" ? 10 : 1} autoComplete={mode === "in" ? "current-password" : "new-password"} /></div>
        <button className="btn arrow" disabled={inPending || upPending}>{mode === "in" ? "Sign in" : "Create account"}</button>
        {st?.error && <p className="notice error" role="alert">{st.error}</p>}
        {st?.ok && <p className="notice ok" role="status">{st.ok}</p>}
      </form>
    </div>
  );
}
