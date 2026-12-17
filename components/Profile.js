"use client";
import { useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";
import Unauthorized from "@/app/unauthorized/page";

const business = ["businessName", "businessDescription", "phone", "address", "businessImage"];

export default function Profile({ role }) {
  const { data, isPending } = authClient.useSession(), u = data?.user;
  const [info, setInfo] = useState(null), [msg, setMsg] = useState("");
  useEffect(() => { if (u?.role === "manager" && role === "manager") api("/manager/business", { secure: true }).then(setInfo).catch((e) => setMsg(e.message)); }, [u?.id]);
  if (isPending) return <p className="wrap">Loading…</p>;
  if (u?.role !== role) return <Unauthorized />;

  async function savePersonal(e) {
    e.preventDefault();
    const { error } = await authClient.updateUser(Object.fromEntries(new FormData(e.target)));
    setMsg(error ? error.message : "Profile updated");
  }
  async function saveBusiness(e) {
    e.preventDefault();
    try { await api("/manager/business", { method: "PATCH", secure: true, body: Object.fromEntries(new FormData(e.target)) }); setMsg("Business updated"); }
    catch (err) { setMsg(err.message); }
  }

  return (<div className="wrap !max-w-md space-y-6"><h1 className="text-4xl">My profile</h1>
    <p role="status" className="text-chili">{msg}</p><p>{u.email}</p>
    <form onSubmit={savePersonal} className="space-y-3">
      <input name="name" className="field" required defaultValue={u.name} placeholder="Name" />
      <input name="image" type="url" className="field" defaultValue={u.image || ""} placeholder="Profile image URL" />
      <input name="phone" className="field" defaultValue={u.phone || ""} placeholder="Phone" />
      <button className="btn">Save profile</button></form>
    {role === "manager" && info && <form onSubmit={saveBusiness} className="space-y-3"><h2 className="text-2xl">Business</h2>
      {business.map((k) => <input key={k} name={k} className="field" required defaultValue={info[k] || ""} placeholder={k} />)}
      <button className="btn">Save business</button></form>}
  </div>);
}