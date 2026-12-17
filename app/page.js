import Link from "next/link";
import List from "@/components/List";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";

const categories = [["💍", "Wedding Catering"], ["💼", "Corporate Catering"], ["🎂", "Birthday Party Catering"], ["🌳", "Outdoor Event Catering"], ["🏡", "Family Gathering Catering"]];
const reasons = ["Verified catering partners", "Flexible catering packages", "Transparent pricing", "Easy booking management", "Secure online payments"];
const steps = ["🔍 Explore catering packages", "📝 Submit your event requirements", "✅ Get your price confirmed", "🎉 Enjoy your event"];

export default function Home() {
  return (<>
    <section className="bg-leaf text-white"><div className="wrap grid items-center gap-8 py-20 md:grid-cols-2">
      <Reveal><div className="space-y-5">
        <h1 className="text-5xl md:text-6xl">Feed the whole guest list without the phone calls</h1>
        <p>Compare catering packages, see every dish, and pay after your event is served.</p>
        <Link href="/packages" className="btn !bg-turmeric !text-ink">Explore catering services</Link>
        <Link href="/register" className="ml-4 underline">Become a catering partner</Link></div></Reveal>
      <img src="/hero.jpg" alt="Catering spread at an event" className="h-80 w-full rounded-3xl object-cover" /></div></section>

    <section className="wrap"><h2 className="mb-6 text-3xl">Featured packages</h2><List />
      <Link href="/packages" className="btn mt-6">View all packages</Link></section>

    <section className="wrap"><Reveal><h2 className="mb-6 text-3xl">How CaterPro works</h2>
      <ol className="grid gap-4 md:grid-cols-4">{steps.map((s) => <li key={s} className="rounded-2xl bg-white p-5">{s}</li>)}</ol></Reveal></section>

    <section className="wrap"><Reveal><h2 className="mb-6 text-3xl">Popular categories</h2>
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">{categories.map(([icon, name]) => <div key={name} className="rounded-2xl bg-white p-5 text-center transition hover:-translate-y-1">
        <p className="text-4xl">{icon}</p><h3>{name}</h3></div>)}</div></Reveal></section>

    <section className="wrap"><Reveal><h2 className="mb-6 text-3xl">Why choose CaterPro?</h2>
      <ul className="grid gap-4 md:grid-cols-5">{reasons.map((r) => <li key={r} className="rounded-2xl border border-leaf/20 p-5 font-semibold">{r}</li>)}</ul></Reveal></section>

    <Testimonials />

    <section className="wrap"><div className="rounded-3xl bg-turmeric p-10 text-center"><h2 className="text-3xl">Run a catering business?</h2>
      <p className="mb-4">Register, then ask our admin to approve your manager account.</p>
      <Link href="/register" className="btn">Join as a partner</Link></div></section>
  </>);
}