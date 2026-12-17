"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api, authClient } from "@/lib/client";
import Unauthorized from "@/app/unauthorized/page";
import Quotation from "@/components/Quotation";

const steps = ["Pending", "Confirmed", "Preparation", "In Progress", "Completed"];

export default function BookingDetails({ role }) {
  const { id } = useParams(), { data, isPending } = authClient.useSession();
  const [b, setB] = useState(null), [msg, setMsg] = useState("");
  const ok = data?.user.role === role;
  const load = () => api(`/bookings/${id}`, { secure: true }).then(setB).catch((e) => setMsg(e.message));
  useEffect(() => { if (ok) load(); }, [ok, id]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <Unauthorized />;
  if (!b) return <p className="wrap">{msg || "Loading…"}</p>;

  async function send(path, method, body) {
    try { const r = await api(path, { method, body, secure: true }); if (r.url) location.href = r.url; else load(); }
    catch (e) { setMsg(e.message); }
  }
  const review = (e) => { e.preventDefault(); send(`/bookings/${id}/review`, "POST", Object.fromEntries(new FormData(e.target))); };
  const report = (e) => { e.preventDefault(); send(`/bookings/${id}/issue`, "POST", { text: e.target.text.value }); e.target.reset(); };

  return (<div className="wrap space-y-4"><h1 className="text-4xl">{b.package.name}</h1>
    <p role="alert" className="text-chili">{msg}</p>
    {steps.includes(b.status)
      ? <ol className="flex flex-wrap gap-2">{steps.map((s, i) => <li key={s} className={`rounded-full px-3 py-1 ${i <= steps.indexOf(b.status) ? "bg-leaf text-white" : "bg-white"}`}>{s}</li>)}</ol>
      : <p className="font-semibold">{b.status}</p>}
    <div className="rounded-xl bg-white p-4">
      <p>Customer: {b.customerName}</p>
      <p>Event: {b.eventType}, {b.eventDate.slice(0, 10)}</p><p>Location: {b.location}</p>
      <p>Guests: {b.guests}</p><p>Instructions: {b.notes || "None"}</p>
      <p>Price per person: {b.package.price} BDT</p><p className="font-semibold">Total: {b.total} BDT</p>
      <p>Payment: {b.paymentStatus}</p>{b.paidTranId && <p className="break-all">Transaction ID: {b.paidTranId}</p>}</div>

    {b.issue && <p>Issue ({b.issue.status}): {b.issue.text}</p>}
    {b.issue?.status !== "Open" && <form className="flex gap-2" onSubmit={report}>
      <input name="text" className="field" required placeholder="Report a problem" /><button className="btn">Report</button></form>}

    {role === "customer" && ["Confirmed", "Preparation", "In Progress", "Completed"].includes(b.status) && <Quotation b={b} />}
    <h2 className="text-2xl">Menu</h2>
    {b.package.menu.map((m, i) => <p key={i}>{m.name} ({m.category}): {m.description}</p>)}
    {role === "customer" && b.status === "Pending" &&
      <button className="btn" onClick={() => confirm("Cancel this booking?") && send(`/bookings/${id}/status`, "PATCH", { status: "Cancelled" })}>Cancel booking</button>}
    {role === "customer" && b.status === "Completed" && b.paymentStatus === "Pending" &&
      <button className="btn" onClick={() => send(`/payments/init/${id}`, "POST")}>Pay now</button>}
    {b.review && <p>Review: {b.review.rating}/5, {b.review.comment}</p>}
    {role === "customer" && b.status === "Completed" && !b.review && <form onSubmit={review} className="space-y-2">
      <h2 className="text-2xl">Write a review</h2>
      <select name="rating" className="field" defaultValue="5">{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select>
      <textarea name="comment" className="field" required placeholder="Your experience" />
      <button className="btn">Submit review</button></form>}
  </div>);
}
