import { About } from "@/components/section/about";
import { Apps } from "@/components/section/apps";
import { Contact } from "@/components/section/contact";
import { Credentials } from "@/components/section/credentials";
import { Education } from "@/components/section/education";
import { Experience } from "@/components/section/experience";
import { Hero } from "@/components/section/hero";
import { Skills } from "@/components/section/skills";
import { Stats } from "@/components/section/stats";
import { TechMarquee } from "@/components/section/tech-marquee";
import { getLocale } from "@/content";

export default function Page() {
  const { content: t, htmlLang } = getLocale();
  return (
    <>
      <Hero t={t.hero} />
      <Stats t={t.stats} />
      <About t={t.about} />
      <Apps t={t.apps} lang={htmlLang} />
      <TechMarquee title={t.stack.title} />
      <Experience t={t.experience} />
      <Skills t={t.skills} />
      <Education t={t.education} />
      <Credentials t={t.credentials} />
      <Contact t={t.contact} />
    </>
  );
}
