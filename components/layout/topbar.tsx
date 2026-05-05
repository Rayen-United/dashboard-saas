export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-white/[0.06] bg-[#0a0c0f]/75 px-6 shadow-[0_24px_60px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150 transition-[border-color,box-shadow] duration-300">
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold tracking-tight text-white sm:text-[15px]">
          Dashboard Panel
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 text-[11px] font-medium uppercase tracking-wide text-emerald-300 shadow-[0_0_24px_-8px_rgba(52,211,153,0.45)] transition-[box-shadow,transform] duration-300 animate-pulse-slow hover:shadow-[0_0_34px_-6px_rgba(52,211,153,0.55)] motion-reduce:animate-none sm:inline-flex">
          Live
        </span>
        <div
          className="h-8 w-8 rounded-full border border-white/12 bg-gradient-to-br from-zinc-600 to-zinc-900 shadow-inner ring-2 ring-black/50 transition-[transform,box-shadow] duration-300 hover:-translate-y-px hover:shadow-[0_0_24px_-6px_rgba(244,244,245,0.15)] active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-inner"
          aria-hidden
        />
      </div>
    </header>
  );
}
