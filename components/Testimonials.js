"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

export default function Testimonials() {
  const [list, setList] = useState([]);
  useEffect(() => { api("/reviews").then(setList).catch(() => {}); }, []);
  if (!list.length) return null;
  return (<section className="wrap"><h2 className="mb-6 text-3xl">What customers say</h2>
    <div className="grid gap-6 md:grid-cols-3">{list.map((r) => <figure key={r._id} className="rounded-2xl bg-white p-5">
      <blockquote>{r.review.comment}</blockquote>
      <figcaption className="mt-3 font-semibold">{r.customerName}, {r.review.rating}/5</figcaption></figure>)}</div></section>);
}