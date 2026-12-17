"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

const item = () => ({ key: crypto.randomUUID(), name: "", description: "", category: "Main Course", image: "" });
const blank = () => ({ name: "", description: "", category: "", image: "", price: "", minGuests: "", info: "", available: true, menu: [item()] });
const labels = { name: "Package name", category: "Catering category", image: "Image URL", price: "Price per person (BDT)", minGuests: "Minimum guests" };

export default function ManagePackages() {
  const { data, isPending } = authClient.useSession(), ok = ["manager", "admin"].includes(data?.user.role);
  const [list, setList] = useState(null), [cats, setCats] = useState([]), [form, setForm] = useState(null);
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const load = () => api("/manage/packages", { secure: true }).then(setList).catch((e) => setMsg(e.message));
  useEffect(() => { if (ok) { load(); api("/categories").then(setCats).catch(() => { }); } }, [ok]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <p className="wrap">You don’t have access to this page. <a href="/" className="underline">Go home</a></p>;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setItem = (key, k, v) => set("menu", form.menu.map((m) => (m.key === key ? { ...m, [k]: v } : m)));
  const edit = (p) => { setMsg(""); setForm({ ...p, menu: p.menu.map((m) => ({ ...m, key: crypto.randomUUID() })) }); scrollTo(0, 0); };

  async function save(e) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      await api(form._id ? `/manage/packages/${form._id}` : "/manage/packages", { method: form._id ? "PUT" : "POST", secure: true, body: form });
      setForm(null); setMsg("Package saved"); load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  }
  async function remove(p) {
    if (!confirm(`Delete “${p.name}”?`)) return;
    try { await api(`/manage/packages/${p._id}`, { method: "DELETE", secure: true }); setMsg("Package deleted"); load(); }
    catch (err) { setMsg(err.message); }
  }

  return (<div className="wrap space-y-6">
    <div className="flex items-center justify-between"><h1 className="text-4xl">{data.user.role === "admin" ? "Edit packages" : "My packages"}</h1>{data.user.role === "manager" && <button className="btn" onClick={() => { setMsg(""); setForm(blank()); }}>Add package</button>}</div>
    <p role="status" className="text-chili">{msg}</p>
    {form && <form onSubmit={save} className="space-y-3 rounded-2xl bg-white p-5">
      <h2 className="text-2xl">{form._id ? "Edit package" : "New package"}</h2>
      <div className="grid gap-3 md:grid-cols-2">{Object.entries(labels).map(([k, label]) => <label key={k}>{label}
        <input className="field" required value={form[k]} onChange={(e) => set(k, e.target.value)} list={k === "category" ? "cats" : undefined}
          type={k === "price" || k === "minGuests" ? "number" : k === "image" ? "url" : "text"} min={k === "price" || k === "minGuests" ? 1 : undefined} /></label>)}</div>
      <datalist id="cats">{cats.map((c) => <option key={c._id} value={c.name} />)}</datalist>
      <textarea className="field" placeholder="More image URLs, one per line (max 5)" value={(form.images || []).join("\n")} onChange={(e) => set("images", e.target.value.split("\n"))} />
      <textarea className="field" required placeholder="Package description" value={form.description} onChange={(e) => set("description", e.target.value)} />
      <textarea className="field" placeholder="Additional information" value={form.info} onChange={(e) => set("info", e.target.value)} />
      <label className="flex gap-2"><input type="checkbox" checked={form.available} onChange={(e) => set("available", e.target.checked)} />Available for booking</label>
      <h3 className="text-xl">Menu items</h3>
      {form.menu.map((m) => <div key={m.key} className="grid gap-2 border-t border-leaf/15 pt-3 md:grid-cols-2">
        <input className="field" required placeholder="Item name" value={m.name} onChange={(e) => setItem(m.key, "name", e.target.value)} />
        <select className="field" value={m.category} onChange={(e) => setItem(m.key, "category", e.target.value)}>{["Appetizer", "Main Course", "Dessert", "Beverage"].map((c) => <option key={c}>{c}</option>)}</select>
        <input className="field" required placeholder="Short description" value={m.description} onChange={(e) => setItem(m.key, "description", e.target.value)} />
        <input className="field" type="url" placeholder="Image URL (optional)" value={m.image} onChange={(e) => setItem(m.key, "image", e.target.value)} />
        {form.menu.length > 1 && <button type="button" className="text-left text-chili underline" onClick={() => set("menu", form.menu.filter((x) => x.key !== m.key))}>Remove item</button>}
      </div>)}
      <button type="button" className="underline" onClick={() => set("menu", [...form.menu, item()])}>Add menu item</button>
      <div className="flex gap-4"><button className="btn" disabled={busy}>{busy ? "Saving…" : "Save package"}</button><button type="button" onClick={() => setForm(null)}>Cancel</button></div>
    </form>}
    {!list ? <p>Loading packages…</p> : !list.length ? <p>No packages yet. Add your first one.</p> :
      <ul className="divide-y divide-leaf/15 rounded-xl bg-white">{list.map((p) => <li key={p._id} className="flex flex-wrap items-center gap-4 p-4">
        <img src={p.image} alt="" className="size-16 rounded-lg object-cover" />
        <div className="mr-auto"><h3>{p.name}</h3><p>{p.price} BDT, {p.menu.length} items, {p.available ? "available" : "hidden"}</p></div>
        <button className="underline" onClick={() => edit(p)}>Edit</button><button className="text-chili underline" onClick={() => remove(p)}>Delete</button></li>)}</ul>}
  </div>);
}
