import { HeroParticles } from "@/components/hero-particles";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { TypingAnimation } from "@/components/ui/typing-animation";
import type { SiteContent } from "@/content/en";
import { SITE } from "@/data/site";
import { ArrowDown, MapPin } from "lucide-react";

export function Hero({ t }: { t: SiteContent["hero"] }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[88svh] items-center">
      <HeroParticles />
      {/* Soft brand glow: Swift orange → Flutter blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-20 mx-auto h-[520px] max-w-4xl opacity-50 dark:opacity-40"
        style={{ background: "radial-gradient(40% 45% at 35% 40%, #F0513833, transparent 70%), radial-gradient(40% 45% at 65% 60%, #54C5F833, transparent 70%)" }}
      />
      <div className="w-full py-16">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-sm text-muted-foreground">
          <MapPin aria-hidden="true" className="size-3.5" />
          {t.eyebrow}
        </p>

        <h1 id="hero-title" className="text-5xl font-bold tracking-tighter text-balance sm:text-6xl md:text-7xl">
          <AnimatedGradientText colorFrom="#F05138" colorTo="#54C5F8" speed={1.2} className="max-md:animate-none max-md:bg-size-[200%_100%]">
            {SITE.name}
          </AnimatedGradientText>
        </h1>

        <p className="mt-4 min-h-[1.75em] font-mono text-lg text-foreground/80 sm:text-xl">
          <span className="sr-only">{t.typing}</span>
          <TypingAnimation aria-hidden="true" className="leading-normal tracking-normal" duration={55} delay={350} cursorStyle="line">
            {t.typing}
          </TypingAnimation>
        </p>

        <p className="mt-8 max-w-2xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{t.headline}</p>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">{t.intro}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#apps"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t.primaryCta}
            <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center rounded-full border px-6 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
