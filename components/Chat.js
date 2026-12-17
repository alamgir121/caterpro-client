"use client";
import { useState } from "react";
import { api } from "@/lib/client";
export default function Chat() {
  const [open, setOpen] = useState(false), [log, setLog] = useState([]), [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    const form = e.target, message = form.q.value.trim(); if (!message) return;
    form.reset(); setLog((l) => [...l, "You: " + message]); setBusy(true);
    const reply = await api("/assistant", { method: "POST", body: { message } }).then((d) => d.reply).catch((x) => x.message);
    setLog((l) => [...l, "Assistant: " + reply]); setBusy(false);
  }
  return (<div className="fixed bottom-4 right-4 z-10 flex flex-col items-end gap-2">
    {open && <div className="w-80 rounded-2xl border border-leaf/30 bg-white p-3"><div className="max-h-72 space-y-2 overflow-y-auto">
      {log.map((m, i) => <p key={i} className="whitespace-pre-wrap">{m}</p>)}{busy && <p className="animate-pulse">Thinking…</p>}</div>
      <form onSubmit={send} className="mt-2 flex gap-2"><input name="q" className="field" placeholder="Event, guests, budget" /><button className="btn" disabled={busy}>Send</button></form></div>}
    <button className="btn" onClick={() => setOpen(!open)}>CaterPro Assistant</button></div>);
}
