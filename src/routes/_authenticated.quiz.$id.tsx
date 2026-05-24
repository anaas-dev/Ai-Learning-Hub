import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getLesson, getLessonIndex, LESSONS, PASS_THRESHOLD } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { setLessonProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/quiz/$id")({
  head: ({ params }) => {
    const l = getLesson(params.id);
    return { meta: [{ title: l ? `Quiz — ${l.title}` : "Quiz" }] };
  },
  component: QuizPage,
});

function QuizPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const lesson = getLesson(id);
  const [answers, setAnswers] = useState<(number | null)[]>(
    lesson ? Array(lesson.quiz.length).fill(null) : [],
  );
  const [current, setCurrent] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (!lesson) {
    return (
      <div className="px-5 pt-10">
        <h1 className="text-xl font-bold">Quiz not found</h1>
        <Link to="/lessons" className="mt-4 inline-block text-primary">Back to lessons</Link>
      </div>
    );
  }

  const total = lesson.quiz.length;
  const correct = answers.reduce<number>(
    (acc, a, i) => acc + (a !== null && a === lesson.quiz[i].answer ? 1 : 0),
    0,
  );
  const score = Math.round((correct / total) * 100);
  const passed = score >= PASS_THRESHOLD;
  const idx = getLessonIndex(id);
  const next = LESSONS[idx + 1];

  function pick(option: number) {
    if (submitted) return;
    const updated = [...answers];
    updated[current] = option;
    setAnswers(updated);
  }

  function submit() {
    if (!user) return;
    setLessonProgress(user.email, lesson!.id, score);
    setSubmitted(true);
  }

  function retry() {
    setAnswers(Array(total).fill(null));
    setCurrent(0);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="px-5 pt-10">
        <div
          className="rounded-2xl border border-border bg-card p-6 text-center"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full text-white"
            style={{ background: passed ? "var(--gradient-primary)" : "linear-gradient(135deg, #fb7185, #f43f5e)" }}
          >
            {passed ? <Trophy className="h-10 w-10" /> : <XCircle className="h-10 w-10" />}
          </div>
          <h1 className="mt-4 text-2xl font-bold">{passed ? "Great job!" : "So close!"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            You scored {correct} of {total}
          </p>
          <p className="mt-4 text-5xl font-bold text-primary">{score}%</p>
          <p className="mt-1 text-xs text-muted-foreground">Passing score: {PASS_THRESHOLD}%</p>

          <div className="mt-6 space-y-2">
            {passed ? (
              <>
                {next ? (
                  <Link to="/lessons/$id" params={{ id: next.id }}>
                    <Button className="h-12 w-full rounded-xl">Next: {next.title}</Button>
                  </Link>
                ) : (
                  <Link to="/certificate">
                    <Button className="h-12 w-full rounded-xl">View certificate</Button>
                  </Link>
                )}
                <Link to="/home">
                  <Button variant="outline" className="h-12 w-full rounded-xl">Back to home</Button>
                </Link>
              </>
            ) : (
              <>
                <Button onClick={retry} className="h-12 w-full rounded-xl">
                  <RotateCcw className="mr-2 h-4 w-4" /> Try again
                </Button>
                <Link to="/lessons/$id" params={{ id: lesson.id }}>
                  <Button variant="outline" className="h-12 w-full rounded-xl">Review lesson</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const q = lesson.quiz[current];
  const allAnswered = answers.every((a) => a !== null);
  const progressPct = Math.round(((current + 1) / total) * 100);

  return (
    <div className="px-5 pt-10">
      <button onClick={() => navigate({ to: "/lessons/$id", params: { id: lesson.id } })} className="inline-flex items-center gap-1 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="mt-4 flex items-center justify-between">
        <h1 className="text-lg font-bold">Quiz</h1>
        <span className="text-xs font-semibold text-muted-foreground">
          {current + 1} / {total}
        </span>
      </div>
      <Progress value={progressPct} className="mt-2 h-2" />

      <div
        className="mt-6 rounded-2xl border border-border bg-card p-5"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <p className="text-base font-semibold">{q.q}</p>
        <div className="mt-4 space-y-2">
          {q.options.map((opt, i) => {
            const selected = answers[current] === i;
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-all ${
                  selected
                    ? "border-primary bg-primary/5 font-semibold text-primary"
                    : "border-border bg-background hover:border-primary/40"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selected ? "border-primary bg-primary text-white" : "border-border"
                  }`}
                >
                  {selected && <CheckCircle2 className="h-4 w-4" />}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button
          variant="outline"
          className="h-12 flex-1 rounded-xl"
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
        >
          Previous
        </Button>
        {current < total - 1 ? (
          <Button
            className="h-12 flex-1 rounded-xl"
            onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))}
            disabled={answers[current] === null}
          >
            Next
          </Button>
        ) : (
          <Button className="h-12 flex-1 rounded-xl" onClick={submit} disabled={!allAnswered}>
            Submit
          </Button>
        )}
      </div>
    </div>
  );
}