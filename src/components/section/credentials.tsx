import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section/section-heading";
import type { SiteContent } from "@/content/en";
import { Award } from "lucide-react";

export function Credentials({ t }: { t: SiteContent["credentials"] }) {
  return (
    <section id="certifications" aria-labelledby="credentials-title" className="scroll-mt-8 py-16">
      <SectionHeading id="credentials-title" title={t.title} />
      <ul className="grid gap-3 sm:grid-cols-2">
        {t.certifications.map((cert, i) => (
          <li key={cert.name}>
            <BlurFade inView delay={(i % 2) * 0.05} className="h-full">
              <div className="flex h-full items-start gap-3 rounded-2xl border bg-card/40 p-4">
                <Award aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="font-medium leading-snug">{cert.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </BlurFade>
          </li>
        ))}
      </ul>
    </section>
  );
}
