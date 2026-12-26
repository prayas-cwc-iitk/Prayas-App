import { getCurrentSession, roles } from "@/lib/auth/session";
import { requireRole } from "@/lib/auth/rbac";
import { ok, handleError } from "@/lib/api-response";
export async function GET() {
  try {
    const session = await getCurrentSession();
    requireRole(session, roles);
    return ok({ data: [] });
  } catch (error) {
    return handleError(error);
  }
}
