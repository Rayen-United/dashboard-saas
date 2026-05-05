export function EmptyState({
  title,
  description,
  hint,
}: {
  title: string;
  description: string;
  hint?: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.1] bg-gradient-to-b from-black/25 to-black/10 px-8 py-14 text-center"
      role="status"
    >
      <span
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-violet-300 shadow-[0_0_40px_-12px_rgba(139,92,246,0.55)]"
        aria-hidden
      >
        <svg className="h-6 w-6 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      </span>
      <h3 className="mt-6 text-lg font-semibold tracking-tight text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">{description}</p>
      {hint ? (
        <p className="mt-4 text-xs font-medium uppercase tracking-wider text-zinc-600">{hint}</p>
      ) : null}
    </div>
  );
}
