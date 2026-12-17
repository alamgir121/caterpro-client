"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function PaymentResult() {
  const router = useRouter();
  useEffect(() => {
    const result = new URLSearchParams(location.search).get("payment");
    if (result === "success") toast.success("Payment successful", { id: "pay" });
    if (result === "failed") toast.error("Payment failed", { id: "pay" });
    router.replace("/dashboard/customer");
  }, [router]);
  return <p className="wrap">Loading…</p>;
}