import type { SiteContent } from "@/content/en";
import type { FeaturedApp } from "@/data/apps";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type AppsCopy = SiteContent["apps"];

/**
 * App Store / Google Play links for an app, grouped (Waselni: Rider + Captain).
 * Plain text buttons: the official badges are licensed to app publishers only.
 * `relative z-20` keeps them clickable above a card's stretched link.
 */
export function StoreLinks({
  app,
  t,
  size = "sm",
  align = "start",
  className,
}: {
  app: FeaturedApp;
  t: AppsCopy;
  size?: "sm" | "md";
  /** "end" right-aligns groups and their labels from md up (detail page header). */
  align?: "start" | "end";
  className?: string;
}) {
  const copy = t.items[app.slug];
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {app.links.map((group) => {
        const groupLabel = group.labelKey && "rider" in copy ? copy[group.labelKey] : undefined;
        const appName = groupLabel ? `${copy.name} ${groupLabel}` : copy.name;
        return (
          <div key={group.labelKey ?? "main"} className={cn("flex flex-wrap items-center gap-1.5", align === "end" && "md:justify-end")}>
            {groupLabel && <span className={cn("basis-full text-xs font-medium text-muted-foreground", align === "end" && "md:text-end")}>{groupLabel}</span>}
            {group.appStore && <StoreLink href={group.appStore} label={t.appStore} appName={appName} size={size} />}
            {group.googlePlay && <StoreLink href={group.googlePlay} label={t.googlePlay} appName={appName} size={size} />}
          </div>
        );
      })}
    </div>
  );
}

function StoreLink({ href, label, appName, size }: { href: string; label: string; appName: string; size: "sm" | "md" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative z-20 inline-flex items-center gap-1 rounded-full border bg-background font-medium transition-colors hover:border-foreground/30 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        size === "sm" ? "h-8 px-3 text-[13px]" : "h-10 px-4 text-sm"
      )}
    >
      <span className="sr-only">{appName}: </span>
      {label}
      <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-60" />
    </a>
  );
}
