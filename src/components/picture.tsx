// Plain <img>/<picture> on purpose: static export, images are pre-optimised by scripts/optimize-images.mjs.
import imageManifest from "@/data/image-manifest.json";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

const WIDTHS = imageManifest.$widths;

interface PictureProps {
  /** Path without width/extension, as listed in image-manifest.json */
  base: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  kind?: "shots" | "icons";
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

/** AVIF → WebP <picture> with responsive srcset; lazy unless `priority`. */
export function Picture({ base, alt, width, height, sizes, kind = "shots", priority, className, imgClassName }: PictureProps) {
  const widths = WIDTHS[kind];
  const srcSet = (ext: string) => widths.map((w) => `${asset(`${base}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <picture className={cn("block", className)}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={asset(`${base}-${widths[widths.length - 1]}.webp`)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn("block h-auto w-full", imgClassName)}
      />
    </picture>
  );
}
