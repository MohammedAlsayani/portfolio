import BlurFade from "@/components/magicui/blur-fade";
import { GlowCard } from "@/components/glow-card";
import { Picture } from "@/components/picture";
import { SectionHeading } from "@/components/section/section-heading";
import { StoreLinks } from "@/components/store-links";
import { BentoGrid } from "@/components/ui/bento-grid";
import type { SiteContent } from "@/content/en";
import { appPath, FEATURED_APPS, formatMonth, type FeaturedApp, type Shot } from "@/data/apps";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type AppsCopy = SiteContent["apps"];

const SIZE_CLASSES: Record<FeaturedApp["size"], string> = {
  wide: "md:col-span-2 lg:col-span-4",
  tall: "lg:col-span-2 lg:row-span-2",
  regular: "lg:col-span-2",
};

export function Apps({ t, lang }: { t: AppsCopy; lang: string }) {
  return (
    <section id="apps" aria-labelledby="apps-title" className="scroll-mt-8 py-20">
      <SectionHeading id="apps-title" title={t.title} subtitle={t.subtitle} />
      <BentoGrid className="auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {FEATURED_APPS.map((app, i) => (
          <BlurFade key={app.slug} inView delay={Math.min(i, 3) * 0.06} className={SIZE_CLASSES[app.size]}>
            <AppCard app={app} t={t} released={formatMonth(app.released, lang)} />
          </BlurFade>
        ))}
      </BentoGrid>
    </section>
  );
}

function AppCard({ app, t, released }: { app: FeaturedApp; t: AppsCopy; released: string }) {
  const copy = t.items[app.slug];
  const badge = "badge" in copy ? copy.badge : undefined;
  const isWide = app.size === "wide";
  const isTall = app.size === "tall";

  return (
    <GlowCard>
      {/* The whole card opens the detail page via the stretched title link; store buttons sit above it. */}
      <article className={cn("relative flex h-full cursor-pointer flex-col", isWide && "lg:flex-row-reverse")}>
        <ScreenshotFan
          shots={app.shots}
          alt={t.screenshotsAlt.replace("{name}", copy.name)}
          className={cn(isWide ? "h-64 sm:h-72 lg:h-auto lg:w-1/2" : isTall ? "h-72 lg:h-96" : "h-60")}
          shotWidth={isWide || isTall ? "w-32 sm:w-36" : "w-28"}
        />
        <div className={cn("flex flex-1 flex-col gap-4 p-6", isWide && "lg:w-1/2 lg:justify-center")}>
          <header className="flex items-start gap-3">
            <Picture
              base={app.icon}
              kind="icons"
              alt=""
              width={128}
              height={128}
              sizes="44px"
              className="size-11 shrink-0 overflow-hidden rounded-xl border shadow-sm"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold leading-tight">
                <Link
                  href={appPath(app.slug)}
                  className="rounded-sm after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
                >
                  {copy.name}
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground">{copy.tagline}</p>
            </div>
            <time dateTime={app.released} className="shrink-0 text-xs tabular-nums text-muted-foreground">
              {released}
            </time>
          </header>

          {badge && (
            <p className="w-fit rounded-full bg-linear-to-r from-[#F05138]/15 to-[#54C5F8]/15 px-3 py-1 text-xs font-semibold text-foreground ring-1 ring-foreground/10">
              {badge}
            </p>
          )}

          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{copy.description}</p>

          <ul className="flex flex-wrap gap-1.5" aria-label={t.techLabel}>
            {copy.tech.map((tech) => (
              <li key={tech} className="rounded-md border bg-muted/50 px-2 py-0.5 text-xs text-foreground/80">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
            <StoreLinks app={app} t={t} />
            <span aria-hidden="true" className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
              {t.viewDetails}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </span>
          </div>
        </div>
      </article>
    </GlowCard>
  );
}

/**
 * Three store screenshots fanned out like cards in a hand; they spread a little
 * when the card is hovered. Bottom edge fades so phones "peek" out of the card.
 */
function ScreenshotFan({ shots, alt, className, shotWidth }: { shots: Shot[]; alt: string; className?: string; shotWidth: string }) {
  const [left, center, right] = shots;
  const placements = [
    { shot: left, cls: "-translate-x-[62%] rotate-[-8deg] group-hover:-translate-x-[78%] group-hover:rotate-[-11deg]" },
    { shot: right, cls: "translate-x-[62%] rotate-[8deg] group-hover:translate-x-[78%] group-hover:rotate-[11deg]" },
    { shot: center, cls: "z-10 -translate-y-1 group-hover:-translate-y-3" },
  ];
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_bottom,black_72%,transparent)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_30%,color-mix(in_oklab,var(--foreground)_7%,transparent),transparent)]"
      />
      {placements.map(({ shot, cls }) =>
        shot ? (
          <div
            key={shot.base}
            className={cn(
              "absolute inset-x-0 top-8 mx-auto origin-bottom transition-transform duration-500 ease-out motion-reduce:transition-none",
              shotWidth,
              cls
            )}
          >
            <Picture
              base={shot.base}
              alt=""
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 640px) 144px, 112px"
              className="overflow-hidden rounded-[1.1rem] shadow-xl ring-1 ring-black/10 dark:ring-white/10"
            />
          </div>
        ) : null
      )}
    </div>
  );
}
