import type { SiteContent } from "@/content/en";
import { SITE } from "@/data/site";

export function Footer({ t }: { t: SiteContent["footer"] }) {
  return (
    <footer className="border-t pt-8 pb-28 text-sm text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {SITE.name} · {t.builtBy}
      </p>
    </footer>
  );
}
