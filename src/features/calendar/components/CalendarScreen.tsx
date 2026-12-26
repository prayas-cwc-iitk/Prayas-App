import { CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
export function CalendarScreen() {
  return (
    <>
      <PageHeader title="Calendar" />
      <EmptyState
        icon={CalendarDays}
        title="No classes scheduled"
        description="Upcoming classes and activities will appear here."
      />
    </>
  );
}
