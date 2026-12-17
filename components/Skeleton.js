export default function Skeleton() {
  return (<div role="status" aria-label="Loading" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((n) => <div key={n} className="animate-pulse space-y-3 rounded-2xl bg-white p-4">
      <div className="h-40 rounded-xl bg-leaf/10" />
      <div className="h-5 w-2/3 rounded bg-leaf/10" />
      <div className="h-4 rounded bg-leaf/10" />
    </div>)}
  </div>);
}