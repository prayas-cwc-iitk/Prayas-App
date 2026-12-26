"use client";
import { useRouter } from "next/navigation";
import type { Role } from "@/lib/auth/session";
import { cn } from "@/lib/utils";
export function DevRoleSwitcher({
  role,
  roles,
}: {
  role: Role;
  roles: readonly Role[];
}) {
  const router = useRouter();
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div
      role="group"
      aria-label="Development role"
      className="mb-6 flex w-fit max-w-full rounded-full border bg-background p-1 md:ml-auto"
    >
      {roles.map((value) => (
        <button
          type="button"
          key={value}
          aria-pressed={value === role}
          className={cn(
            "rounded-full px-2 text-xs font-medium capitalize sm:px-4",
            value === role
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted",
          )}
          onClick={() => {
            document.cookie =
              "prayas_dev_role=" + value + "; Path=/; SameSite=Lax";
            router.refresh();
          }}
        >
          {value.toLowerCase()}
        </button>
      ))}
    </div>
  );
}
