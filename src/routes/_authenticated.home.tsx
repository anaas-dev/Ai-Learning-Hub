import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Trophy } from "lucide-react";
import { LessonCard } from "@/components/LessonCard";
import { Progress } from "@/components/ui/progress";
import { LESSONS } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { getProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/home")({
  head: () => ({ meta: [{ title: "Home — AI Learning Hub" }] }),
  component: HomePage,
});

function HomePage() {
  const { user } = useAuth();
  const progress = useMemo(() => (user ? getProgress(user.email) : {}), [user]);
  const completedCount = LESSONS.filter((l) => progress[l.id]?.completed).length;
  const percent = Math.round((completedCount / LESSONS.length) * 100);
  const allDone = completedCount === LESSONS.length;

  return (
    <div className="px-5 pt-10">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Welcome back</p>
          <h1 className="text-2xl font-bold">Hi, {user?.name.split(" ")[0]} 👋</h1>
        </div>
      </header>

      <section
        className="mt-6 rounded-2xl p-5 text-white"
        style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm/5 opacity-90">Your progress</p>
            <p className="mt-1 text-3xl font-bold">{percent}%</p>
            <p className="mt-1 text-xs opacity-90">
              {completedCount} of {LESSONS.length} modules completed
            </p>
          </div>
          <Trophy className="h-10 w-10 opacity-80" />
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/30">
          <div className="h-full rounded-full bg-white transition-all" style={{ width: `${percent}%` }} />
        </div>
        {allDone && (
          <Link to="/certificate" className="mt-4 inline-block rounded-lg bg-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/30">
            View certificate →
          </Link>
        )}
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">AI Modules</h2>
          <Link to="/lessons" className="text-xs font-medium text-primary">See all</Link>
        </div>
        <div className="space-y-3">
          {LESSONS.map((lesson, i) => {
            const prev = i === 0 ? null : LESSONS[i - 1];
            const locked = prev ? !progress[prev.id]?.completed : false;
            const p = progress[lesson.id];
            return (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                index={i}
                locked={locked}
                completed={!!p?.completed}
                bestScore={p?.bestScore ?? 0}
              />
            );
          })}
        </div>
        {/* Inline progress bar component reference to silence unused import in tree-shake */}
        <div className="hidden"><Progress value={0} /></div>
      </section>
    </div>
  );
}