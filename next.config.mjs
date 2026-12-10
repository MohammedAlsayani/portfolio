// GitHub Pages serves this project site from https://mohammedalsayani.github.io/portfolio,
// so every route and asset needs the /portfolio prefix. Override with BASE_PATH="" for a
// root deployment (e.g. a custom domain).
const basePath = process.env.BASE_PATH ?? "/portfolio";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // fully static site in ./out, no server required
  basePath,
  trailingSlash: true, // emits /index.html per route, which Pages serves without rewrites
  reactStrictMode: true,
  images: { unoptimized: true }, // images are pre-optimised by scripts/optimize-images.mjs
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
