import { Marquee } from "@/components/ui/marquee";
import { siDart, siFastlane, siFirebase, siFlutter, siGithubactions, siKotlin, siSwift, type SimpleIcon } from "simple-icons";

type Tech = { name: string; icon: SimpleIcon; color?: string; tile?: string };

// Brand marks from Simple Icons (CC0). SwiftUI has no Simple Icons entry, so it is shown
// the way Xcode does: the Swift mark on a blue tile.
const STACK: Tech[] = [
  { name: "Swift", icon: siSwift },
  { name: "SwiftUI", icon: siSwift, color: "#ffffff", tile: "linear-gradient(135deg,#2D8CFF,#1355F2)" },
  { name: "Flutter", icon: siFlutter, color: "#54C5F8" },
  { name: "Dart", icon: siDart },
  { name: "Firebase", icon: siFirebase, color: "#FFA000" },
  { name: "Kotlin", icon: siKotlin },
  { name: "Fastlane", icon: siFastlane },
  { name: "GitHub Actions", icon: siGithubactions },
];

function TechChip({ tech }: { tech: Tech }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card/60 px-5 py-3 shadow-sm">
      <span
        className="grid size-8 place-items-center rounded-lg"
        style={{ background: tech.tile ?? `color-mix(in oklab, #${tech.icon.hex} 14%, transparent)` }}
      >
        <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill={tech.color ?? `#${tech.icon.hex}`}>
          <path d={tech.icon.path} />
        </svg>
      </span>
      <span className="text-sm font-medium whitespace-nowrap">{tech.name}</span>
    </div>
  );
}

export function TechMarquee({ title }: { title: string }) {
  return (
    <section aria-labelledby="stack-title" className="py-12">
      <h2 id="stack-title" className="mb-6 text-center text-sm font-medium tracking-widest text-muted-foreground uppercase">
        {title}
      </h2>
      {/* Visible list for assistive tech; the moving copies are decorative. */}
      <ul className="sr-only">
        {STACK.map((tech) => (
          <li key={tech.name}>{tech.name}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="relative [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <Marquee pauseOnHover repeat={3} className="[--duration:38s] [--gap:0.875rem]">
          {STACK.map((tech) => (
            <TechChip key={tech.name} tech={tech} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
