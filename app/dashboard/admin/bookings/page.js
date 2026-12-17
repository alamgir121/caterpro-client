"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

export default function AdminBookings() {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === "admin";
  const [list, setList] = useState(null), [users, setUsers] = useState([]), [msg, setMsg] = useState("");
  const [f, setF] = useState({ name: "", manager: "", status: "", payment: "", date: "" });
  const load = () => api("/bookings", { secure: true }).then(setList).catch((e) => setMsg(e.message));

  useEffect(() => {
    if (!ok) return;
    load();
    api("/admin/users", { secure: true }).then(setUsers).catch((e) => setMsg(e.message));
  }, [ok]);

  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <p className="wrap">You don’t have access to this page.</p>;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const handle = (b, action) => confirm(`Mark as ${action}?`) &&
    api(`/bookings/${b._id}/issue`, { method: "PATCH", secure: true, body: { action } }).then(load).catch(() => {});
  const shown = list?.filter((b) => b.customerName.toLowerCase().includes(f.name.toLowerCase())
    && (!f.manager || b.managerId === f.manager) && (!f.status || b.status === f.status)
    && (!f.payment || b.paymentStatus === f.payment) && (!f.date || b.eventDate.startsWith(f.date)));

  return (<div className="wrap space-y-4"><h1 className="text-4xl">All bookings</h1>
    <div className="grid gap-3 md:grid-cols-5">
      <input className="field" placeholder="Customer name" value={f.name} onChange={set("name")} />
      <select className="field" value={f.manager} onChange={set("manager")}><option value="">All managers</option>
        {users.filter((u) => u.role === "manager").map((u) => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}</select>
      <select className="field" value={f.status} onChange={set("status")}><option value="">All statuses</option>
        {["Pending", "Confirmed", "Rejected", "Cancelled", "Preparation", "In Progress", "Completed"].map((s) => <option key={s}>{s}</option>)}</select>
      <select className="field" value={f.payment} onChange={set("payment")}><option value="">All payments</option>
        {["Pending", "Paid", "Refunded"].map((s) => <option key={s}>{s}</option>)}</select>
      <input className="field" type="date" value={f.date} onChange={set("date")} /></div>
    <p role="alert" className="text-chili">{msg}</p>
    {!shown ? <p>Loading…</p> : !shown.length ? <p>No bookings found.</p> : shown.map((b) => <details key={b._id} className="rounded-xl bg-white p-4">
      <summary className="cursor-pointer">{b.customerName}, {b.package.name}, {b.status}, {b.paymentStatus}{b.issue ? `, issue: ${b.issue.status}` : ""}</summary>
      <p>Date: {b.eventDate.slice(0, 10)}</p><p>Location: {b.location}</p><p>Guests: {b.guests}</p><p>Total: {b.total} BDT</p><p>Notes: {b.notes || "None"}</p>
      {b.issue && <p>Issue by {b.issue.by}: {b.issue.text}</p>}
      <div className="flex gap-4">
        {b.issue?.status === "Open" && <button className="underline" onClick={() => handle(b, "resolve")}>Resolve</button>}
        <button className="text-chili underline" onClick={() => handle(b, "fraud")}>Mark fraud</button></div>
      <h3>Menu</h3>{b.package.menu.map((m, i) => <p key={i}>{m.name} ({m.category})</p>)}</details>)}
  </div>);
}