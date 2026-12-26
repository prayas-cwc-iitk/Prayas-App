import { GraduationCap } from "lucide-react";
import { Navigation } from "./Navigation";
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-60 border-r bg-background p-4 md:block">
      <div className="mb-9 flex items-center gap-3 px-3 pt-5">
        <span className="rounded-xl bg-primary p-2 text-primary-foreground">
          <GraduationCap />
        </span>
        <div>
          <p className="text-xl font-semibold tracking-tight">Prayas</p>
          <p className="text-xs text-muted-foreground">IIT Kanpur</p>
        </div>
      </div>
      <nav aria-label="Main" className="grid gap-1">
        <Navigation />
      </nav>
    </aside>
  );
}
