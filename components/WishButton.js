"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

export default function WishButton({ id }) {
    const { data } = authClient.useSession(), customer = data?.user.role === "customer";
    const [saved, setSaved] = useState(false);
    useEffect(() => { if (customer) api("/wishlist", { secure: true }).then((l) => setSaved(l.some((p) => p._id === id))).catch(() => { }); }, [customer, id]);
    if (!customer) return null;
    const toggle = () => api(`/wishlist/${id}`, { method: "POST", secure: true }).then((r) => setSaved(r.saved)).catch(() => { });
    return <button className="btn" onClick={toggle}>{saved ? "♥ Saved" : "♡ Save to wishlist"}</button>;
}