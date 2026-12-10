#!/usr/bin/env node
/**
 * Converts the committed sources in assets/apps/<slug>/ into responsive
 * AVIF + WebP files in public/images/generated/, and writes
 * src/data/image-manifest.json (sizes + paths) for the components.
 *
 * Runs automatically before `dev` and `build`. Outputs are gitignored and
 * skipped when already newer than their source, so re-runs are fast.
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "assets/apps");
const OUT = path.join(root, "public/images/generated/apps");
const SHOT_WIDTHS = [240, 480];
const ICON_WIDTHS = [64, 128];
const FORMATS = {
  avif: (img) => img.avif({ quality: 55, effort: 6 }),
  webp: (img) => img.webp({ quality: 78, effort: 5 }),
};

const mtime = async (p) => (await stat(p).catch(() => null))?.mtimeMs ?? 0;
let written = 0;

async function emit(src, outBase, width) {
  for (const [ext, encode] of Object.entries(FORMATS)) {
    const out = `${outBase}-${width}.${ext}`;
    if ((await mtime(out)) > (await mtime(src))) continue;
    await encode(sharp(src).resize({ width, withoutEnlargement: true })).toFile(out);
    written++;
  }
}

const manifest = {};
for (const slug of (await readdir(SRC)).sort()) {
  const dir = path.join(SRC, slug);
  if (!(await stat(dir)).isDirectory()) continue;
  await mkdir(path.join(OUT, slug), { recursive: true });
  const files = (await readdir(dir)).sort();

  const shots = [];
  for (const file of files.filter((f) => /^shot-\d+\.(jpe?g|png)$/.test(f))) {
    const src = path.join(dir, file);
    const name = path.parse(file).name;
    const { width, height } = await sharp(src).metadata();
    for (const w of SHOT_WIDTHS) await emit(src, path.join(OUT, slug, name), w);
    shots.push({ base: `/images/generated/apps/${slug}/${name}`, width, height });
  }

  const iconSrc = path.join(dir, "icon.png");
  for (const w of ICON_WIDTHS) await emit(iconSrc, path.join(OUT, slug, "icon"), w);

  manifest[slug] = { icon: `/images/generated/apps/${slug}/icon`, shots };
}

manifest.$widths = { shots: SHOT_WIDTHS, icons: ICON_WIDTHS };
await writeFile(path.join(root, "src/data/image-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`optimize-images: ${written} file(s) written, ${Object.keys(manifest).length - 1} apps in manifest`);
