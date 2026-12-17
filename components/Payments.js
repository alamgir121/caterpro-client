"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";
import Unauthorized from "@/app/unauthorized/page";

export default function Payments({ role }) {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === role;
  const [state, setState] = useState(null), [filter, setFilter] = useState(""), [msg, setMsg] = useState("");

  const load = () => Promise.all([api("/transactions", { secure: true }), api("/stats", { secure: true }),
    role === "admin" ? api("/admin/users", { secure: true }) : []])
    .then(([rows, stats, users]) => setState({ rows, stats, users })).catch((e) => setMsg(e.message));
  useEffect(() => { if (ok) load(); }, [ok]);

  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <Unauthorized />;
  if (!state) return <p className="wrap">{msg || "Loading…"}</p>;

  const { rows, stats, users } = state;
  const shown = rows.filter((t) => !filter || t.status === filter);
  const manager = (id) => users.find((u) => u._id === id)?.name || "Unknown";
  const due = stats.awaiting.reduce((sum, b) => sum + b.total, 0);
  const refund = (t) => confirm("Mark as refunded?") &&
    api(`/transactions/${t._id}/refund`, { method: "PATCH", secure: true }).then(load).catch(() => {});

  return (<div className="wrap space-y-4"><h1 className="text-4xl">Payments</h1>
    <p>Total {role === "customer" ? "paid" : "received"}: {stats.revenue[0]?.amount || 0} BDT</p>
    <p>Successful transactions: {stats.revenue[0]?.n || 0}</p>
    <p>Pending payments: {due} BDT</p>

    <h2 className="text-2xl">Awaiting payment</h2>
    {!stats.awaiting.length ? <p>None.</p> : stats.awaiting.map((b) => <p key={b._id}>{b.customerName}, {b.package.name}, {b.total} BDT</p>)}

    <h2 className="text-2xl">Transactions</h2>
    <select className="field !w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
      <option value="">All</option>{["Paid", "Pending", "Failed", "Refunded"].map((s) => <option key={s}>{s}</option>)}</select>
    {!shown.length ? <p>No transactions found.</p> : shown.map((t) => <details key={t._id} className="rounded-xl bg-white p-4">
      <summary className="cursor-pointer">{t.customerName}, {t.amount} BDT, {t.method}, {t.status}</summary>
      <p className="break-all">Transaction ID: {t.tranId}</p>
      <p>Date: {new Date(t.createdAt).toLocaleString()}</p>
      {role === "admin" && <p>Manager: {manager(t.managerId)}</p>}
      {t.note && <p>{t.note}</p>}
      {role === "admin" && t.status === "Paid" && <button className="btn" onClick={() => refund(t)}>Refund</button>}
    </details>)}
  </div>);
}