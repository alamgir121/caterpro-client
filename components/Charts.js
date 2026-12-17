"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

function Bars({ title, rows }) {
    const max = Math.max(1, ...rows.map((r) => r[1]));
    return (<div className="rounded-xl bg-white p-4"><h2 className="mb-3 text-xl">{title}</h2>
        {!rows.length ? <p>No data yet.</p> : rows.map(([label, value]) => <div key={label} className="mb-2">
            <p className="flex justify-between gap-2"><span>{label}</span><span>{value}</span></p>
            <div className="h-3 rounded bg-rice"><div className="h-3 rounded bg-leaf" style={{ width: `${(value / max) * 100}%` }} /></div></div>)}
    </div>);
}

export default function Charts({ stats, role }) {
    const [users, setUsers] = useState([]);
    useEffect(() => { if (role === "admin") api("/admin/users", { secure: true }).then(setUsers).catch(() => { }); }, [role]);
    const name = (id) => { const u = users.find((x) => x._id === id); return u ? `${u.name} (${u.email})` : id; };

    return (<div className="grid gap-4 md:grid-cols-2">
        <Bars title="Booking status" rows={stats.statuses.map((s) => [s._id, s.n])} />
        <Bars title={role === "customer" ? "Monthly spending (BDT)" : "Monthly revenue (BDT)"} rows={stats.monthly.map((m) => [m._id, m.amount])} />
        <Bars title="Popular packages" rows={stats.popular.map((p) => [p.name, p.n])} />
        {role === "admin" && <Bars title="Bookings by manager" rows={(stats.byManager || []).map((m) => [name(m._id), m.n])} />}
    </div>);
}