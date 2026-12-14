"use client";
import { FormEvent, useState } from "react";
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to sign in.");
      window.location.href = "/admin";
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in. Please try again."); }
    finally { setLoading(false); }
  }
  return <form className="owner-login-form" onSubmit={submit}><label htmlFor="owner-email">Email address</label><input id="owner-email" type="email" autoComplete="username" placeholder="Enter your email address" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} /><label htmlFor="owner-password">Password</label><input id="owner-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required maxLength={1024} />{error ? <p className="login-error" role="alert">{error}</p> : null}<button type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in securely"} <span>↗</span></button></form>;
}
