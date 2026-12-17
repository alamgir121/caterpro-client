import Link from "next/link";
export default function Card({ p }) {
  return (<article className="flex h-full flex-col overflow-hidden rounded-2xl border border-leaf/15 bg-white">
    <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
    <div className="flex flex-1 flex-col gap-2 p-4"><h3 className="text-xl">{p.name}</h3>
      <p className="line-clamp-2 flex-1">{p.description}</p>
      <p>{p.category}, minimum {p.minGuests} guests</p>
      <p className="font-semibold text-chili">{p.price} BDT per person</p>
      <Link href={`/packages/${p._id}`} className="btn text-center">View details</Link></div></article>);
}
