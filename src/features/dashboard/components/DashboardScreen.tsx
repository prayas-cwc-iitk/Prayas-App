import { LayoutDashboard } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
export function DashboardScreen() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <EmptyState
        icon={LayoutDashboard}
        title="No updates yet"
        description="Your class activity and recent updates will appear here."
      />
    </>
  );
}
