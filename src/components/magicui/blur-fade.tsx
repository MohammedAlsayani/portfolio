"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useMounted } from "@/hooks/use-mounted";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  /** Animate when scrolled into view instead of on mount. */
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

/**
 * Magic UI BlurFade, trimmed for this site: renders content statically when the
 * user prefers reduced motion, so nothing is ever hidden behind an animation.
 */
const BlurFade = ({
  children,
  className,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  inView = false,
  inViewMargin = "-50px",
  blur = "6px",
}: BlurFadeProps) => {
  const ref = useRef(null);
  const mounted = useMounted();
  // Only switch to the static render after hydration, so server and client HTML match.
  const reduceMotion = useReducedMotion() && mounted;
  // Animated blur filters are expensive on phones; fade + slide only there.
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin as `${number}px` });
  const isInView = !inView || inViewResult;

  if (reduceMotion) return <div className={className}>{children}</div>;

  const variants: Variants = {
    hidden: isDesktop ? { y: yOffset, opacity: 0, filter: `blur(${blur})` } : { y: yOffset, opacity: 0 },
    visible: isDesktop ? { y: 0, opacity: 1, filter: "blur(0px)" } : { y: 0, opacity: 1 },
  };
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay: 0.04 + delay, duration, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default BlurFade;
