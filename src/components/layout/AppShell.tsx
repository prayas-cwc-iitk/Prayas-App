import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { DevRoleSwitcher } from "./DevRoleSwitcher";
import { getCurrentSession, roles } from "@/lib/auth/session";
export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await getCurrentSession();
  return (
    <div className="min-h-[100dvh] bg-muted/50 md:pl-60">
      <Sidebar />
      <main className="mx-auto max-w-5xl px-4 pt-[max(24px,env(safe-area-inset-top))] pb-[calc(7rem+env(safe-area-inset-bottom))] md:p-10">
        {session && process.env.NODE_ENV !== "production" && (
          <DevRoleSwitcher role={session.role} roles={roles} />
        )}
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
