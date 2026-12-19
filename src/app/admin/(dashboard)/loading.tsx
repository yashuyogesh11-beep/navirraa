export default function AdminOverviewLoading() {
  return (
    <div className="flex animate-pulse flex-col gap-7" aria-busy="true" aria-label="Loading dashboard">
      <div className="space-y-3">
        <div className="h-3 w-20 rounded bg-white/[0.06]" />
        <div className="h-9 w-56 rounded-lg bg-white/[0.07]" />
        <div className="h-4 w-full max-w-md rounded bg-white/[0.05]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-36 rounded-2xl border border-white/[0.05] bg-[#0b0f09] p-5">
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 rounded bg-white/[0.07]" />
              <div className="h-9 w-9 rounded-xl bg-white/[0.06]" />
            </div>
            <div className="mt-5 h-9 w-16 rounded bg-white/[0.08]" />
            <div className="mt-3 h-3 w-28 rounded bg-white/[0.05]" />
          </div>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="h-72 rounded-2xl border border-white/[0.05] bg-[#0b0f09]" />
        <div className="h-72 rounded-2xl border border-white/[0.05] bg-[#0b0f09]" />
      </div>
    </div>
  );
}
