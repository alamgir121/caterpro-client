"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import Card from "./Card";
import Skeleton from "./Skeleton";

export default function List({ filters = false }) {
  const [q, setQ] = useState({ search: "", category: "", min: "", max: "", sort: "", page: 1, limit: filters ? 9 : 3 });
  const [data, setData] = useState(null), [error, setError] = useState(""), [cats, setCats] = useState([]);

  useEffect(() => { api("/categories").then(setCats).catch(() => {}); }, []);
  useEffect(() => {
    let live = true;
    setData(null); setError("");
    api(`/packages?${new URLSearchParams(q)}`).then((d) => live && setData(d)).catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [q]);

  const set = (k) => (e) => setQ({ ...q, [k]: e.target.value, page: 1 });

  return (<div className="space-y-6">
    {filters && <div className="grid gap-3 md:grid-cols-5">
      <input className="field" placeholder="Search by name" value={q.search} onChange={set("search")} />
      <select className="field" value={q.category} onChange={set("category")}><option value="">All categories</option>{cats.map((c) => <option key={c._id}>{c.name}</option>)}</select>
      <input className="field" type="number" placeholder="Min price" value={q.min} onChange={set("min")} />
      <input className="field" type="number" placeholder="Max price" value={q.max} onChange={set("max")} />
      <select className="field" value={q.sort} onChange={set("sort")}><option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
      <button className="text-left underline" onClick={() => setQ({ ...q, search: "", category: "", min: "", max: "", sort: "", page: 1 })}>Clear filters</button></div>}

    {error ? <p className="text-chili">{error}</p> : !data ? <Skeleton /> : !data.items.length ? <p>No packages found.</p> :
      <>{filters && <p>{data.total} packages</p>}<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((p) => <Card key={p._id} p={p} />)}</div></>}

    {filters && data?.pages > 1 && <div className="flex gap-2">{Array.from({ length: data.pages }, (_, i) =>
      <button key={i} className="btn" disabled={q.page === i + 1} onClick={() => setQ({ ...q, page: i + 1 })}>{i + 1}</button>)}</div>}
  </div>);
}