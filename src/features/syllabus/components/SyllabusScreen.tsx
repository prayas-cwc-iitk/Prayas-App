import { BookOpen } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
export function SyllabusScreen() {
  return (
    <>
      <PageHeader title="Syllabus" />
      <EmptyState
        icon={BookOpen}
        title="No syllabus yet"
        description="Class topics and learning materials will appear here."
      />
    </>
  );
}
