export default function EnquiriesLoading() {
  return (
    <div className="flex animate-pulse flex-col gap-6" aria-busy="true" aria-label="Loading enquiries">
      <div className="space-y-3">
        <div className="h-3 w-20 rounded bg-white/[0.06]" />
        <div className="h-9 w-52 rounded-lg bg-white/[0.07]" />
        <div className="h-4 w-full max-w-md rounded bg-white/[0.05]" />
      </div>
      <div className="h-40 rounded-2xl border border-white/[0.05] bg-[#0b0f09]" />
      <div className="overflow-hidden rounded-2xl border border-white/[0.05] bg-[#0b0f09]">
        <div className="h-12 border-b border-white/[0.05] bg-white/[0.02]" />
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="flex items-center gap-4 border-b border-white/[0.04] px-5 py-5 last:border-b-0">
            <div className="h-4 w-36 rounded bg-white/[0.07]" />
            <div className="h-4 w-44 rounded bg-white/[0.05]" />
            <div className="h-4 w-24 rounded bg-white/[0.05]" />
            <div className="ml-auto h-6 w-20 rounded-full bg-white/[0.06]" />
          </div>
        ))}
      </div>
    </div>
  );
}
