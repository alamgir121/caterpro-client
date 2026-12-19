"use client";
import { useRef, useState } from "react";
import { api } from "@/lib/client";
export default function Chat() {
  const [open, setOpen] = useState(false), [log, setLog] = useState([]), [busy, setBusy] = useState(false);
  const sending = useRef(false);
  async function send(e) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.target, message = form.q.value.trim(); if (!message) return;
    form.reset(); sending.current = true; setLog((l) => [...l, "You: " + message]); setBusy(true);
    try {
      const reply = await api("/assistant", { method: "POST", body: { message }, signal: AbortSignal.timeout(20_000) })
        .then((d) => d.reply || "Sorry, I could not answer that.")
        .catch((x) => x?.name === "TimeoutError" ? "Request timed out. Please try again." : x.message || "Something went wrong");
      setLog((l) => [...l, "Assistant: " + reply]);
    } finally {
      sending.current = false; setBusy(false);
    }
  }
  return (<div className="fixed bottom-4 right-4 z-10 flex flex-col items-end gap-2">
    {open && <div className="w-80 rounded-2xl border border-leaf/30 bg-white p-3"><div className="max-h-72 space-y-2 overflow-y-auto">
      {log.map((m, i) => <p key={i} className="whitespace-pre-wrap">{m}</p>)}{busy && <p className="animate-pulse">Thinking…</p>}</div>
      <form onSubmit={send} className="mt-2 flex gap-2"><input name="q" className="field" placeholder="Event, guests, budget" /><button className="btn" disabled={busy}>Send</button></form></div>}
    <button className="btn" onClick={() => setOpen(!open)}>CaterPro Assistant</button></div>);
}
