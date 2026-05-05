"use client";

import { useDeferredValue, useMemo, useState } from "react";
import type { DemoOrder } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";

function orderTone(s: DemoOrder["status"]) {
  if (s === "Shipped" || s === "Paid") return "success" as const;
  if (s === "Processing") return "warning" as const;
  if (s === "Refund" || s === "Canceled") return "danger" as const;
  return "neutral" as const;
}

export function OrdersTablePanel({ orders }: { orders: DemoOrder[] }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(() => {
    if (!deferred) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(deferred) ||
        o.customer.toLowerCase().includes(deferred) ||
        o.amount.toLowerCase().includes(deferred) ||
        o.status.toLowerCase().includes(deferred),
    );
  }, [orders, deferred]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] shadow-[0_24px_90px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.03] transition-shadow duration-300 hover:shadow-[0_28px_100px_-36px_rgba(34,211,238,0.08)]">
      <div className="flex flex-col gap-4 border-b border-white/[0.06] px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-white">Transactions</h2>
          <p className="mt-1 text-xs text-zinc-500">{orders.length} recent rows</p>
        </div>
        <div className="flex flex-1 flex-wrap items-center gap-3 sm:flex-initial sm:justify-end">
          <label className="relative min-w-[200px] flex-1 sm:flex-initial md:min-w-[260px]" htmlFor="orders-filter">
            <span className="sr-only">Filter orders</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" aria-hidden>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </span>
            <input
              id="orders-filter"
              type="search"
              placeholder="Search ID, customer, or status..."
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-black/35 py-2 pl-10 pr-3 text-sm text-white outline-none ring-cyan-500/15 transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-zinc-600 focus:border-cyan-500/30 focus:ring-2"
            />
          </label>
          <button
            type="button"
            className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 shadow-[0_0_0_0_transparent] transition-all duration-200 ease-out hover:border-violet-400/25 hover:bg-white/[0.08] hover:shadow-[0_0_26px_-6px_rgba(139,92,246,0.45)] active:scale-[0.97]"
          >
            Export (UI)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-6 sm:p-8">
            <EmptyState
              title="No orders matched"
              description="Adjust your search criteria or clear the query to reload the illustrative dataset."
              hint="Displayed when filtered results resolve to zero"
            />
          </div>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-black/20">
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Order ID
                </th>
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Customer
                </th>
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Amount
                </th>
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => (
                <tr
                  key={o.id}
                  className={`group border-b border-white/[0.05] transition-[background-color,box-shadow] duration-200 ease-out hover:bg-white/[0.04] hover:shadow-[inset_3px_0_0_0_theme(colors.cyan.400)] motion-reduce:transition-none ${i === filtered.length - 1 ? "border-0" : ""}`}
                >
                  <td className="whitespace-nowrap px-5 py-4 font-medium tabular-nums text-violet-200 sm:px-6">
                    {o.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-zinc-200 transition-colors duration-200 group-hover:text-white sm:px-6">
                    {o.customer}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium tabular-nums text-zinc-100 sm:px-6">
                    {o.amount}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                    <Badge tone={orderTone(o.status)}>{o.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
