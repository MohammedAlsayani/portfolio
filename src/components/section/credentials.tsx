import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import type { SiteContent } from "@/content/en";
import { Award, GraduationCap, Languages } from "lucide-react";

export function Credentials({ t }: { t: SiteContent["credentials"] }) {
  return (
    <section id="certifications" aria-labelledby="credentials-title" className="scroll-mt-8 py-16">
      <SectionHeading id="credentials-title" title={t.title} />
      <ul className="grid gap-3 sm:grid-cols-2">
        {t.certifications.map((cert, i) => (
          <li key={cert.name}>
            <BlurFade inView delay={(i % 2) * 0.05} className="h-full">
              <div className="flex h-full items-start gap-3 rounded-2xl border bg-card/40 p-4">
                <Award aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#F05138]" />
                <div>
                  <p className="font-medium leading-snug">{cert.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </BlurFade>
          </li>
        ))}
      </ul>
      <BlurFade inView>
        <div className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:gap-8">
          <p className="flex items-center gap-2">
            <GraduationCap aria-hidden="true" className="size-4 shrink-0 text-[#54C5F8]" />
            <span>
              <span className="text-foreground">{t.education.degree}</span> · {t.education.school}, {t.education.year}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Languages aria-hidden="true" className="size-4 shrink-0 text-[#54C5F8]" />
            {t.languages}
          </p>
        </div>
      </BlurFade>
    </section>
  );
}
