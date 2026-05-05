"use client";

import { useDeferredValue, useMemo, useState } from "react";
import type { DemoUser } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";

function statusTone(s: DemoUser["status"]) {
  if (s === "Active") return "success" as const;
  if (s === "Invited") return "warning" as const;
  return "danger" as const;
}

export function UsersTablePanel({ users }: { users: DemoUser[] }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(() => {
    if (!deferred) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(deferred) ||
        u.email.toLowerCase().includes(deferred) ||
        u.role.toLowerCase().includes(deferred) ||
        u.status.toLowerCase().includes(deferred),
    );
  }, [users, deferred]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] shadow-[0_24px_90px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.03] transition-shadow duration-300 hover:shadow-[0_28px_100px_-36px_rgba(88,71,246,0.12)]">
      <div className="flex flex-col gap-4 border-b border-white/[0.06] px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-white">All members</h2>
          <p className="mt-1 text-xs text-zinc-500">{users.length} people</p>
        </div>
        <div className="flex flex-1 flex-wrap items-center gap-3 sm:flex-initial sm:justify-end">
          <label className="relative min-w-[200px] flex-1 sm:flex-initial md:min-w-[280px]" htmlFor="users-filter">
            <span className="sr-only">Filter users</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" aria-hidden>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </span>
            <input
              id="users-filter"
              type="search"
              placeholder="Search name, email, or role..."
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-black/35 py-2 pl-10 pr-3 text-sm text-white outline-none ring-violet-500/20 transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-zinc-600 focus:border-violet-500/35 focus:ring-2"
            />
          </label>
          <span className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-violet-200 shadow-[0_0_28px_-8px_rgba(139,92,246,0.45)] transition-shadow duration-300 hover:shadow-[0_0_36px_-6px_rgba(139,92,246,0.55)]">
            Demo data
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-6 sm:p-8">
            <EmptyState
              title="Nothing matched your filter"
              description="Try clearing the search or widening your keywords to surface members."
              hint="Empty state demo when no rows qualify"
            />
          </div>
        ) : (
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-black/20">
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Name
                </th>
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Email
                </th>
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Role
                </th>
                <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:px-6">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr
                  key={u.email}
                  className={`group border-b border-white/[0.05] transition-[background-color,box-shadow] duration-200 ease-out hover:bg-white/[0.04] hover:shadow-[inset_3px_0_0_0_theme(colors.violet.500)] motion-reduce:transition-none ${i === filtered.length - 1 ? "border-0" : ""}`}
                >
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-zinc-100 sm:px-6">
                    {u.name}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-zinc-400 transition-colors duration-200 group-hover:text-zinc-300 sm:px-6">
                    {u.email}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-zinc-300 sm:px-6">{u.role}</td>
                  <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                    <Badge tone={statusTone(u.status)}>{u.status}</Badge>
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
