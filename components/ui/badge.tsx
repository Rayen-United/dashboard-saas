export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "success" | "warning" | "neutral" | "danger";
}) {
  const styles = {
    success:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-300 ring-emerald-500/15",
    warning:
      "border-amber-500/25 bg-amber-500/10 text-amber-200 ring-amber-500/15",
    neutral: "border-white/10 bg-white/[0.04] text-zinc-300 ring-white/10",
    danger: "border-rose-500/25 bg-rose-500/10 text-rose-200 ring-rose-500/15",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ring-1 ring-inset transition-[color,background-color,border-color,box-shadow] duration-200 ${styles[tone]}`}
    >
      {children}
    </span>
  );
}
