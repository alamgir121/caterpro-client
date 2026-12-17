"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

export default function Users() {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === "admin";
  const [users, setUsers] = useState(null), [search, setSearch] = useState(""), [msg, setMsg] = useState("");
  const load = () => api("/admin/users", { secure: true }).then(setUsers).catch((e) => setMsg(e.message));
  useEffect(() => { if (ok) load(); }, [ok]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <p className="wrap">You don’t have access to this page.</p>;

  async function change(u, body) {
    if (!confirm(`Update ${u.name}?`)) return;
    try { await api(`/admin/users/${u._id}`, { method: "PATCH", secure: true, body }); setMsg("User updated"); load(); }
    catch (e) { setMsg(e.message); }
  }
  const shown = users?.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()));

  return (<div className="wrap space-y-4"><h1 className="text-4xl">Users</h1>
    <input className="field" placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
    <p role="status" className="text-chili">{msg}</p>
    {!shown ? <p>Loading users…</p> : !shown.length ? <p>No users found.</p> :
      <ul className="divide-y divide-leaf/15 rounded-xl bg-white">{shown.map((u) => <li key={u._id} className="flex flex-wrap items-center gap-4 p-4">
        <div className="mr-auto">
          <h3><a className="underline" href={`/dashboard/admin/users/${u._id}`}>{u.name}</a></h3>
          <p>{u.email}</p>
        </div>
        <select className="field !w-auto" value={u.role} disabled={u._id === data.user.id} onChange={(e) => change(u, { role: e.target.value })}>
          {["customer", "manager", "admin"].map((r) => <option key={r}>{r}</option>)}</select>
        <button className="underline" disabled={u._id === data.user.id} onClick={() => change(u, { active: u.active === false })}>
          {u.active === false ? "Activate" : "Deactivate"}</button></li>)}</ul>}
  </div>);
}