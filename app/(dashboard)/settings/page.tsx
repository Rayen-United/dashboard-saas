import { SectionTitle } from "@/components/ui/section-title";
import { Toggle } from "@/components/ui/toggle";

export default function SettingsPage() {
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-[720px]">
        <SectionTitle
          eyebrow="Workspace"
          title="Settings"
          description="Visual controls only — persistence and validation are intentionally omitted in this scaffold."
        />

        <div className="space-y-10">
          <section aria-labelledby="settings-profile">
            <h2 id="settings-profile" className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Profile
            </h2>
            <div className="mt-4 transform-gpu rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.03] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.1] hover:shadow-[0_32px_110px_-52px_rgba(88,71,246,0.2)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-zinc-400">Full name</span>
                  <input
                    type="text"
                    defaultValue="Taylor Roberts"
                    className="mt-2 w-full rounded-xl border border-white/[0.08] bg-black/30 px-3.5 py-2.5 text-sm text-white outline-none ring-violet-500/30 transition-[border-color,box-shadow,background-color] duration-200 ease-out placeholder:text-zinc-600 focus:border-violet-500/40 focus:ring-2"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-zinc-400">Company</span>
                  <input
                    type="text"
                    defaultValue="Northwind SaaS LLC"
                    className="mt-2 w-full rounded-xl border border-white/[0.08] bg-black/30 px-3.5 py-2.5 text-sm text-white outline-none ring-violet-500/30 transition-[border-color,box-shadow,background-color] duration-200 ease-out placeholder:text-zinc-600 focus:border-violet-500/40 focus:ring-2"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-medium text-zinc-400">Work email</span>
                  <input
                    type="email"
                    defaultValue="taylor@northwind.dev"
                    className="mt-2 w-full rounded-xl border border-white/[0.08] bg-black/30 px-3.5 py-2.5 text-sm text-white outline-none ring-violet-500/30 transition-[border-color,box-shadow,background-color] duration-200 ease-out placeholder:text-zinc-600 focus:border-violet-500/40 focus:ring-2"
                  />
                </label>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-[transform,box-shadow,opacity,filter] duration-200 ease-out hover:brightness-105 hover:shadow-[0_0_36px_-6px_rgba(139,92,246,0.65)] active:scale-[0.97]"
                >
                  Save changes (UI)
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-white/[0.12] px-4 py-2 text-sm font-medium text-zinc-300 transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:border-violet-400/25 hover:bg-white/[0.05] hover:shadow-[0_0_28px_-8px_rgba(139,92,246,0.28)] active:scale-[0.98]"
                >
                  Discard
                </button>
              </div>
            </div>
          </section>

          <section aria-labelledby="settings-notifications">
            <h2 id="settings-notifications" className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Notifications
            </h2>
            <div className="mt-4 flex transform-gpu flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.03] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.1] hover:shadow-[0_32px_110px_-54px_rgba(34,211,238,0.1)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
              <Toggle
                id="notif-product"
                label="Product updates"
                description="Announcements when new governance features ship."
                defaultChecked
              />
              <Toggle
                id="notif-billing"
                label="Billing alerts"
                description="Failed charges, payout delays, or usage spikes."
                defaultChecked
              />
              <Toggle
                id="notif-mentions"
                label="Comments & mentions"
                description="@mentions inside internal notes."
              />
              <Toggle id="notif-weekly" label="Weekly recap" />
            </div>
          </section>

          <section aria-labelledby="settings-security">
            <h2 id="settings-security" className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Security
            </h2>
            <div className="mt-4 transform-gpu rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.03] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.1] hover:shadow-[0_32px_110px_-52px_rgba(244,114,182,0.07)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
              <div className="grid gap-5">
                <label className="block">
                  <span className="text-xs font-medium text-zinc-400">Current password</span>
                  <input
                    type="password"
                    defaultValue=""
                    placeholder="••••••••"
                    autoComplete="off"
                    readOnly
                    className="mt-2 w-full cursor-not-allowed rounded-xl border border-dashed border-white/[0.1] bg-black/20 px-3.5 py-2.5 text-sm text-zinc-400 outline-none"
                  />
                </label>
                <Toggle
                  id="security-mfa"
                  label="Authenticator app (TOTP)"
                  description="Adds a second factor for workspace owners and billing roles."
                  defaultChecked
                />
              </div>
              <button
                type="button"
                className="mt-6 rounded-xl border border-white/[0.12] px-4 py-2 text-sm font-medium text-zinc-200 shadow-[0_0_0_0_transparent] transition-[transform,border-color,box-shadow,background-color] duration-200 ease-out hover:border-rose-400/25 hover:bg-white/[0.04] hover:shadow-[0_0_32px_-8px_rgba(244,114,182,0.35)] active:scale-[0.98]"
              >
                Rotate API keys (UI)
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
