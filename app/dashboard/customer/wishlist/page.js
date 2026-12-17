"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";
import Card from "@/components/Card";

export default function Wishlist() {
  const { data } = authClient.useSession(), [list, setList] = useState(null);
  useEffect(() => { if (data) api("/wishlist", { secure: true }).then(setList).catch(() => setList([])); }, [data?.user.id]);
  return (<div className="wrap"><h1 className="mb-6 text-4xl">My wishlist</h1>
    {!list ? <p>Loading…</p> : !list.length ? <p>No saved packages yet.</p> :
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <Card key={p._id} p={p} />)}</div>}</div>);
}