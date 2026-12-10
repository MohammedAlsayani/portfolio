#!/usr/bin/env node
/**
 * Generates the favicon set and the Open Graph / Twitter share image.
 * Outputs are committed (fonts render via the local system, so CI would differ):
 *   src/app/icon.svg        favicon (Next.js file convention)
 *   src/app/apple-icon.png  180×180 home-screen icon
 *   public/og.png           1200×630 share image
 * Run after changing the name/tagline or featured screenshots:  npm run brand
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FONT = "'SF Pro Display','Helvetica Neue',Helvetica,Arial,sans-serif";
const MONO = "'SF Mono',Menlo,Consolas,monospace";
const ORANGE = "#F05138";
const BLUE = "#54C5F8";

// ---------- favicon ----------
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${ORANGE}"/><stop offset="1" stop-color="${BLUE}"/></linearGradient></defs>
  <rect width="64" height="64" rx="14" fill="#0b0b0c"/>
  <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" fill="none" stroke="url(#g)" stroke-width="3"/>
  <text x="32" y="42" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="27" fill="url(#g)">MA</text>
</svg>
`;
await writeFile(path.join(root, "src/app/icon.svg"), iconSvg);
await sharp(Buffer.from(iconSvg), { density: 600 }).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));

// ---------- Open Graph image ----------
const W = 1200;
const H = 630;
const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="o" cx="0.18" cy="0.05" r="0.6"><stop offset="0" stop-color="${ORANGE}" stop-opacity="0.32"/><stop offset="1" stop-color="${ORANGE}" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0.85" cy="0.95" r="0.6"><stop offset="0" stop-color="${BLUE}" stop-opacity="0.28"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
    <linearGradient id="name" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${ORANGE}"/><stop offset="1" stop-color="${BLUE}"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0b0b0c"/>
  <rect width="${W}" height="${H}" fill="url(#o)"/>
  <rect width="${W}" height="${H}" fill="url(#b)"/>
  <text x="72" y="118" font-family="${MONO}" font-size="20" letter-spacing="3" fill="#a1a1aa">MOBILE APPLICATION DEVELOPER · RIYADH</text>
  <text x="68" y="212" font-family="${FONT}" font-weight="800" font-size="74" letter-spacing="-2" fill="url(#name)">Mohammed</text>
  <text x="68" y="292" font-family="${FONT}" font-weight="800" font-size="74" letter-spacing="-2" fill="url(#name)">Alsayani</text>
  <text x="72" y="350" font-family="${MONO}" font-size="24" fill="#e4e4e7">iOS · Swift &amp; SwiftUI · Flutter</text>
  <text x="72" y="430" font-family="${FONT}" font-weight="600" font-size="30" fill="#fafafa">I build the apps people open</text>
  <text x="72" y="470" font-family="${FONT}" font-weight="600" font-size="30" fill="#fafafa">without thinking twice.</text>
  <text x="72" y="552" font-family="${FONT}" font-size="22" fill="#a1a1aa">10+ apps live  ·  100K+ downloads  ·  4+ years</text>
</svg>`;

async function roundedShot(file, width, angle) {
  const img = sharp(path.join(root, "assets/apps", file)).resize({ width });
  const { height } = await img.clone().toBuffer({ resolveWithObject: true }).then((r) => r.info);
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="22" ry="22"/></svg>`);
  const rounded = await img.composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  return sharp(rounded).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer({ resolveWithObject: true });
}

const fan = [
  { file: "waselni/shot-3.jpg", angle: -9, x: 700, y: 120 },
  { file: "qoot/shot-1.jpg", angle: 9, x: 930, y: 120 },
  { file: "cleanlife/shot-2.jpg", angle: 0, x: 815, y: 80 },
];
const layers = [];
for (const { file, angle, x, y } of fan) {
  const { data } = await roundedShot(file, 230, angle);
  layers.push({ input: data, left: x, top: y });
}
await sharp(Buffer.from(background)).composite(layers).png({ compressionLevel: 9, palette: false }).toFile(path.join(root, "public/og.png"));
console.log("brand assets written: src/app/icon.svg, src/app/apple-icon.png, public/og.png");
