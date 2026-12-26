import { AccessError } from "./auth/rbac";
export function ok<T>(body: { data: T }, status = 200) {
  return Response.json(body, { status });
}
export function fail(code: string, message: string, status: number) {
  return Response.json({ error: { code, message } }, { status });
}
export function handleError(error: unknown) {
  if (error instanceof AccessError)
    return fail(
      error.status === 401 ? "UNAUTHENTICATED" : "FORBIDDEN",
      error.message,
      error.status,
    );
  return fail(
    "INTERNAL_ERROR",
    "Could not complete the request. Check the database configuration.",
    500,
  );
}
