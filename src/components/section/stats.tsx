import { NumberTicker } from "@/components/ui/number-ticker";
import type { SiteContent } from "@/content/en";

export function Stats({ t }: { t: SiteContent["stats"] }) {
  return (
    <section aria-label="Highlights" className="py-6">
      <dl className="grid grid-cols-1 divide-y overflow-hidden rounded-2xl border bg-card/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
        {t.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1 px-6 py-6 sm:py-8">
            <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 text-4xl font-bold tracking-tight sm:text-5xl">
              {/* Screen readers get the final figure; the ticker is decorative. */}
              <span className="sr-only">
                {stat.value}
                {stat.suffix}
              </span>
              <span aria-hidden="true">
                <NumberTicker value={stat.value} className="tracking-tight text-foreground dark:text-foreground" />
                {stat.suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
