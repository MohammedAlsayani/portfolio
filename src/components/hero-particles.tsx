"use client";

import { Particles } from "@/components/ui/particles";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useMounted } from "@/hooks/use-mounted";
import { useInView, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

/**
 * Subtle particle field behind the hero, kept off the critical path:
 * - desktop / pointer devices only (phones get the static glow instead),
 * - never with "reduce motion",
 * - starts once the browser is idle after load,
 * - unmounts (stopping its animation loop) while the hero is scrolled out of view.
 */
export function HeroParticles() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px) and (pointer: fine)");
  const { resolvedTheme } = useTheme();
  const sentinel = useRef<HTMLDivElement>(null);
  const heroVisible = useInView(sentinel, { margin: "0px" });
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const start = () => setIdle(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1200);
    return () => clearTimeout(id);
  }, [isDesktop, reduceMotion]);

  const show = mounted && idle && heroVisible && isDesktop && !reduceMotion && Boolean(resolvedTheme);

  return (
    <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {show && (
        <Particles
          key={resolvedTheme}
          className="absolute inset-0 animate-in fade-in duration-1000"
          quantity={80}
          ease={80}
          staticity={60}
          color={resolvedTheme === "dark" ? "#ffffff" : "#1f2937"}
        />
      )}
    </div>
  );
}
