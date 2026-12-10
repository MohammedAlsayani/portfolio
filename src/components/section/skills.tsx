import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import type { SiteContent } from "@/content/en";

export function Skills({ t }: { t: SiteContent["skills"] }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-8 py-16">
      <SectionHeading id="skills-title" title={t.title} />
      <div className="grid gap-4 sm:grid-cols-2">
        {t.groups.map((group, i) => (
          <BlurFade key={group.name} inView delay={(i % 2) * 0.05}>
            <div className="h-full rounded-2xl border bg-card/40 p-5">
              <h3 className="text-sm font-semibold">{group.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md border bg-background px-2 py-1 text-xs text-foreground/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
