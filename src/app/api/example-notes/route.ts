import { getCurrentSession, roles } from "@/lib/auth/session";
import { requireRole } from "@/lib/auth/rbac";
import { ok, fail, handleError } from "@/lib/api-response";
import { noteInput } from "@/features/_example-notes/schemas";
import {
  createNote,
  listNotes,
  writers,
} from "@/features/_example-notes/service";
export async function GET() {
  try {
    const session = await getCurrentSession();
    requireRole(session, roles);
    return ok({ data: await listNotes(session) });
  } catch (error) {
    return handleError(error);
  }
}
export async function POST(request: Request) {
  try {
    const session = await getCurrentSession();
    requireRole(session, writers);
    const parsed = noteInput.safeParse(await request.json().catch(() => null));
    if (!parsed.success)
      return fail(
        "INVALID_NOTE",
        "Provide a title (1–100 characters) and content (1–1000 characters).",
        400,
      );
    return ok({ data: await createNote(session, parsed.data) }, 201);
  } catch (error) {
    return handleError(error);
  }
}
