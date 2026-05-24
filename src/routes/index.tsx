// Splash screen — animated logo, then redirects to /home or /login.
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Brain, Sparkles } from "lucide-react";
import { MobileFrame } from "@/components/MobileFrame";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Learning Hub — Learn AI on the go" },
      { name: "description", content: "Bite-sized AI lessons, video lectures, and quizzes. Free and mobile-first." },
    ],
  }),
  component: SplashScreen,
});

function SplashScreen() {
  const navigate = useNavigate();
  const { user, ready } = useAuth();

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      navigate({ to: user ? "/home" : "/login", replace: true });
    }, 1600);
    return () => clearTimeout(timer);
  }, [ready, user, navigate]);

  return (
    <MobileFrame>
      <main
        className="flex min-h-screen flex-col items-center justify-center gap-6 px-8 text-center"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="relative">
          <div
            className="flex h-28 w-28 items-center justify-center rounded-3xl text-white animate-in fade-in zoom-in duration-700"
            style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-soft)" }}
          >
            <Brain className="h-14 w-14" />
          </div>
          <Sparkles className="absolute -right-2 -top-2 h-6 w-6 animate-pulse text-primary" />
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-3 duration-700">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">AI Learning Hub</h1>
          <p className="mt-2 text-sm text-muted-foreground">Master AI, one lesson at a time.</p>
        </div>
        <div className="mt-4 h-1.5 w-32 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-[loading_1.4s_ease-in-out_infinite] rounded-full" style={{ background: "var(--gradient-primary)" }} />
        </div>
        <style>{`@keyframes loading { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }`}</style>
      </main>
    </MobileFrame>
  );
}
