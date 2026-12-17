"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, authClient } from "@/lib/client";
import WishButton from "@/components/WishButton";
export default function Details() {
  const { id } = useParams(), router = useRouter(), { data } = authClient.useSession();
  const [p, setP] = useState(null), [msg, setMsg] = useState(""), [guests, setGuests] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => { api(`/packages/${id}`).then(setP).catch((e) => setMsg(e.message)); }, [id]);
  if (!p) return <p className="wrap">{msg || "Loading…"}</p>;

  async function book(e) {
    e.preventDefault();
    if (!data) return router.push("/login");
    setBusy(true);
    try {
      await api("/bookings", { method: "POST", secure: true, body: { ...Object.fromEntries(new FormData(e.target)), packageId: id } });
      router.push("/dashboard/customer");
    } catch (err) { setMsg(err.message); setBusy(false); }
  }

  return (<div className="wrap grid gap-8 md:grid-cols-3">
    <div className="space-y-4 md:col-span-2">
      <img src={p.image} alt={p.name} className="h-72 w-full rounded-2xl object-cover" />
      {p.images?.length > 0 && <div className="grid grid-cols-3 gap-3">
        {p.images.map((src, i) => <img key={i} src={src} alt="" className="h-28 w-full rounded-xl object-cover" />)}</div>}
      <h1 className="text-4xl">{p.name}</h1>
      <WishButton id={id} />
      <p className="text-2xl font-semibold text-chili">{p.price} BDT per person</p>
      <p>{p.description}</p><p>{p.info}</p>
      <p>{p.category}. By {p.manager?.businessName || p.manager?.name}. Minimum {p.minGuests} guests.</p>
      <h2 className="text-2xl">Menu</h2>
      {p.menu.map((m, i) => <div key={i} className="flex gap-3 border-b border-leaf/15 py-3">
        {m.image && <img src={m.image} alt="" className="size-16 rounded-lg object-cover" />}
        <div><h3>{m.name} ({m.category})</h3><p>{m.description}</p></div></div>)}
    </div>

    <form onSubmit={book} className="h-fit space-y-3 rounded-2xl bg-white p-5"><h2 className="text-2xl">Book this package</h2>
      <input name="eventType" required placeholder="Event type" className="field" />
      <input name="eventDate" required type="date" className="field" />
      <input name="location" required placeholder="Location" className="field" />
      <input name="guests" required type="number" min={p.minGuests} placeholder="Guests" className="field" value={guests} onChange={(e) => setGuests(e.target.value)} />
      <textarea name="notes" placeholder="Special requirements" className="field" />
      <p className="font-semibold">Total: {p.price * (Number(guests) || 0)} BDT</p>
      <p role="alert" className="text-chili">{msg}</p>
      <button className="btn w-full" disabled={busy}>{busy ? "Sending…" : "Book This Package"}</button>
    </form>
  </div>);
}