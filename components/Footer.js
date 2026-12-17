"use client";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [msg, setMsg] = useState("");
  const subscribe = (e) => { e.preventDefault(); e.target.reset(); setMsg("Thanks for subscribing."); };
  return (<footer className="bg-leaf text-white"><div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
    <div><h3 className="text-2xl">Cater<span className="text-turmeric">Pro</span></h3><p>Catering for every gathering.</p></div>
    <div className="flex flex-col gap-1"><Link href="/">Home</Link><Link href="/packages">Catering services</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div>
    <div className="flex flex-col gap-1"><p>support@example.com</p><p>Dhaka, Bangladesh</p>
      <a href="https://x.com" aria-label="X">𝕏</a><a href="https://facebook.com">Facebook</a></div>
    <form onSubmit={subscribe} className="space-y-2"><p>Newsletter</p>
      <input className="field text-ink" type="email" required placeholder="Your email" />
      <button className="btn !bg-turmeric !text-ink">Subscribe</button><p role="status">{msg}</p></form>
  </div><p className="pb-4 text-center">© 2026 CaterPro</p></footer>);
}