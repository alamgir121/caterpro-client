"use client";
import { useState } from "react";
import { authClient } from "@/lib/client";
const googleEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";
export default function AuthForm({ register }) {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setMsg("");
    const v = Object.fromEntries(new FormData(e.target));
    if (!v.image) delete v.image;
    const { error } = register ? await authClient.signUp.email(v) : await authClient.signIn.email(v);
    if (error) { setMsg(error.message); setBusy(false); } else location.href = "/";
  }
  return (<form onSubmit={submit} className="wrap !max-w-sm space-y-3"><h1 className="text-3xl">{register ? "Create account" : "Log in"}</h1>
    {register && <><input name="name" required placeholder="Name" className="field" /><input name="image" type="url" placeholder="Profile image URL" className="field" /></>}
    <input name="email" required type="email" placeholder="Email" className="field" />
    <input name="password" required type="password" minLength={8} placeholder="Password" className="field" />
    <p role="alert" className="text-chili">{msg}</p><button className="btn w-full" disabled={busy}>{register ? "Create account" : "Log in"}</button>
    {googleEnabled && <button type="button" className="w-full underline" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/" })}>Continue with Google</button>}</form>);
}
