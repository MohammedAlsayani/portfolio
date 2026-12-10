import { Icons } from "@/components/icons";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { SiteContent } from "@/content/en";
import { SITE } from "@/data/site";
import { BriefcaseBusiness, HomeIcon, LayoutGrid, Mail } from "lucide-react";
import Link from "next/link";

const iconClass =
  "rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors";

const linkClass = "rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function DockLink({ href, label, external, children }: { href: string; label: string; external?: boolean; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {external ? (
          <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <DockIcon className={iconClass}>{children}</DockIcon>
          </a>
        ) : (
          // Home-page sections are linked as "/#id" so the dock also works on app detail pages.
          <Link href={href} aria-label={label} className={linkClass}>
            <DockIcon className={iconClass}>{children}</DockIcon>
          </Link>
        )}
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground">
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

export default function Navbar({ t }: { t: SiteContent["nav"] }) {
  const icon = "size-full";
  return (
    <nav aria-label="Primary" className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="pointer-events-auto relative z-50 mx-auto flex h-14 w-fit gap-2 border bg-card/90 p-2 shadow-[0_0_10px_3px] shadow-primary/5 backdrop-blur-3xl">
        <DockLink href="/#top" label={t.home}>
          <HomeIcon aria-hidden="true" className={icon} />
        </DockLink>
        <DockLink href="/#apps" label={t.apps}>
          <LayoutGrid aria-hidden="true" className={icon} />
        </DockLink>
        <DockLink href="/#experience" label={t.experience}>
          <BriefcaseBusiness aria-hidden="true" className={icon} />
        </DockLink>
        <DockLink href="/#contact" label={t.contact}>
          <Mail aria-hidden="true" className={icon} />
        </DockLink>
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />
        <DockLink href={SITE.social.github} label="GitHub" external>
          <Icons.github aria-hidden="true" className={icon} />
        </DockLink>
        <DockLink href={SITE.social.linkedin} label="LinkedIn" external>
          <Icons.linkedin aria-hidden="true" className={icon} />
        </DockLink>
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />
        <DockIcon className={iconClass}>
          <ModeToggle label={t.theme} className="size-full cursor-pointer" />
        </DockIcon>
      </Dock>
    </nav>
  );
}
