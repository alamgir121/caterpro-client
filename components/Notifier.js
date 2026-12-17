"use client";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { api, authClient } from "@/lib/client";

export default function Notifier() {
  const { data } = authClient.useSession(), user = data?.user;

  useEffect(() => {
    if (user?.role !== "customer") return;
    const key = `booking-status-${user.id}`;

    async function check() {
      try {
        const rows = await api("/bookings", { secure: true });
        const old = JSON.parse(localStorage.getItem(key) || "{}"), now = {};
        for (const b of rows) {
          now[b._id] = `${b.status}|${b.paymentStatus}`;
          if (old[b._id] && old[b._id] !== now[b._id]) {
            const text = b.paymentStatus === "Paid" ? "payment successful" : `booking is now ${b.status}`;
            toast(`${b.package.name}: ${text}`, { id: b._id, duration: 6000 });
          }
        }
        localStorage.setItem(key, JSON.stringify(now));
      } catch {}
    }

    check();
    const timer = setInterval(check, 20000);
    return () => clearInterval(timer);
  }, [user?.id, user?.role]);

  return null;
}