import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LESSONS } from "@/lib/lessons";
import { useAuth } from "@/lib/auth";
import { getProgress } from "@/lib/storage";

export const Route = createFileRoute("/_authenticated/certificate")({
  head: () => ({ meta: [{ title: "Certificate — AI Learning Hub" }] }),
  component: CertificatePage,
});

function CertificatePage() {
  const { user } = useAuth();
  const progress = useMemo(() => (user ? getProgress(user.email) : {}), [user]);
  const completed = LESSONS.filter((l) => progress[l.id]?.completed);
  const allDone = completed.length === LESSONS.length;
  const avg = completed.length
    ? Math.round(completed.reduce((s, l) => s + (progress[l.id]?.bestScore ?? 0), 0) / completed.length)
    : 0;

  if (!allDone) {
    return (
      <div className="px-5 pt-10 text-center">
        <Award className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-bold">Almost there!</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Complete all 5 modules with at least 70% to unlock your certificate.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {completed.length} of {LESSONS.length} done
        </p>
        <Link to="/lessons" className="mt-6 inline-block">
          <Button className="h-12 rounded-xl">Continue learning</Button>
        </Link>
      </div>
    );
  }

  const today = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="px-5 pt-10">
      <h1 className="text-center text-xl font-bold">🎓 Your Certificate</h1>

      <div
        className="relative mt-5 overflow-hidden rounded-3xl border-4 border-double border-primary/30 bg-card p-6 text-center"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20" style={{ background: "var(--gradient-primary)" }} />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full opacity-20" style={{ background: "var(--gradient-primary)" }} />

        <Sparkles className="mx-auto h-8 w-8 text-primary" />
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Certificate of Completion
        </p>
        <p className="mt-6 text-xs text-muted-foreground">This is to certify that</p>
        <p className="mt-2 text-2xl font-bold text-foreground">{user?.name}</p>
        <p className="mt-3 text-xs text-muted-foreground">has successfully completed</p>
        <p className="mt-1 text-base font-semibold text-primary">AI Learning Hub Curriculum</p>
        <p className="mt-1 text-xs text-muted-foreground">covering all 5 core AI modules</p>

        <div className="mt-6 flex items-center justify-around text-xs">
          <div>
            <p className="font-bold text-foreground">{avg}%</p>
            <p className="text-muted-foreground">Avg. score</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <p className="font-bold text-foreground">{today}</p>
            <p className="text-muted-foreground">Issued</p>
          </div>
        </div>

        <Award className="mx-auto mt-6 h-10 w-10 text-primary" />
      </div>

      <Button onClick={() => window.print()} className="mt-6 h-12 w-full rounded-xl">
        Print / Save certificate
      </Button>
      <Link to="/home" className="mt-3 block text-center text-sm text-muted-foreground">
        Back to home
      </Link>
    </div>
  );
}