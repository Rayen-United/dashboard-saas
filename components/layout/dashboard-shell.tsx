import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#08090c] bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(120,119,198,0.14),transparent),radial-gradient(ellipse_80%_50%_at_100%_0%,rgba(34,211,238,0.04),transparent)] font-sans text-zinc-100">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
