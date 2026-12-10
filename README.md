# Mohammed Alsayani · Portfolio

Personal site of a mobile developer (iOS · Swift & SwiftUI · Flutter), live at
**https://mohammedalsayani.github.io/portfolio**.

Static Next.js export with [Magic UI](https://magicui.design) components, deployed to GitHub Pages by GitHub Actions. No server, no tracking.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000/portfolio
npm run build      # static site in ./out
```

`dev` and `build` first run `npm run images`, which turns the sources in `assets/apps/` into responsive AVIF + WebP files (`public/images/generated/`, gitignored).

## Where things live

| What | File |
| --- | --- |
| All English copy (hero, apps, experience, skills…) | `src/content/en.ts` |
| App detail pages (overview, what I built, features, stack) | `apps.items.<slug>.detail` in `src/content/en.ts` |
| Detail page layout (`/apps/<slug>/`) | `src/app/apps/[slug]/page.tsx` |
| Name, email, social links | `src/data/site.ts` |
| Store IDs (App Store / Google Play) | `src/data/store-ids.json` |
| Which apps are featured, release month, bento size, screenshots | `src/data/apps.ts` |
| Sections | `src/components/section/*` |

### Updating app screenshots

```bash
npm run fetch:media   # pulls icons + screenshots from the iTunes Lookup API / Play listing into assets/apps/
npm run images        # regenerates AVIF/WebP
```

### Updating the share image / favicon

```bash
npm run brand         # writes public/og.png, public/og/<slug>.png, src/app/icon.svg, src/app/apple-icon.png
```

## Adding Arabic later

All copy is in `src/content/en.ts`, and the layout reads `lang`/`dir` from `src/content/index.ts`.
Components use logical spacing (`ms-*`, `ps-*`, `start-*`, `border-s`), so an `ar.ts` with `dir: "rtl"` mirrors the layout without CSS changes.

## Performance & accessibility

- Images are pre-encoded to AVIF/WebP at 2 widths and lazy-loaded below the fold.
- Heavy effects are kept off phones: no particle canvas, a static gradient name, and fades without blur.
- With *Reduce Motion* on, every animation is skipped: typing text and counters show their final values immediately.
- Local Lighthouse (gzip server, simulated throttling): mobile 93–94 performance, desktop 100, and 100 for accessibility, best practices and SEO.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml` (lint → build → publish `out/` to Pages).
The site is served from the `/portfolio` base path; set `BASE_PATH=""` to build for a root domain.

## Credits

Based on the open-source [portfolio template](https://github.com/magicuidesign/portfolio) by **Dillion Verma** (MIT, see `LICENSE`).
UI effects from [Magic UI](https://magicui.design) (MIT). Tech logos from [Simple Icons](https://simpleicons.org) (CC0).
App screenshots and icons belong to their respective publishers and are shown to illustrate work I built.
