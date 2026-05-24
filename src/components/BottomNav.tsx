// Mobile-style fixed bottom navigation with 4 tabs.
import { Link, useLocation } from "@tanstack/react-router";
import { Home, BookOpen, BarChart3, User } from "lucide-react";

const TABS = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/lessons", label: "Lessons", icon: BookOpen },
  { to: "/progress", label: "Progress", icon: BarChart3 },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav
      className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-border bg-card/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur"
      style={{ boxShadow: "var(--shadow-card)" }}
      aria-label="Primary"
    >
      <ul className="flex items-center justify-around">
        {TABS.map(({ to, label, icon: Icon }) => {
          const active =
            pathname === to ||
            (to !== "/home" && pathname.startsWith(to)) ||
            (to === "/lessons" && pathname.startsWith("/lesson"));
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "scale-110" : ""} transition-transform`} />
                <span className="font-medium">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}