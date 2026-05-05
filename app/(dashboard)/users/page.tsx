import { UsersTablePanel } from "@/components/users/users-table-panel";
import { SectionTitle } from "@/components/ui/section-title";
import { DEMO_USERS } from "@/lib/demo-data";

export default function UsersPage() {
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-[1280px]">
        <SectionTitle
          eyebrow="People"
          title="Users"
          description="Directory of workspace members with role-based access."
        />
        <UsersTablePanel users={DEMO_USERS} />
      </div>
    </div>
  );
}
