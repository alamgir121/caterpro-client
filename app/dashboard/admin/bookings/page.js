"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

export default function AdminBookings() {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === "admin";
  const [list, setList] = useState(null), [msg, setMsg] = useState("");
  const [f, setF] = useState({ name: "", status: "", payment: "", date: "" });
  useEffect(() => { if (ok) api("/bookings", { secure: true }).then(setList).catch((e) => setMsg(e.message)); }, [ok]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <p className="wrap">You don’t have access to this page.</p>;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const shown = list?.filter((b) => b.customerName.toLowerCase().includes(f.name.toLowerCase())
    && (!f.status || b.status === f.status) && (!f.payment || b.paymentStatus === f.payment)
    && (!f.date || b.eventDate.startsWith(f.date)));

  return (<div className="wrap space-y-4"><h1 className="text-4xl">All bookings</h1>
    <div className="grid gap-3 md:grid-cols-4">
      <input className="field" placeholder="Customer name" value={f.name} onChange={set("name")} />
      <select className="field" value={f.status} onChange={set("status")}><option value="">All statuses</option>
        {["Pending", "Confirmed", "Rejected", "Cancelled", "Preparation", "In Progress", "Completed"].map((s) => <option key={s}>{s}</option>)}</select>
      <select className="field" value={f.payment} onChange={set("payment")}><option value="">All payments</option><option>Pending</option><option>Paid</option></select>
      <input className="field" type="date" value={f.date} onChange={set("date")} /></div>
    <p role="alert" className="text-chili">{msg}</p>
    {!shown ? <p>Loading…</p> : !shown.length ? <p>No bookings found.</p> : shown.map((b) => <details key={b._id} className="rounded-xl bg-white p-4">
      <summary className="cursor-pointer">{b.customerName}, {b.package.name}, {b.status}, {b.paymentStatus}</summary>
      <p>Date: {b.eventDate.slice(0, 10)}</p><p>Location: {b.location}</p><p>Guests: {b.guests}</p><p>Total: {b.total} BDT</p><p>Notes: {b.notes || "None"}</p></details>)}
  </div>);
}