function Shimmer({ className }: { className?: string }) {
  return (
    <span
      className={`relative isolate inline-block overflow-hidden rounded-md bg-zinc-800/80 ${className ?? ""}`}
    >
      <span
        className="absolute inset-y-0 -left-full z-10 w-full bg-gradient-to-r from-transparent via-white/[0.07] to-transparent animate-shimmer"
        aria-hidden
      />
    </span>
  );
}

export function TableSkeleton({
  columns,
  rows = 5,
}: {
  columns: readonly string[];
  rows?: number;
}) {
  return (
    <div className="overflow-x-auto animate-pulse-slow" aria-busy aria-label="Loading table">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/[0.06] bg-black/20">
            {columns.map((c) => (
              <th key={c} className="px-5 py-3.5 sm:px-6">
                <Shimmer className="h-3 w-20" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, ri) => (
            <tr key={ri} className="border-b border-white/[0.05] last:border-0">
              {columns.map((c) => (
                <td key={`${ri}-${c}`} className="px-5 py-4 sm:px-6">
                  <Shimmer className="h-4 w-[min(240px,80%)]" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
