"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

export default function AdminPackages() {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === "admin";
  const [list, setList] = useState(null), [search, setSearch] = useState(""), [msg, setMsg] = useState("");
  const load = () => api("/manage/packages", { secure: true }).then(setList).catch((e) => setMsg(e.message));
  useEffect(() => { if (ok) load(); }, [ok]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <p className="wrap">You don’t have access to this page.</p>;

  async function send(p, method, body) {
    if (!confirm(`${method === "DELETE" ? "Delete" : "Update"} ${p.name}?`)) return;
    try { await api(`/manage/packages/${p._id}`, { method, body, secure: true }); setMsg("Done"); load(); }
    catch (e) { setMsg(e.message); }
  }
  const shown = list?.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()));

  return (<div className="wrap space-y-4"><h1 className="text-4xl">All packages</h1>
    <a href="/dashboard/admin/packages/edit" className="btn">Edit package details</a>
    <input className="field" placeholder="Search by name or category" value={search} onChange={(e) => setSearch(e.target.value)} />
    <p role="status" className="text-chili">{msg}</p>
    {!shown ? <p>Loading…</p> : !shown.length ? <p>No packages found.</p> : shown.map((p) => <div key={p._id} className="rounded-xl bg-white p-4">
      <h3 className="text-xl">{p.name}</h3><p>{p.category}, {p.price} BDT, {p.available ? "visible" : "hidden"}</p>
      <details><summary className="cursor-pointer">Menu ({p.menu.length})</summary>
        {p.menu.map((m, i) => <p key={i}>{m.name} ({m.category}): {m.description}</p>)}</details>
      <div className="flex gap-4">
        <button className="underline" onClick={() => send(p, "PUT", { ...p, available: !p.available })}>{p.available ? "Hide" : "Show"}</button>
        <button className="text-chili underline" onClick={() => send(p, "DELETE")}>Delete</button></div></div>)}
  </div>);
}