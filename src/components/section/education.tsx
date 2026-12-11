import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import type { SiteContent } from "@/content/en";
import { GraduationCap, Languages } from "lucide-react";

export function Education({ t }: { t: SiteContent["education"] }) {
  return (
    <section id="education" aria-labelledby="education-title" className="scroll-mt-8 py-16">
      <SectionHeading id="education-title" title={t.title} />
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
        <BlurFade inView className="h-full">
          <div className="flex h-full items-start gap-4 rounded-2xl border bg-card/40 p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border bg-background">
              <GraduationCap aria-hidden="true" className="size-5 text-muted-foreground" />
            </span>
            <div>
              <h3 className="text-lg font-semibold leading-snug text-balance">{t.degree}</h3>
              <p className="mt-1 text-muted-foreground">{t.school}</p>
              <p className="mt-3 inline-flex rounded-full border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                {t.yearLabel} {t.year}
              </p>
            </div>
          </div>
        </BlurFade>
        <BlurFade inView delay={0.05} className="h-full">
          <div className="flex h-full items-start gap-4 rounded-2xl border bg-card/40 p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border bg-background">
              <Languages aria-hidden="true" className="size-5 text-muted-foreground" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold leading-snug">{t.languagesLabel}</h3>
              <dl className="mt-2 space-y-1 text-sm">
                {t.languages.map((lang) => (
                  <div key={lang.name} className="flex justify-between gap-3">
                    <dt>{lang.name}</dt>
                    <dd className="text-muted-foreground">{lang.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
