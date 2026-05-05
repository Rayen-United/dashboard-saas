import Link from "next/link";
import RevenueChart from "@/components/RevenueChart";
import { SectionTitle } from "@/components/ui/section-title";

const stats = [
  { label: "Total Users", value: "24,891", hint: "+2.4% vs last month", accent: "violet" },
  { label: "Total Orders", value: "1,847", hint: "+182 this week", accent: "indigo" },
  { label: "Revenue", value: "$482,940", hint: "Net after fees", accent: "emerald" },
  { label: "Growth", value: "18.4%", hint: "QoQ trajectory", accent: "amber" },
] as const;

const activities = [
  {
    title: 'New user "Amelia Torres" joined the workspace',
    time: "2 minutes ago",
    dotClass: "bg-violet-400 shadow-[0_0_12px_rgb(167,139,250)]",
  },
  {
    title: 'Order ORD-9102 marked as shipped · $129.00',
    time: "18 minutes ago",
    dotClass: "bg-emerald-400 shadow-[0_0_12px_rgb(52,211,153)]",
  },
  {
    title: 'Invoice INV-7741 settled via Stripe',
    time: "1 hour ago",
    dotClass: "bg-indigo-400 shadow-[0_0_12px_rgb(129,140,248)]",
  },
  {
    title: "Role updated: Marcus Lee is now Billing Admin",
    time: "3 hours ago",
    dotClass: "bg-amber-300 shadow-[0_0_12px_rgb(252,211,77)]",
  },
  {
    title: "Weekly digest sent to 12 team owners",
    time: "Yesterday",
    dotClass: "bg-zinc-400 shadow-[0_0_10px_rgb(161,161,170)]",
  },
] as const;

const bars = [
  { h: "38%", label: "Jan" },
  { h: "52%", label: "Feb" },
  { h: "44%", label: "Mar" },
  { h: "71%", label: "Apr" },
  { h: "63%", label: "May" },
  { h: "82%", label: "Jun" },
  { h: "76%", label: "Jul" },
] as const;

const accentRing = {
  violet: "from-violet-500/25 to-transparent",
  indigo: "from-indigo-500/25 to-transparent",
  emerald: "from-emerald-500/25 to-transparent",
  amber: "from-amber-500/25 to-transparent",
} as const;

export default function DashboardPage() {
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionTitle
          eyebrow="Overview"
          title="Welcome to Dashboard"
          description="Operational snapshot for your SaaS workspace. Metrics refresh on a simulated cadence for this demo shell."
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key metrics">
          {stats.map((s) => (
            <article
              key={s.label}
              className={`group relative transform-gpu overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.03] transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:-translate-y-1 hover:scale-[1.02] hover:border-violet-400/20 hover:shadow-[0_32px_110px_-46px_rgba(88,71,246,0.38)] motion-reduce:transform-none motion-reduce:transition-none`}
            >
              <div
                className={`pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${accentRing[s.accent]} blur-2xl`}
                aria-hidden
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                {s.label}
              </p>
              <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight text-white">
                {s.value}
              </p>
              <p className="mt-2 text-xs font-medium text-zinc-500">{s.hint}</p>
            </article>
          ))}
        </section>

        <section className="mt-8" aria-label="AI Assistant shortcut">
          <div className="transform-gpu overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-white/[0.055] via-white/[0.03] to-cyan-500/[0.04] p-6 shadow-[0_28px_100px_-50px_rgba(88,71,246,0.35)] ring-1 ring-inset ring-white/[0.05] backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-violet-400/20 hover:shadow-[0_36px_120px_-48px_rgba(88,71,246,0.42)] motion-reduce:transform-none motion-reduce:transition-none sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300/95">
                Copilot
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-[22px]">
                AI Assistant
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Ask questions about your data
              </p>
            </div>
            <div className="mt-5 shrink-0 sm:mt-0">
              <Link
                href="/ai"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_20px_50px_-18px_rgba(139,92,246,0.75)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:brightness-110 hover:shadow-[0_26px_60px_-16px_rgba(139,92,246,0.9)] active:scale-[0.97]"
              >
                Open AI
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="transform-gpu rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.03] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.1] hover:shadow-[0_36px_130px_-54px_rgba(88,71,246,0.16)] motion-reduce:transform-none motion-reduce:transition-none lg:col-span-2">
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Recent Activity
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Latest signals from users, billing, and fulfillment.
            </p>
            <ul className="mt-6 space-y-5" aria-label="Activity feed">
              {activities.map((a, i) => (
                <li key={a.title} className="relative flex gap-4 pl-3">
                  <span
                    className={`absolute left-0 top-2 flex h-[7px] w-[7px] shrink-0 rounded-full ${a.dotClass}`}
                    aria-hidden
                  />
                  <div
                    className={`min-w-0 flex-1 ${
                      i < activities.length - 1
                        ? "border-b border-white/[0.06] pb-5"
                        : ""
                    }`}
                  >
                    <p className="text-sm leading-snug text-zinc-200">{a.title}</p>
                    <p className="mt-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500">
                      {a.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="transform-gpu rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.03] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.1] hover:shadow-[0_36px_130px_-54px_rgba(34,211,238,0.12)] motion-reduce:transform-none motion-reduce:transition-none lg:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-white">
                  Revenue Overview
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Net revenue trend (USD) · rolling view
                </p>
              </div>
              <span className="rounded-lg border border-white/[0.08] bg-black/25 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                Last 7 months
              </span>
            </div>

            <div className="mt-8 rounded-xl border border-white/[0.05] bg-gradient-to-b from-black/30 to-transparent p-6">
              <RevenueChart />

              <div className="mt-6 grid gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-3">
                <div className="rounded-lg bg-black/20 px-3 py-2 transition-[background-color,box-shadow] duration-200 hover:bg-white/[0.05] hover:shadow-[0_12px_40px_-36px_rgba(255,255,255,0.06)]">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    MRR
                  </p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-white">
                    $128.4k
                  </p>
                </div>
                <div className="rounded-lg bg-black/20 px-3 py-2 transition-[background-color,box-shadow] duration-200 hover:bg-white/[0.05] hover:shadow-[0_12px_40px_-36px_rgba(52,211,153,0.07)]">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    Churn (est.)
                  </p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-emerald-300">
                    0.74%
                  </p>
                </div>
                <div className="rounded-lg bg-black/20 px-3 py-2 transition-[background-color,box-shadow] duration-200 hover:bg-white/[0.05] hover:shadow-[0_12px_40px_-36px_rgba(167,139,250,0.09)]">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    Expansion
                  </p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-violet-200">
                    +9.8%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
