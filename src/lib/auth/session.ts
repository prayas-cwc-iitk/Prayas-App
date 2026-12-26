import { cookies } from "next/headers";
export const roles = ["VOLUNTEER", "SECRETARY", "MANAGER"] as const;
export type Role = (typeof roles)[number];
export type AppSession = {
  userId: string;
  name: string;
  role: Role;
  assignedClassIds: string[];
};
export async function getCurrentSession(): Promise<AppSession | null> {
  // TODO: Replace the local role cookie with verified authentication.
  if (process.env.NODE_ENV === "production") return null;
  const value = (await cookies()).get("prayas_dev_role")?.value;
  return {
    userId: "demo",
    name: "Demo user",
    role: roles.find((role) => role === value) ?? "VOLUNTEER",
    assignedClassIds: [],
  };
}
