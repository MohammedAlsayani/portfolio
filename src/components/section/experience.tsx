import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import type { SiteContent } from "@/content/en";

export function Experience({ t }: { t: SiteContent["experience"] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-8 py-16">
      <SectionHeading id="experience-title" title={t.title} />
      <ol className="relative max-w-3xl border-s border-foreground/15 ps-8">
        {t.items.map((job, i) => {
          const current = job.end === null;
          return (
            <li key={job.company} className="relative pb-12 last:pb-0">
              {/* Timeline dot; the current role gets the brand gradient and a soft pulse. */}
              <span
                aria-hidden="true"
                className={
                  current
                    ? "absolute -start-[2.53rem] top-1.5 size-4 rounded-full bg-linear-to-br from-[#F05138] to-[#54C5F8] ring-4 ring-background motion-safe:animate-pulse"
                    : "absolute -start-[2.4rem] top-2 size-3 rounded-full bg-muted-foreground/60 ring-4 ring-background"
                }
              />
              <BlurFade inView delay={0.05 * i} yOffset={12}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold">{job.company}</h3>
                  <p className="text-sm tabular-nums text-muted-foreground">
                    {job.start} – {job.end ?? t.present}
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {job.role} · {job.type} · {job.location}
                </p>
                <ul className="mt-4 space-y-2 text-pretty text-foreground/85">
                  {job.points.map((point) => (
                    <li key={point} className="relative ps-5 before:absolute before:start-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-muted-foreground/50">
                      {point}
                    </li>
                  ))}
                </ul>
              </BlurFade>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
