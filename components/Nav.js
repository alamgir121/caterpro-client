"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/client";

const links = [["/", "Home"], ["/packages", "Catering services"], ["/about", "About us"], ["/contact", "Contact"]];

export default function Nav() {
  const { data } = authClient.useSession(), u = data?.user, path = usePathname();
  const [menu, setMenu] = useState(false), [drop, setDrop] = useState(false);
  useEffect(() => { setMenu(false); setDrop(false); }, [path]);

  async function logout() {
    await authClient.signOut();
    location.href = "/";
  }

  return (<header className="bg-leaf text-white"><nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
    <Link href="/" className="mr-auto font-head text-2xl">🍽️ Cater<span className="text-turmeric">Pro</span></Link>

    <button className="md:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>

    <div className={`${menu ? "flex" : "hidden"} order-last w-full flex-col gap-4 md:order-none md:flex md:w-auto md:flex-row md:items-center`}>
      {links.map(([href, label]) => <Link key={href} href={href} className={path === href ? "text-turmeric" : "hover:text-turmeric"}>{label}</Link>)}
      {!u && <><Link href="/login">Log in</Link><Link href="/register" className="text-turmeric">Register</Link></>}
    </div>

    {u && <div className="relative">
      <button aria-label="Account menu" aria-expanded={drop} onClick={() => setDrop(!drop)}
        className="flex size-10 items-center justify-center overflow-hidden rounded-full bg-turmeric font-semibold text-ink">
        {u.image ? <img src={u.image} alt="" className="size-full object-cover" /> : u.name[0].toUpperCase()}
      </button>
      {drop && <div className="absolute right-0 z-20 mt-2 flex w-48 flex-col gap-2 rounded-xl bg-white p-4 text-ink shadow-lg">
        <p className="font-semibold">{u.name}</p>
        <Link href={`/dashboard/${u.role}`}>Dashboard</Link>
        {u.role !== "admin" && <Link href={`/dashboard/${u.role}/profile`}>Profile</Link>}
        <button className="text-left text-chili" onClick={logout}>Log out</button>
      </div>}
    </div>}
  </nav></header>);
}