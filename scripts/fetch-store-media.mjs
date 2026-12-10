#!/usr/bin/env node
/**
 * Downloads each app's icon + store screenshots (src/data/store-ids.json) and
 * saves web-sized source copies into assets/apps/<slug>/ (committed to git).
 *
 * - App Store apps: iTunes Lookup API (official, public, no key).
 * - Play-only apps: parsed from the public Play listing (no API exists for this).
 *
 * Run manually when a store listing changes:  npm run fetch:media
 * Not part of the CI build, so deploys never depend on the stores being reachable.
 * scripts/optimize-images.mjs turns these sources into WebP/AVIF at build time.
 */
import { mkdir, rm, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { apps } = JSON.parse(await readFile(path.join(root, "src/data/store-ids.json"), "utf8"));
const MAX_SHOTS = 4;
const SOURCE_WIDTH = 720; // ≥ 2× the largest rendered width on the site
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function fromAppStore({ appStoreId, country = "us" }) {
  const res = await fetch(`https://itunes.apple.com/lookup?id=${appStoreId}&country=${country}&entity=software`);
  const app = (await res.json()).results?.[0];
  if (!app) throw new Error(`App Store id ${appStoreId} not found`);
  // Lookup returns small thumbnails (e.g. /392x696bb.jpg); ask the CDN for the full rendition.
  const big = (u) => u.replace(/\/\d+x\d+bb\.(jpg|png|webp)$/, "/1290x2796bb.$1");
  return { icon: app.artworkUrl512, shots: (app.screenshotUrls ?? []).slice(0, MAX_SHOTS).map(big) };
}

async function fromPlay({ playId }) {
  const html = (await fetchBuffer(`https://play.google.com/store/apps/details?id=${playId}&hl=en`)).toString();
  const urls = [...html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[A-Za-z0-9_-]+/g)].map((m) => m[0]);
  // The listing icon is the first image; screenshots appear as "<id>-<index>" entries.
  const icon = urls[0];
  const shots = [...new Set(urls.filter((u) => /-\d+$/.test(u)).map((u) => u.replace(/-\d+$/, "")))];
  if (!icon || shots.length === 0) throw new Error(`Could not parse Play listing for ${playId}`);
  return { icon: `${icon}=s512`, shots: shots.slice(0, MAX_SHOTS).map((u) => `${u}=w1290-h2796`) };
}

for (const app of apps) {
  const media = app.appStoreId ? await fromAppStore(app) : await fromPlay(app);
  const dir = path.join(root, "assets/apps", app.slug);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  await sharp(await fetchBuffer(media.icon)).resize(256, 256).png().toFile(path.join(dir, "icon.png"));
  for (const [i, url] of media.shots.entries()) {
    await sharp(await fetchBuffer(url))
      .resize({ width: SOURCE_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(path.join(dir, `shot-${i + 1}.jpg`));
  }
  console.log(`✓ ${app.slug}: icon + ${media.shots.length} screenshots`);
}
