import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { ArrowLeft, CheckCircle2, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getLesson, getLessonIndex, LESSONS } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { getProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/lessons_/$id")({
  head: ({ params }) => {
    const lesson = getLesson(params.id);
    return {
      meta: [
        { title: lesson ? `${lesson.title} — AI Learning Hub` : "Lesson — AI Learning Hub" },
        { name: "description", content: lesson?.summary ?? "AI lesson" },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const lesson = getLesson(id);
  const idx = getLessonIndex(id);
  const progress = useMemo(() => (user ? getProgress(user.email) : {}), [user]);

  if (!lesson) {
    return (
      <div className="px-5 pt-10">
        <h1 className="text-xl font-bold">Lesson not found</h1>
        <Link to="/lessons" className="mt-4 inline-block text-primary">Back to lessons</Link>
      </div>
    );
  }

  // Lock check — must have completed the previous lesson.
  const prev = idx === 0 ? null : LESSONS[idx - 1];
  const locked = prev ? !progress[prev.id]?.completed : false;
  const p = progress[lesson.id];
  const lessonProgress = p?.completed ? 100 : p?.bestScore ?? 0;

  if (locked) {
    return (
      <div className="px-5 pt-10">
        <button onClick={() => navigate({ to: "/lessons" })} className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
          <h1 className="text-lg font-semibold">Locked</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Complete <span className="font-medium text-foreground">{prev?.title}</span> with at least 70% to unlock this module.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 pt-10">
      <button onClick={() => navigate({ to: "/lessons" })} className="inline-flex items-center gap-1 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="mt-4 flex items-start gap-3">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl"
          style={{ background: "var(--gradient-primary)" }}
        >
          {lesson.icon}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Module {idx + 1}</p>
          <h1 className="text-xl font-bold leading-tight">{lesson.title}</h1>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Lesson progress</span>
          <span className="font-semibold text-primary">{lessonProgress}%</span>
        </div>
        <Progress value={lessonProgress} className="mt-2 h-2" />
      </div>

      {/* Video lecture */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-border bg-card" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="aspect-video w-full">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${lesson.youtubeId}`}
            title={lesson.title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground">
          <PlayCircle className="h-4 w-4" /> Lecture video
        </div>
      </section>

      {/* Summary */}
      <section className="mt-6 rounded-2xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
        <h2 className="text-sm font-semibold">Overview</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lesson.summary}</p>
      </section>

      {/* Notes */}
      <section className="mt-4 rounded-2xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
        <h2 className="text-sm font-semibold">Key notes</h2>
        <ul className="mt-3 space-y-2">
          {lesson.notes.map((n, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-foreground">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </section>

      <Link to="/quiz/$id" params={{ id: lesson.id }} className="mt-6 block">
        <Button className="h-12 w-full rounded-xl text-base">Start Quiz</Button>
      </Link>
    </div>
  );
}