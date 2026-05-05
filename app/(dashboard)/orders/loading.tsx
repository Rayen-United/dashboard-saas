import { SectionTitle } from "@/components/ui/section-title";
import { TableSkeleton } from "@/components/ui/table-skeleton";

export default function OrdersLoading() {
  const columns = ["Order ID", "Customer", "Amount", "Status"] as const;
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionTitle
          eyebrow="Commerce"
          title="Orders"
          description="Fulfillment posture and lifecycle at a glance. Values are illustrative."
        />
        <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 sm:p-6">
          <TableSkeleton columns={columns} rows={5} />
        </div>
      </div>
    </div>
  );
}
