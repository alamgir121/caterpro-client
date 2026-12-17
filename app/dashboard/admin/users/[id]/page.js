"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api, authClient } from "@/lib/client";
import Unauthorized from "@/app/unauthorized/page";

export default function UserDetails() {
  const { id } = useParams(), { data, isPending } = authClient.useSession();
  const ok = data?.user.role === "admin";
  const [state, setState] = useState(null), [msg, setMsg] = useState("");

  useEffect(() => {
    if (!ok) return;
    Promise.all(["/admin/users", "/manage/packages", "/bookings"].map((p) => api(p, { secure: true })))
      .then(([users, packages, bookings]) => setState({
        user: users.find((u) => u._id === id),
        packages: packages.filter((p) => p.managerId === id),
        bookings: bookings.filter((b) => b.managerId === id || b.customerId === id),
      })).catch((e) => setMsg(e.message));
  }, [ok, id]);

  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <Unauthorized />;
  if (!state) return <p className="wrap">{msg || "Loading…"}</p>;
  const { user: u, packages, bookings } = state;
  if (!u) return <p className="wrap">User not found.</p>;

  return (<div className="wrap space-y-4"><h1 className="text-4xl">{u.name}</h1>
    <div className="rounded-xl bg-white p-4">
      <p>Email: {u.email}</p><p>Role: {u.role}</p><p>Phone: {u.phone || "Not added"}</p>
      <p>Status: {u.active === false ? "Deactivated" : "Active"}</p>
      {u.role === "manager" && <p>Business: {u.businessName || "Not added"}, {u.address || "No address"}</p>}</div>
    {u.role === "manager" && <><h2 className="text-2xl">Packages ({packages.length})</h2>
      {packages.map((p) => <p key={p._id}>{p.name}, {p.price} BDT, {p.available ? "visible" : "hidden"}</p>)}</>}
    <h2 className="text-2xl">Bookings ({bookings.length})</h2>
    {!bookings.length ? <p>No bookings.</p> : bookings.map((b) => <p key={b._id}>
      {b.customerName}, {b.package.name}, {b.eventDate.slice(0, 10)}, {b.status}, {b.paymentStatus}</p>)}
  </div>);
}