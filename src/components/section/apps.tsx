import BlurFade from "@/components/magicui/blur-fade";
import { GlowCard } from "@/components/glow-card";
import { Picture } from "@/components/picture";
import { SectionHeading } from "@/components/section/section-heading";
import { BentoGrid } from "@/components/ui/bento-grid";
import type { SiteContent } from "@/content/en";
import { FEATURED_APPS, type FeaturedApp, type Shot } from "@/data/apps";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type AppsCopy = SiteContent["apps"];

const SIZE_CLASSES: Record<FeaturedApp["size"], string> = {
  wide: "md:col-span-2 lg:col-span-4",
  tall: "lg:col-span-2 lg:row-span-2",
  regular: "lg:col-span-2",
};

export function Apps({ t, lang }: { t: AppsCopy; lang: string }) {
  const month = new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" });
  return (
    <section id="apps" aria-labelledby="apps-title" className="scroll-mt-8 py-20">
      <SectionHeading id="apps-title" title={t.title} subtitle={t.subtitle} />
      <BentoGrid className="auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {FEATURED_APPS.map((app, i) => (
          <BlurFade key={app.slug} inView delay={Math.min(i, 3) * 0.06} className={SIZE_CLASSES[app.size]}>
            <AppCard app={app} t={t} released={month.format(new Date(`${app.released}-01T00:00:00Z`))} />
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
      <article className={cn("flex h-full flex-col", isWide && "lg:flex-row-reverse")}>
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
              <h3 className="text-lg font-semibold leading-tight">{copy.name}</h3>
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

          <div className="mt-auto flex flex-col gap-2 pt-2">
            {app.links.map((group) => {
              const groupLabel = group.labelKey && "rider" in copy ? copy[group.labelKey] : undefined;
              const accessibleName = groupLabel ? `${copy.name} ${groupLabel}` : copy.name;
              return (
                <div key={group.labelKey ?? "main"} className="flex flex-wrap items-center gap-1.5">
                  {groupLabel && <span className="basis-full text-xs font-medium text-muted-foreground">{groupLabel}</span>}
                  {group.appStore && <StoreLink href={group.appStore} label={t.appStore} appName={accessibleName} />}
                  {group.googlePlay && <StoreLink href={group.googlePlay} label={t.googlePlay} appName={accessibleName} />}
                </div>
              );
            })}
          </div>
        </div>
      </article>
    </GlowCard>
  );
}

/** Plain text store button: official badges are licensed to app publishers only. */
function StoreLink({ href, label, appName }: { href: string; label: string; appName: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-8 items-center gap-1 rounded-full border bg-background px-3 text-[13px] font-medium transition-colors hover:border-foreground/30 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="sr-only">{appName}: </span>
      {label}
      <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-60" />
    </a>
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
