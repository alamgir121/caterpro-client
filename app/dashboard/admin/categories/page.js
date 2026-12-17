"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

const blank = { name: "", description: "", image: "" };

export default function Categories() {
  const { data, isPending } = authClient.useSession(), ok = data?.user.role === "admin";
  const [list, setList] = useState(null), [form, setForm] = useState(blank), [msg, setMsg] = useState("");
  const load = () => api("/categories").then(setList).catch((e) => setMsg(e.message));
  useEffect(() => { if (ok) load(); }, [ok]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (!ok) return <p className="wrap">You don’t have access to this page.</p>;

  async function send(path, method, body) {
    try { await api(path, { method, body, secure: true }); setForm(blank); setMsg("Done"); load(); }
    catch (e) { setMsg(e.message); }
  }
  const save = (e) => { e.preventDefault(); send(form._id ? `/categories/${form._id}` : "/categories", form._id ? "PUT" : "POST", form); };

  return (<div className="wrap space-y-4"><h1 className="text-4xl">Categories</h1>
    <form onSubmit={save} className="space-y-3 rounded-xl bg-white p-4">
      {Object.keys(blank).map((k) => <input key={k} className="field" required placeholder={k === "image" ? "Image URL" : k}
        value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />)}
      <button className="btn">{form._id ? "Update" : "Add"} category</button>
      {form._id && <button type="button" className="ml-4 underline" onClick={() => setForm(blank)}>Cancel</button>}
    </form>
    <p role="status" className="text-chili">{msg}</p>
    {!list ? <p>Loading…</p> : !list.length ? <p>No categories yet.</p> : list.map((c) => <div key={c._id} className="flex gap-4 rounded-xl bg-white p-4">
      <div className="mr-auto"><h3>{c.name}</h3><p>{c.description}</p></div>
      <button className="underline" onClick={() => setForm(c)}>Edit</button>
      <button className="text-chili underline" onClick={() => confirm(`Delete ${c.name}?`) && send(`/categories/${c._id}`, "DELETE")}>Delete</button></div>)}
  </div>);
}