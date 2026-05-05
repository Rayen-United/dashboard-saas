function Block({ className }: { className?: string }) {
  return (
    <span
      className={`relative isolate inline-block overflow-hidden rounded-lg bg-zinc-800/80 ${className ?? ""}`}
    >
      <span
        className="absolute inset-y-0 -left-full z-10 w-full bg-gradient-to-r from-transparent via-white/[0.07] to-transparent animate-shimmer"
        aria-hidden
      />
    </span>
  );
}

export default function DashboardLoading() {
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="animate-pulse-slow">
          <Block className="mb-2 h-3 w-24" />
          <Block className="h-8 w-64 max-w-full" />
          <Block className="mt-3 h-4 w-full max-w-xl" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)]"
            >
              <Block className="h-3 w-24" />
              <Block className="mt-4 h-9 w-32" />
              <Block className="mt-3 h-3 w-40" />
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 lg:col-span-2">
            <Block className="h-5 w-40" />
            <Block className="mt-2 h-4 w-full max-w-sm" />
            <div className="mt-8 space-y-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="flex gap-3">
                  <Block className="mt-1 h-2 w-2 shrink-0 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Block className="h-4 w-full" />
                    <Block className="h-3 w-28" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 lg:col-span-3">
            <div className="flex flex-wrap justify-between gap-4">
              <div className="space-y-2">
                <Block className="h-5 w-44" />
                <Block className="h-4 w-56" />
              </div>
              <Block className="h-8 w-28 rounded-md" />
            </div>
            <div className="mt-8 h-[250px] w-full rounded-lg border border-white/[0.04] bg-black/15 p-3">
              <Block className="h-full w-full rounded-md opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
