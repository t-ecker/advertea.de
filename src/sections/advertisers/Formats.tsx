import { BottleStill } from "@/components/ui/BottleStill";
import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { adFormats, advertisers } from "@/content/advertisers";
import { flavors } from "@/content/flavors";
import { formatPrice } from "@/lib/format";

const { formats } = advertisers;
// Das Standbild der Werbefläche gibt es nur für die erste Sorte (docs/flasche.md → ad-<sorte>)
const AD_SLUG = flavors[0]?.slug ?? "";

/**
 * Formate und Preise. Links die Flasche mit der Werbefläche nach vorn (Standbild ad-*), sie bleibt
 * auf Desktop stehen, während rechts die Formate durchlaufen. Preise als Kennzahlen.
 * Formate und Preise sind Beispielwerte und so gekennzeichnet (docs/aufbau.md → Offene Punkte).
 */
export function Formats() {
  return (
    <Section id={formats.id} className="scroll-mt-8">
      <div className="grid gap-stack md:grid-cols-12 md:gap-x-gutter">
        <div className="flex justify-center md:col-span-4 md:block">
          <BottleStill
            kind="ad"
            slug={AD_SLUG}
            alt={formats.bottleAlt}
            sizes="(min-width: 48rem) 48rem, 34rem"
            className="h-[calc(var(--bottle-hero-height)*var(--bottle-aside-scale))] md:sticky md:top-[calc((100svh-var(--bottle-hero-height))/2)] md:h-(--bottle-hero-height)"
          />
        </div>

        <div className="flex flex-col gap-section md:col-span-7 md:col-start-6">
          <Reveal className="flex flex-col gap-stack">
            <Heading level={2} size="h1" data-reveal>
              <Lines lines={formats.heading} />
            </Heading>
            <p data-reveal className="max-w-prose text-lead text-text-muted">
              {formats.lead}
            </p>
            <ul className="flex flex-col border-b border-text">
              {adFormats.map((format) => (
                <li
                  key={format.id}
                  data-reveal
                  className="grid gap-x-gutter gap-y-3 border-t border-text py-6 sm:grid-cols-[1fr_auto] sm:items-end"
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="text-h3 font-medium">{format.title}</h3>
                    <p className="max-w-prose text-body text-text-muted">{format.text}</p>
                  </div>
                  <p className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-1">
                    <span className={figureClass}>{formatPrice(format.price)}</span>
                    <span className="text-small text-text-muted">{formats.priceUnit}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p data-reveal className="text-small text-text-muted">
              {formats.minimum}. {formats.exampleNote}
            </p>
          </Reveal>

          <Reveal className="flex flex-col gap-6">
            <Heading level={3} data-reveal>
              {formats.included.heading}
            </Heading>
            <FactList items={formats.included.items} />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
