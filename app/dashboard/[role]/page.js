"use client";
import Charts from "@/components/Charts";
import Unauthorized from "@/app/unauthorized/page";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api, authClient } from "@/lib/client";

const next = { Pending: ["Confirmed", "Rejected"], Confirmed: ["Preparation"], Preparation: ["In Progress"], "In Progress": ["Completed"] };

export default function Dashboard() {
  const { role } = useParams(), { data, isPending } = authClient.useSession();
  const [rows, setRows] = useState(null), [stats, setStats] = useState(null), [msg, setMsg] = useState("");
  const load = () => Promise.all([api("/bookings", { secure: true }), api("/stats", { secure: true })])
    .then(([b, s]) => { setRows(b); setStats(s); }).catch((e) => setMsg(e.message));
  const ok = data?.user.role === role;
  useEffect(() => { if (ok) load(); }, [ok]);

  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <Unauthorized />;

  const act = async (path, options) => {
    try {
      const r = await api(path, { ...options, secure: true });
      if (r.url) location.href = r.url; else load();
    } catch (e) { setMsg(e.message); }
  };
  const status = (b, s) => confirm(`Change this booking to ${s}?`) && act(`/bookings/${b._id}/status`, { method: "PATCH", body: { status: s } });

  const cards = stats && [
    ["Total bookings", stats.total[0]?.n || 0],
    [role === "customer" ? "Paid (BDT)" : "Revenue (BDT)", stats.revenue[0]?.amount || 0],
    ["Pending requests", stats.statuses.find((s) => s._id === "Pending")?.n || 0],
    ["Confirmed", stats.statuses.find((s) => s._id === "Confirmed")?.n || 0],
    ["Completed", stats.statuses.find((s) => s._id === "Completed")?.n || 0],
    ["Awaiting payment", stats.awaiting.length],
    ...(role !== "customer" ? [["Packages", stats.packages || 0]] : []),
    ...(role === "admin" ? [
      ["Customers", stats.counts?.find((c) => c._id === "customer")?.n || 0],
      ["Managers", stats.counts?.find((c) => c._id === "manager")?.n || 0],
    ] : []),
  ];

  return (
    <div className="wrap space-y-6">
      <h1 className="text-4xl capitalize">{role} dashboard</h1>
      <p role="alert" className="text-chili">{msg}</p>

      <div className="flex flex-wrap items-center gap-3">
        {role !== "admin" && <a href={`/dashboard/${role}/profile`} className="btn">My profile</a>}
        <a href={`/dashboard/${role}/${role === "admin" ? "transactions" : "payments"}`} className="btn">Payments</a>
        {role === "manager" && <a href="/dashboard/manager/packages" className="btn">Manage packages</a>}
        {role === "admin" && <>
          <a href="/dashboard/admin/users" className="btn">Users</a>
          <a href="/dashboard/admin/categories" className="btn">Categories</a>
          <a href="/dashboard/admin/packages" className="btn">Packages</a>
          <a href="/dashboard/admin/bookings" className="btn">All bookings</a>
        </>}
      </div>

      {cards && <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map(([label, value]) => <div key={label} className="rounded-xl bg-white p-4">
          <p>{label}</p><p className="font-head text-3xl">{value}</p></div>)}
      </div>}

      {stats && <Charts stats={stats} role={role} />}

      {!rows ? <p>Loading bookings…</p> : !rows.length ? <p>No bookings yet.</p> :
        <div className="overflow-x-auto rounded-xl bg-white">
          <table className="w-full text-left [&_td]:p-3 [&_th]:p-3">
            <thead><tr>{["Customer", "Package", "Date", "Guests", "Total", "Status", "Payment", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{rows.map((b) => <tr key={b._id} className="border-t border-leaf/15">
              <td>{b.customerName}</td>
              <td>{role === "admin" ? b.package.name : <a className="underline" href={`/dashboard/${role}/bookings/${b._id}`}>{b.package.name}</a>}</td>
              <td>{b.eventDate.slice(0, 10)}</td>
              <td>{b.guests}</td>
              <td>{b.total}</td>
              <td>{b.status}</td>
              <td>{b.paymentStatus}</td>
              <td className="space-x-2 whitespace-nowrap">
                {role === "manager" && next[b.status]?.map((s) => <button key={s} className="underline" onClick={() => status(b, s)}>{s}</button>)}
                {role === "customer" && b.status === "Pending" && <button className="underline" onClick={() => status(b, "Cancelled")}>Cancel</button>}
                {role === "customer" && b.status === "Completed" && b.paymentStatus !== "Paid" && <button className="btn" onClick={() => act(`/payments/init/${b._id}`, { method: "POST" })}>Pay now</button>}
              </td>
            </tr>)}</tbody>
          </table>
        </div>}
    </div>
  );
}