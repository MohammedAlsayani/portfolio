/**
 * Prefixes a public/ path with the deployment base path.
 * Next.js adds basePath to <Link> and its own assets, but not to plain
 * <img>/<source> URLs, so every public file goes through this helper.
 */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
