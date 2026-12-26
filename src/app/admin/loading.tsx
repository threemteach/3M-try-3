export default function Loading() {
  return (
    <div role="status" aria-label="Loading dashboard" className="animate-pulse space-y-6">
      <span className="sr-only">Loading dashboard…</span>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded-md bg-[#e4e0ee]" />
          <div className="h-8 w-56 rounded-xl bg-[#e4e0ee]" />
        </div>
        <div className="h-11 w-32 rounded-xl bg-[#e4e0ee]" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-2xl border border-[#e4e0ee] bg-white" />
        ))}
      </div>
      <div className="h-14 rounded-2xl border border-[#e4e0ee] bg-white" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-72 rounded-2xl border border-[#e4e0ee] bg-white" />
        ))}
      </div>
    </div>
  );
}
