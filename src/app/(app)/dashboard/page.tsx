import { DashboardScreen } from "@/features/dashboard/components/DashboardScreen";
import { writers } from "@/features/_example-notes/service";
import { ExampleNotes } from "@/features/_example-notes/components/ExampleNotes";
import { getCurrentSession } from "@/lib/auth/session";
export default async function Page() {
  const session = await getCurrentSession();
  return (
    <>
      <DashboardScreen />
      {session && (
        <ExampleNotes
          key={session.role}
          canWrite={writers.some((role) => role === session.role)}
        />
      )}
    </>
  );
}
