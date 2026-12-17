"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/client";

const menu = {
  customer: [["", "Overview"], ["packages", "Explore packages"], ["bookings", "My bookings"], ["payments", "Payments"], ["profile", "Profile"],["wishlist", "Wishlist"]],
  manager: [["", "Overview"], ["packages", "Packages"], ["bookings", "Booking requests"], ["events", "Events"], ["payments", "Payments"], ["profile", "Profile"],["calendar", "Calendar"]],
  admin: [["", "Overview"], ["users", "Users"], ["categories", "Categories"], ["packages", "Packages"], ["bookings", "Bookings"], ["transactions", "Transactions"]],
};

export default function DashboardLayout({ children }) {
  const { data } = authClient.useSession(), path = usePathname(), u = data?.user;
  return (<div className="md:flex">
    {u && <aside className="bg-white p-4 md:w-60 md:shrink-0">
      <div className="mb-4 flex items-center gap-3">
        {u.image && <img src={u.image} alt="" className="size-10 rounded-full object-cover" />}
        <div><p className="font-semibold">{u.name}</p><p className="capitalize">{u.role}</p></div></div>
      <nav className="flex gap-2 overflow-x-auto md:flex-col">
        {(menu[u.role] || []).map(([slug, label]) => {
          const href = `/dashboard/${u.role}${slug && `/${slug}`}`;
          return <Link key={label} href={href} className={`whitespace-nowrap rounded-lg px-3 py-2 ${path === href ? "bg-leaf text-white" : "hover:bg-rice"}`}>{label}</Link>;
        })}
      </nav></aside>}
    <div className="min-w-0 flex-1">{children}</div>
  </div>);
}