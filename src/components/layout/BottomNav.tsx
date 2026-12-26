import { Navigation } from "./Navigation";
export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-t bg-background px-1 pt-2 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
    >
      <Navigation />
    </nav>
  );
}
