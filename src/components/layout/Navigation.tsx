"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, BookOpen, LayoutDashboard, Files } from "lucide-react";
import { cn } from "@/lib/utils";
const items = [
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Syllabus", href: "/syllabus", icon: BookOpen },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Records", href: "/records", icon: Files },
];
export function Navigation() {
  const path = usePathname();
  return items.map(({ label, href, icon: Icon }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={cn(
        "flex min-h-12 min-w-11 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition-colors md:flex-row md:justify-start md:gap-3 md:px-4 md:text-sm",
        path === href
          ? "bg-accent text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon size={19} aria-hidden />
      {label}
    </Link>
  ));
}
