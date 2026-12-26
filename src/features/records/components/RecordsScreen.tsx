import { Files } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
export function RecordsScreen() {
  return (
    <>
      <PageHeader title="Records" />
      <EmptyState
        icon={Files}
        title="No records yet"
        description="Saved class records will appear here."
      />
    </>
  );
}
