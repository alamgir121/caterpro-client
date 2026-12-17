"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";

export default function Calendar() {
  const { data } = authClient.useSession();
  const [list, setList] = useState([]), [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  useEffect(() => { if (data) api("/bookings", { secure: true }).then(setList).catch(() => {}); }, [data?.user.id]);
  const [y, m] = month.split("-").map(Number);
  const blank = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate();
  const events = list.filter((b) => ["Confirmed", "Preparation", "In Progress", "Completed"].includes(b.status));
  return (<div className="wrap space-y-4"><h1 className="text-4xl">Event calendar</h1>
    <input type="month" className="field !w-auto" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
    <div className="overflow-x-auto"><div className="grid min-w-[640px] grid-cols-7 gap-1">
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <b key={d}>{d}</b>)}
      {Array.from({ length: blank }, (_, i) => <div key={`b${i}`} />)}
      {Array.from({ length: days }, (_, i) => {
        const date = `${month}-${String(i + 1).padStart(2, "0")}`;
        return (<div key={date} className="min-h-24 rounded-lg bg-white p-2"><p>{i + 1}</p>
          {events.filter((b) => b.eventDate.startsWith(date)).map((b) =>
            <Link key={b._id} href={`/dashboard/manager/bookings/${b._id}`} className="mb-1 block rounded bg-leaf px-1 text-sm text-white">{b.customerName}, {b.guests}</Link>)}</div>);
      })}</div></div></div>);
}