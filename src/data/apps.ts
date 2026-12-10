import storeIds from "./store-ids.json";
import imageManifest from "./image-manifest.json";
import type { SiteContent } from "@/content/en";

export type AppSlug = keyof SiteContent["apps"]["items"];
type StoreSlug = (typeof storeIds.apps)[number]["slug"];

export interface Shot {
  /** Path without width/extension, e.g. /images/generated/apps/qoot/shot-1 */
  base: string;
  width: number;
  height: number;
}

export interface StoreLinkGroup {
  /** Key into the app's copy for a group label (Waselni: rider / captain); omitted for single-app entries. */
  labelKey?: "rider" | "captain";
  appStore?: string;
  googlePlay?: string;
}

export interface FeaturedApp {
  slug: AppSlug;
  /** ISO month the app shipped, formatted per locale at render time. */
  released: string;
  icon: string;
  shots: Shot[];
  links: StoreLinkGroup[];
  /** Bento placement: "wide" spans 4 of 6 columns, "tall" spans 2 rows. */
  size: "wide" | "tall" | "regular";
}

const manifest = imageManifest as unknown as Record<string, { icon: string; shots: Shot[] }>;

function storeLinks(slug: StoreSlug): Omit<StoreLinkGroup, "labelKey"> {
  const entry = storeIds.apps.find((a) => a.slug === slug);
  if (!entry) throw new Error(`Unknown store entry: ${slug}`);
  return {
    appStore:
      "appStoreId" in entry && entry.appStoreId
        ? `https://apps.apple.com/${"linkStorefront" in entry && entry.linkStorefront ? `${entry.linkStorefront}/` : ""}app/id${entry.appStoreId}`
        : undefined,
    googlePlay: "playId" in entry && entry.playId ? `https://play.google.com/store/apps/details?id=${entry.playId}` : undefined,
  };
}

/** Picks screenshots (1-based, as numbered by the store listing) from an app's media. */
function pick(slug: StoreSlug, ...numbers: number[]): Shot[] {
  const shots = manifest[slug]?.shots ?? [];
  return numbers.map((n) => shots[n - 1]).filter((s): s is Shot => Boolean(s));
}

const icon = (slug: StoreSlug) => manifest[slug]?.icon ?? "";

export const FEATURED_APPS: FeaturedApp[] = [
  { slug: "cleanlife", released: "2026-04", size: "wide", icon: icon("cleanlife"), shots: pick("cleanlife", 1, 2, 3), links: [storeLinks("cleanlife")] },
  {
    slug: "waselni",
    released: "2025-03",
    size: "tall",
    icon: icon("waselni"),
    shots: [...pick("waselni", 3, 4), ...pick("waselni-captain", 3)],
    links: [
      { labelKey: "rider", ...storeLinks("waselni") },
      { labelKey: "captain", ...storeLinks("waselni-captain") },
    ],
  },
  { slug: "qoot", released: "2025-01", size: "regular", icon: icon("qoot"), shots: pick("qoot", 1, 3, 4), links: [storeLinks("qoot")] },
  { slug: "istisharati", released: "2023-12", size: "regular", icon: icon("istisharati"), shots: pick("istisharati", 1, 2, 3), links: [storeLinks("istisharati")] },
  { slug: "icar", released: "2024-12", size: "regular", icon: icon("icar"), shots: pick("icar", 3, 4, 2), links: [storeLinks("icar")] },
  { slug: "bzzz", released: "2024-10", size: "regular", icon: icon("bzzz"), shots: pick("bzzz", 2, 3, 1), links: [storeLinks("bzzz")] },
  { slug: "salonbook", released: "2024-03", size: "regular", icon: icon("salonbook"), shots: pick("salonbook", 1, 2, 3), links: [storeLinks("salonbook")] },
];
