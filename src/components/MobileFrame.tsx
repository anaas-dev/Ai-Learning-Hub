// Constrains content to a phone-sized column so it feels like a mobile app on any screen.
import type { ReactNode } from "react";

export function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full" style={{ background: "var(--gradient-hero)" }}>
      <div className="relative mx-auto min-h-screen w-full max-w-md bg-background shadow-2xl">
        {children}
      </div>
    </div>
  );
}