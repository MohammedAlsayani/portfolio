"use client";

import { MagicCard } from "@/components/ui/magic-card";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

/** MagicCard with a hover glow tuned for each theme (Swift orange → Flutter blue border). */
export function GlowCard({ className, children }: { className?: string; children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  // Until hydration finishes, render the default (dark) glow so server and client HTML match.
  const isLight = useMounted() && resolvedTheme === "light";
  return (
    <MagicCard
      className={cn("h-full rounded-2xl", className)}
      gradientSize={260}
      gradientFrom="#F05138"
      gradientTo="#54C5F8"
      gradientColor={isLight ? "#e5e7eb" : "#1f1f1f"}
      gradientOpacity={isLight ? 0.6 : 0.8}
    >
      {children}
    </MagicCard>
  );
}
