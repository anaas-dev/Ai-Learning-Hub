import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { LESSONS } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { getProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/progress")({
  head: () => ({ meta: [{ title: "Progress — AI Learning Hub" }] }),
  component: ProgressPage,
});

function ProgressPage() {
  const { user } = useAuth();
  const progress = useMemo(() => (user ? getProgress(user.email) : {}), [user]);
  const completed = LESSONS.filter((l) => progress[l.id]?.completed).length;
  const percent = Math.round((completed / LESSONS.length) * 100);

  return (
    <div className="px-5 pt-10">
      <h1 className="text-2xl font-bold">Your Progress</h1>
      <p className="text-sm text-muted-foreground">Track your journey through the AI curriculum.</p>

      <div className="mt-6 rounded-2xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Overall completion</span>
          <span className="text-sm font-bold text-primary">{percent}%</span>
        </div>
        <Progress value={percent} className="mt-3 h-3" />
        <p className="mt-3 text-xs text-muted-foreground">
          {completed} of {LESSONS.length} modules completed
        </p>
        {percent === 100 && (
          <Link to="/certificate" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
            <Award className="h-4 w-4" /> Get your certificate
          </Link>
        )}
      </div>

      <h2 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Per module</h2>
      <div className="space-y-3">
        {LESSONS.map((l, i) => {
          const p = progress[l.id];
          const score = p?.bestScore ?? 0;
          return (
            <div key={l.id} className="rounded-2xl border border-border bg-card p-4" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Module {i + 1}</p>
                  <p className="truncate text-sm font-semibold">{l.title}</p>
                </div>
                <span className={`text-sm font-bold ${p?.completed ? "text-success" : "text-muted-foreground"}`}>
                  {score}%
                </span>
              </div>
              <Progress value={score} className="mt-2 h-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                {p?.attempts ? `${p.attempts} attempt${p.attempts > 1 ? "s" : ""}` : "Not attempted yet"}
                {p?.completed && " · Completed"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}