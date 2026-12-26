import { getDb } from "@/lib/db";
import { roles, type AppSession } from "@/lib/auth/session";
import { requireRole } from "@/lib/auth/rbac";
import { recentNotes } from "./queries";
import type { NoteInput } from "./schemas";
export function listNotes(session: AppSession | null) {
  requireRole(session, roles);
  return recentNotes();
}
export const writers = ["SECRETARY", "MANAGER"] as const;
export function createNote(session: AppSession | null, input: NoteInput) {
  requireRole(session, writers);
  return getDb().exampleNote.create({
    data: { ...input, createdByRole: session.role },
  });
}
