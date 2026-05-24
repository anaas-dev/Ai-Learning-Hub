// Pathless layout that gates child routes behind auth and renders the mobile shell.
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { MobileFrame } from "@/components/MobileFrame";
import { BottomNav } from "@/components/BottomNav";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated")({
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const navigate = useNavigate();
  const { user, ready } = useAuth();

  useEffect(() => {
    if (ready && !user) navigate({ to: "/login", replace: true });
  }, [ready, user, navigate]);

  if (!ready || !user) {
    return (
      <MobileFrame>
        <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">Loading…</div>
      </MobileFrame>
    );
  }

  return (
    <MobileFrame>
      <div className="pb-24">
        <Outlet />
      </div>
      <BottomNav />
    </MobileFrame>
  );
}