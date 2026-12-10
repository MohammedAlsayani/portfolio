import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import type { SiteContent } from "@/content/en";

export function About({ t }: { t: SiteContent["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-8 py-16">
      <SectionHeading id="about-title" title={t.title} />
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground">
        {t.paragraphs.map((paragraph, i) => (
          <BlurFade key={i} inView delay={i * 0.05}>
            <p className={i === 0 ? "text-foreground" : undefined}>{paragraph}</p>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
