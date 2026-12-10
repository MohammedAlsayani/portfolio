import BlurFade from "@/components/magicui/blur-fade";
import { Icons } from "@/components/icons";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import type { SiteContent } from "@/content/en";
import { SITE } from "@/data/site";
import { Mail } from "lucide-react";

export function Contact({ t }: { t: SiteContent["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-8 py-24">
      <BlurFade inView>
        <div className="relative isolate overflow-hidden rounded-3xl border bg-card/40 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-60"
            style={{ background: "radial-gradient(50% 60% at 50% 0%, #F0513826, transparent), radial-gradient(40% 50% at 80% 100%, #54C5F826, transparent)" }}
          />
          <h2 id="contact-title" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">{t.body}</p>
          <div className="mt-8 flex justify-center">
            <ShimmerLink
              href={`mailto:${SITE.email}`}
              className="h-12 gap-2 px-7 text-base font-medium shadow-2xl"
              background="linear-gradient(135deg, #1a1a1a, #0a0a0a)"
              shimmerColor="#7dd3fc"
            >
              <Mail aria-hidden="true" className="size-4" />
              {t.cta}
            </ShimmerLink>
          </div>
          <p className="mt-4 font-mono text-sm text-muted-foreground">{SITE.email}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            {/* label takes its own line on phones */}
            <span className="w-full sm:w-auto">{t.or}</span>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-foreground transition-colors hover:bg-muted"
            >
              <Icons.linkedin aria-hidden="true" className="size-4" />
              LinkedIn
            </a>
            <a
              href={SITE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-foreground transition-colors hover:bg-muted"
            >
              <Icons.github aria-hidden="true" className="size-4" />
              GitHub
            </a>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
