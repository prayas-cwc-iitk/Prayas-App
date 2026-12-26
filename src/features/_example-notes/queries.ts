import { getDb } from "@/lib/db";
export function recentNotes() {
  return getDb().exampleNote.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
}
