import type { SiteContent } from "@/content/en";
import { SITE } from "@/data/site";

export function Footer({ t }: { t: SiteContent["footer"] }) {
  return (
    <footer className="border-t pt-8 pb-28 text-sm text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {SITE.name} · {t.builtBy}
      </p>
      <p className="mt-1">
        {t.templateCredit}{" "}
        <a href={SITE.template.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
          {SITE.template.author}
        </a>{" "}
        ({t.license}).
      </p>
    </footer>
  );
}
