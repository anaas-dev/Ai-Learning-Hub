import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { LessonCard } from "@/components/LessonCard";
import { LESSONS } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { getProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/lessons")({
  head: () => ({ meta: [{ title: "Lessons — AI Learning Hub" }] }),
  component: LessonsPage,
});

function LessonsPage() {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const progress = useMemo(() => (user ? getProgress(user.email) : {}), [user]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LESSONS;
    return LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="px-5 pt-10">
      <h1 className="text-2xl font-bold">All Lessons</h1>
      <p className="text-sm text-muted-foreground">Browse and search the AI curriculum.</p>

      <div className="relative mt-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lessons…"
          className="h-12 rounded-xl pl-9"
        />
      </div>

      <div className="mt-5 space-y-3">
        {filtered.map((lesson) => {
          const i = LESSONS.findIndex((l) => l.id === lesson.id);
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
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">No lessons match your search.</p>
        )}
      </div>
    </div>
  );
}