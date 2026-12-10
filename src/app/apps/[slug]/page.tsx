import BlurFade from "@/components/magicui/blur-fade";
import { Picture } from "@/components/picture";
import { StoreLinks } from "@/components/store-links";
import { getLocale } from "@/content";
import { appPath, FEATURED_APPS, formatMonth, getApp, neighbours, type FeaturedApp } from "@/data/apps";
import { SITE } from "@/data/site";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = { params: Promise<{ slug: string }> };

// Static export: one HTML page per featured app, nothing else.
export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_APPS.map((app) => ({ slug: app.slug }));
}

function load(slug: string) {
  const app = getApp(slug);
  if (!app) notFound();
  const { content, htmlLang, ogLocale } = getLocale();
  return { app, t: content.apps, copy: content.apps.items[app.slug], htmlLang, ogLocale };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { app, copy, ogLocale } = load((await params).slug);
  const title = `${copy.name}: ${copy.tagline} · ${SITE.name}`;
  const description = copy.detail.overview[0];
  const url = `${SITE.url}${appPath(app.slug)}`;
  const image = { url: `${SITE.url}/og/${app.slug}.png`, width: 1200, height: 630, alt: `${copy.name} by ${SITE.name}` };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: SITE.name, title, description, locale: ogLocale, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function AppPage({ params }: Params) {
  const { app, t, copy, htmlLang } = load((await params).slug);
  const d = t.detailPage;
  const badge = "badge" in copy ? copy.badge : undefined;
  const { previous, next } = neighbours(app.slug);
  const totalShots = app.gallery.reduce((n, g) => n + g.shots.length, 0);
  // 0-based number of the first screenshot in each gallery group, for "n of total" alt text.
  const groupOffsets = app.gallery.map((_, i) => app.gallery.slice(0, i).reduce((n, g) => n + g.shots.length, 0));

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: t.title, item: `${SITE.url}/#apps` },
      { "@type": "ListItem", position: 3, name: copy.name, item: `${SITE.url}${appPath(app.slug)}` },
    ],
  };

  return (
    <article className="pt-10 pb-16 sm:pt-16" aria-labelledby="app-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <Link
        href="/#apps"
        className="group inline-flex items-center gap-1.5 rounded-full text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
        {d.back}
      </Link>

      {/* Header */}
      <header className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4 sm:gap-5">
          <Picture
            base={app.icon}
            kind="icons"
            alt=""
            width={128}
            height={128}
            sizes="80px"
            priority
            className="size-16 shrink-0 overflow-hidden rounded-2xl border shadow-lg sm:size-20"
          />
          <div className="min-w-0">
            <h1 id="app-title" className="text-4xl font-bold tracking-tight sm:text-5xl">
              {copy.name}
            </h1>
            <p className="mt-1 text-lg text-muted-foreground">{copy.tagline}</p>
          </div>
        </div>
        <StoreLinks app={app} t={t} size="md" align="end" />
      </header>

      <dl className="mt-6 flex flex-wrap gap-2 text-sm">
        <Fact label={d.released} value={formatMonth(app.released, htmlLang)} />
        <Fact label={d.platforms} value={copy.detail.platforms} />
        <Fact label={d.category} value={copy.detail.category} />
        {badge && <Fact label={d.reach} value={badge} highlight />}
      </dl>

      {/* Gallery */}
      <section aria-labelledby="gallery-title" className="mt-10">
        <h2 id="gallery-title" className="sr-only">
          {d.screenshots}
        </h2>
        <div className="flex flex-col gap-6">
          {app.gallery.map((group, groupIndex) => (
            <div key={group.labelKey ?? "main"}>
              {group.labelKey && "rider" in copy && <h3 className="mb-3 text-sm font-medium text-muted-foreground">{copy[group.labelKey]}</h3>}
              <ul
                tabIndex={0}
                aria-label={group.labelKey && "rider" in copy ? `${copy.name} ${copy[group.labelKey]}: ${d.screenshots}` : `${copy.name}: ${d.screenshots}`}
                className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 focus-visible:outline-2 focus-visible:outline-ring sm:-mx-8 sm:scroll-px-8 sm:px-8 [scrollbar-width:thin]"
              >
                {group.shots.map((shot, i) => {
                  const shotIndex = groupOffsets[groupIndex] + i + 1;
                  return (
                    <li key={shot.base} className="w-[44vw] max-w-56 shrink-0 snap-start sm:w-56">
                      <Picture
                        base={shot.base}
                        alt={d.screenshotOf.replace("{name}", copy.name).replace("{n}", String(shotIndex)).replace("{total}", String(totalShots))}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 640px) 224px, 44vw"
                        priority={shotIndex <= 2}
                        className="overflow-hidden rounded-[1.4rem] shadow-xl ring-1 ring-black/10 dark:ring-white/10"
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Body */}
      <div className="mt-12 grid gap-12 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <BlurFade inView>
            <section aria-labelledby="overview-title">
              <h2 id="overview-title" className="text-2xl font-bold tracking-tight">
                {d.overview}
              </h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground">
                {copy.detail.overview.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
            </section>
          </BlurFade>

          {copy.detail.built.length > 0 && (
            <BlurFade inView>
              <section aria-labelledby="built-title">
                <h2 id="built-title" className="text-2xl font-bold tracking-tight">
                  {d.built}
                </h2>
                <ul className="mt-4 space-y-3">
                  {copy.detail.built.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-foreground/90">
                      <span aria-hidden="true" className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#F05138] to-[#54C5F8]">
                        <Check className="size-3 text-white" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </BlurFade>
          )}

          <BlurFade inView>
            <section aria-labelledby="features-title">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="features-title" className="text-2xl font-bold tracking-tight">
                  {d.features}
                </h2>
                <p className="text-xs text-muted-foreground">{d.featuresNote}</p>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {copy.detail.features.map((feature) => (
                  <li key={feature} className="rounded-2xl border bg-card/40 p-4 text-sm leading-relaxed text-foreground/90">
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </BlurFade>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
          <section aria-labelledby="stack-title" className="rounded-2xl border bg-card/40 p-5">
            <h2 id="stack-title" className="text-sm font-semibold">
              {d.stack}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {copy.detail.stack.map((tech) => (
                <li key={tech} className="rounded-md border bg-background px-2 py-1 text-xs text-foreground/85">
                  {tech}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="get-title" className="rounded-2xl border bg-card/40 p-5">
            <h2 id="get-title" className="mb-3 text-sm font-semibold">
              {d.getIt}
            </h2>
            <StoreLinks app={app} t={t} />
          </section>
        </aside>
      </div>

      {/* Previous / next */}
      <nav aria-label={t.title} className="mt-16 grid gap-3 border-t pt-8 sm:grid-cols-2">
        <NeighbourLink app={previous} label={d.previous} name={t.items[previous.slug].name} tagline={t.items[previous.slug].tagline} direction="previous" />
        <NeighbourLink app={next} label={d.next} name={t.items[next.slug].name} tagline={t.items[next.slug].tagline} direction="next" />
      </nav>

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl border bg-card/40 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-xl font-semibold tracking-tight">{d.cta}</p>
          <p className="mt-1 text-muted-foreground">{d.ctaBody}</p>
        </div>
        <Link
          href="/#contact"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {d.ctaButton}
          <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}

function Fact({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={
        highlight
          ? "flex items-center gap-2 rounded-full bg-linear-to-r from-[#F05138]/15 to-[#54C5F8]/15 px-3 py-1.5 ring-1 ring-foreground/10"
          : "flex items-center gap-2 rounded-full border px-3 py-1.5"
      }
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function NeighbourLink({
  app,
  label,
  name,
  tagline,
  direction,
}: {
  app: FeaturedApp;
  label: string;
  name: string;
  tagline: string;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={appPath(app.slug)}
      className={`group flex items-center gap-4 rounded-2xl border p-4 transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${isNext ? "sm:flex-row-reverse sm:text-end" : ""}`}
    >
      <Picture base={app.icon} kind="icons" alt="" width={128} height={128} sizes="48px" className="size-12 shrink-0 overflow-hidden rounded-xl border" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 text-xs text-muted-foreground sm:[.group:nth-child(2)_&]:justify-end">
          {!isNext && <ArrowLeft aria-hidden="true" className="size-3 rtl:rotate-180" />}
          {label}
          {isNext && <ArrowRight aria-hidden="true" className="size-3 rtl:rotate-180" />}
        </p>
        <p className="truncate font-semibold">{name}</p>
        <p className="truncate text-sm text-muted-foreground">{tagline}</p>
      </div>
    </Link>
  );
}
