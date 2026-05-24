// Reusable lesson card used on Home, Lessons list, and Progress.
import { Link } from "@tanstack/react-router";
import { Lock, CheckCircle2, ChevronRight } from "lucide-react";
import type { Lesson } from "@/lib/lessons";

interface Props {
  lesson: Lesson;
  index: number;
  locked: boolean;
  completed: boolean;
  bestScore: number;
}

export function LessonCard({ lesson, index, locked, completed, bestScore }: Props) {
  const inner = (
    <div
      className={`group relative flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all ${
        locked ? "opacity-60" : "hover:-translate-y-0.5 hover:border-primary/40"
      }`}
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl"
        style={{ background: "var(--gradient-primary)" }}
      >
        <span>{lesson.icon}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground">Module {index + 1}</span>
          {completed && <CheckCircle2 className="h-4 w-4 text-success" />}
          {locked && <Lock className="h-3.5 w-3.5 text-muted-foreground" />}
        </div>
        <h3 className="truncate text-sm font-semibold text-foreground">{lesson.title}</h3>
        <p className="truncate text-xs text-muted-foreground">{lesson.subtitle}</p>
        {bestScore > 0 && (
          <p className="mt-1 text-xs font-medium text-primary">Best score: {bestScore}%</p>
        )}
      </div>
      {!locked && <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
    </div>
  );

  if (locked) return <div aria-disabled>{inner}</div>;
  return (
    <Link to="/lessons/$id" params={{ id: lesson.id }} className="block">
      {inner}
    </Link>
  );
}