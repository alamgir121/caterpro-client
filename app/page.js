import Link from "next/link";
import List from "@/components/List";
export default function Home() {
  return (<><section className="bg-leaf text-white"><div className="wrap space-y-5 py-20">
      <h1 className="max-w-3xl text-5xl md:text-7xl">Feed the whole guest list without the phone calls</h1>
      <p className="max-w-xl">Compare catering packages, see every dish, and pay after your event is served.</p>
      <Link href="/packages" className="btn !bg-turmeric !text-ink">Explore catering services</Link>
      <Link href="/register" className="ml-4 underline">Become a catering partner</Link></div></section>
    <section className="wrap"><h2 className="mb-6 text-3xl">Featured packages</h2><List /></section>
    <section className="wrap"><h2 className="mb-6 text-3xl">How CaterPro works</h2><ol className="grid list-decimal gap-6 pl-5 md:grid-cols-4">
      <li>Explore packages</li><li>Send your event details</li><li>Get the booking confirmed</li><li>Enjoy the event, then pay</li></ol></section></>);
}
