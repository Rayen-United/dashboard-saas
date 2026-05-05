"use client";

export function Toggle({
  id,
  label,
  description,
  defaultChecked = false,
}: {
  id: string;
  label: string;
  description?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/20 px-4 py-3 transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-white/[0.12] hover:bg-black/30 hover:shadow-[0_14px_50px_-40px_rgba(88,71,246,0.35)] motion-reduce:transition-none active:scale-[0.995]"
    >
      <span className="min-w-0">
        <span className="block text-sm font-medium text-zinc-100">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500">{description}</span>
        ) : null}
      </span>
      <span className="relative inline-block h-8 w-[52px] shrink-0 align-middle">
        <input
          id={id}
          type="checkbox"
          className="peer absolute inset-0 z-10 cursor-pointer opacity-0"
          defaultChecked={defaultChecked}
        />
        <span
          aria-hidden
          className="block h-8 w-[52px] rounded-full bg-zinc-700/90 shadow-inner ring-1 ring-inset ring-white/5 transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] peer-checked:bg-violet-600 peer-checked:shadow-[0_0_24px_-4px_rgba(139,92,246,0.75)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-500/50"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute left-1 top-1 block h-6 w-6 rounded-full bg-white shadow-md ring-1 ring-black/10 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.45,0.64,1)] peer-checked:translate-x-[22px] peer-checked:shadow-[0_4px_18px_-2px_rgba(139,92,246,0.55)] motion-reduce:transition-none"
        />
      </span>
    </label>
  );
}
