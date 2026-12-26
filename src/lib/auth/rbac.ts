import type { AppSession, Role } from "./session";
export class AccessError extends Error {
  constructor(public readonly status: 401 | 403) {
    super(
      status === 401
        ? "Sign in required."
        : "Your role cannot perform this action.",
    );
  }
}
export function requireRole(
  session: AppSession | null,
  allowedRoles: readonly Role[],
): asserts session is AppSession {
  if (!session) throw new AccessError(401);
  if (!allowedRoles.includes(session.role)) throw new AccessError(403);
}
