"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/client";
export default function Nav() {
  const { data } = authClient.useSession(), [open, setOpen] = useState(false), u = data?.user;
  return (<header className="bg-leaf text-white"><nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
    <Link href="/" className="mr-auto font-head text-2xl">Cater<span className="text-turmeric">Pro</span></Link>
    <button className="md:hidden" onClick={() => setOpen(!open)}>Menu</button>
    <div onClick={() => setOpen(false)} className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center`}>
      <Link href="/">Home</Link><Link href="/packages">Catering services</Link>
      <Link href="/about">About us</Link><Link href="/contact">Contact</Link> 
      {u ? (<><Link href={`/dashboard/${u.role}`}>Dashboard</Link>
        <button onClick={async () => { await authClient.signOut(); location.href = "/"; }}>Log out {u.name}</button></>)
        : (<><Link href="/login">Log in</Link><Link href="/register" className="text-turmeric">Register</Link></>)}
    </div></nav></header>);
}
