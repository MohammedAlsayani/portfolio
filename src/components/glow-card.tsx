"use client";

import { MagicCard } from "@/components/ui/magic-card";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

/** MagicCard with a hover glow tuned for each theme (a neutral grey border highlight). */
export function GlowCard({ className, children }: { className?: string; children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  // Until hydration finishes, render the default (dark) glow so server and client HTML match.
  const isLight = useMounted() && resolvedTheme === "light";
  return (
    <MagicCard
      className={cn("h-full rounded-2xl", className)}
      gradientSize={260}
      gradientFrom={isLight ? "#a1a1aa" : "#71717a"}
      gradientTo={isLight ? "#d4d4d8" : "#3f3f46"}
      gradientColor={isLight ? "#e5e7eb" : "#1f1f1f"}
      gradientOpacity={isLight ? 0.6 : 0.8}
    >
      {children}
    </MagicCard>
  );
}
