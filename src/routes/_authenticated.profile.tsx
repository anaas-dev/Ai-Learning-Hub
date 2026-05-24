import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { LogOut, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LESSONS } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { getProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "Profile — AI Learning Hub" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const progress = useMemo(() => (user ? getProgress(user.email) : {}), [user]);
  const completedLessons = LESSONS.filter((l) => progress[l.id]?.completed);
  const percent = Math.round((completedLessons.length / LESSONS.length) * 100);

  function handleLogout() {
    logout();
    navigate({ to: "/login", replace: true });
  }

  return (
    <div className="px-5 pt-10">
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold text-white"
          style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
        >
          {user?.name.charAt(0).toUpperCase()}
        </div>
        <h1 className="mt-4 text-xl font-bold">{user?.name}</h1>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Mail className="h-3.5 w-3.5" /> {user?.email}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border bg-card p-4 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
          <p className="text-2xl font-bold text-primary">{completedLessons.length}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
          <p className="text-2xl font-bold text-primary">{percent}%</p>
          <p className="text-xs text-muted-foreground">Overall</p>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
        <h2 className="text-sm font-semibold">Quiz scores</h2>
        <ul className="mt-3 space-y-2">
          {LESSONS.map((l) => {
            const p = progress[l.id];
            return (
              <li key={l.id} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 truncate">
                  {p?.completed && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />}
                  <span className="truncate">{l.title}</span>
                </span>
                <span className={`font-semibold ${p?.completed ? "text-success" : "text-muted-foreground"}`}>
                  {p?.bestScore ?? 0}%
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <Button
        onClick={handleLogout}
        variant="outline"
        className="mt-6 h-12 w-full rounded-xl border-destructive/30 text-destructive hover:bg-destructive/5 hover:text-destructive"
      >
        <LogOut className="mr-2 h-4 w-4" /> Log out
      </Button>
    </div>
  );
}