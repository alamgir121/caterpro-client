"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api, authClient } from "@/lib/client";
import Unauthorized from "@/app/unauthorized/page";
import Quotation from "@/components/Quotation";

const next = { Pending: ["Confirmed", "Rejected"], Confirmed: ["Preparation"], Preparation: ["In Progress"], "In Progress": ["Completed"] };
const groups = { Upcoming: ["Confirmed", "Preparation"], Ongoing: ["In Progress"], Completed: ["Completed"] };

export default function BookingTable({ role, title, events }) {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === role;
  const [rows, setRows] = useState(null), [tab, setTab] = useState("Upcoming");
  const load = () => api("/bookings", { secure: true }).then(setRows).catch((e) => toast.error(e.message));

  useEffect(() => {
    const result = new URLSearchParams(location.search).get("payment");
    if (result === "success") toast.success("Payment successful", { id: "pay" });
    if (result === "failed") toast.error("Payment failed", { id: "pay" });
  }, []);
  useEffect(() => { if (ok) load(); }, [ok]);

  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <Unauthorized />;

  const status = (b, s) => confirm(`Change this booking to ${s}?`) &&
    api(`/bookings/${b._id}/status`, { method: "PATCH", secure: true, body: { status: s } }).then(load).catch(() => { });
  const pay = (b) => api(`/payments/init/${b._id}`, { method: "POST", secure: true }).then((r) => (location.href = r.url)).catch(() => { });
  const shown = events ? rows?.filter((b) => groups[tab].includes(b.status)) : rows;

  return (<div className="wrap space-y-4"><h1 className="text-4xl">{title}</h1>
    {events && <div className="flex gap-2">{Object.keys(groups).map((g) =>
      <button key={g} className="btn" disabled={tab === g} onClick={() => setTab(g)}>{g}</button>)}</div>}
    {!shown ? <p>Loading…</p> : !shown.length ? <p>No bookings here yet.</p> :
      <div className="overflow-x-auto rounded-xl bg-white"><table className="w-full text-left [&_td]:p-3 [&_th]:p-3">
        <thead><tr>{["Customer", "Package", "Event", "Location", "Date", "Guests", "Total", "Status", "Payment", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{shown.map((b) => <tr key={b._id} className="border-t border-leaf/15">
          <td>{b.customerName}</td><td><Link className="underline" href={`/dashboard/${role}/bookings/${b._id}`}>{b.package.name}</Link></td>
          <td>{b.eventType}</td><td>{b.location}</td><td className="whitespace-nowrap">{b.eventDate.slice(0, 10)}</td><td>{b.guests}</td><td>{b.total}</td><td>{b.status}</td><td>{b.paymentStatus}</td>
          <td className="space-x-2 whitespace-nowrap">
            {role === "manager" && next[b.status]?.map((s) => <button key={s} className="underline" onClick={() => status(b, s)}>{s}</button>)}
            {role === "customer" && b.status === "Pending" && <button className="underline" onClick={() => status(b, "Cancelled")}>Cancel</button>}
            {role === "customer" && b.status === "Completed" && b.paymentStatus === "Pending" && <button className="btn" onClick={() => pay(b)}>Pay now</button>}
          </td></tr>)}</tbody></table></div>}
  </div>);
}