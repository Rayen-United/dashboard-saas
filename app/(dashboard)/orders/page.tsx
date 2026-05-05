import { OrdersTablePanel } from "@/components/orders/orders-table-panel";
import { SectionTitle } from "@/components/ui/section-title";
import { DEMO_ORDERS } from "@/lib/demo-data";

export default function OrdersPage() {
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionTitle
          eyebrow="Commerce"
          title="Orders"
          description="Fulfillment posture and lifecycle at a glance. Values are illustrative."
        />
        <OrdersTablePanel orders={DEMO_ORDERS} />
      </div>
    </div>
  );
}
