import { CountUp } from "@/components/ui/CountUp";
import { Heading, Lines } from "@/components/ui/Heading";
import { markerColor } from "@/components/ui/MarkedList";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { SideBottle } from "@/components/ui/SideBottle";
import { figureClass } from "@/components/ui/Stat";
import { adFormats, advertisers } from "@/content/advertisers";
import { flavors } from "@/content/flavors";
import { formatPrice } from "@/lib/format";
import { FormatBottle } from "./FormatBottle";

const { formats } = advertisers;
// Das Standbild der Werbefläche gibt es nur für die erste Sorte (docs/flasche.md → ad-<sorte>)
const AD_SLUG = flavors[0]?.slug ?? "";

/**
 * Formate und Preise. Links die Flasche mit der Werbefläche nach vorn (Standbild ad-*), sie bleibt
 * auf Desktop stehen, während rechts die Formate durchlaufen. Eine Klammer neben der Werbefläche
 * zeigt, wie viel Fläche das Format in der Bildmitte belegt (FormatBottle). Preise zählen hoch.
 * Formate und Preise sind Beispielwerte und so gekennzeichnet (docs/aufbau.md → Offene Punkte).
 * Mobil: ohne Klammer und ohne Linien, die Werbeseite steht geneigt rechts neben den Formaten
 * (SideBottle).
 */
export function Formats() {
  return (
    <Section id={formats.id} className="scroll-mt-8">
      <div className="grid gap-stack md:grid-cols-12 md:gap-x-gutter">
        <div className="hidden md:col-span-4 md:block">
          <div className="md:sticky md:top-[calc((100svh-var(--bottle-aside-height))/2)]">
            <FormatBottle
              slug={AD_SLUG}
              alt={formats.bottleAlt}
              shares={adFormats.map((format) => (format.id === "half" ? 0.5 : 1))}
              labels={adFormats.map((format) => format.title)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-section md:col-span-7 md:col-start-6">
          <Reveal className="flex flex-col gap-stack">
            <Heading level={2} size="h1" data-reveal>
              <Lines lines={formats.heading} />
            </Heading>
            <p data-reveal className="max-w-prose text-lead text-text-muted">
              {formats.lead}
            </p>
            <div className="relative max-md:flex max-md:min-h-(--side-bottle-height) max-md:flex-col max-md:justify-center max-md:pr-(--side-bottle-space)">
              <ul className="flex flex-col md:border-b md:border-text">
                {adFormats.map((format) => (
                  <li
                    key={format.id}
                    data-reveal
                    data-format
                    className="relative grid gap-x-gutter gap-y-3 py-4 md:grid-cols-[1fr_auto] md:items-end md:py-6"
                  >
                    <Rule className="max-md:hidden" />
                    <div className="flex flex-col gap-2">
                      <h3 className="text-h3 font-medium">{format.title}</h3>
                      <p className="max-w-prose text-body text-text-muted">{format.text}</p>
                    </div>
                    <p className="flex items-baseline gap-2 md:flex-col md:items-end md:gap-1">
                      <span className={figureClass}>
                        <CountUp value={formatPrice(format.price)} />
                      </span>
                      <span className="text-small text-text-muted">{formats.priceUnit}</span>
                    </p>
                  </li>
                ))}
              </ul>
              <SideBottle kind="ad" slug={AD_SLUG} alt={formats.bottleAlt} />
            </div>
          </Reveal>

          <Reveal className="flex flex-col gap-6">
            <Heading level={3} data-reveal>
              {formats.tips.heading}
            </Heading>
            {/* Titel als Pille in Sortenfarbe, Erklärung darunter. Mobil untereinander, ab md nebeneinander */}
            <ul className="grid grid-cols-1 gap-y-6 lg:grid-cols-3 lg:gap-x-gutter">
              {formats.tips.items.map((item, i) => (
                <li key={item.title} data-reveal className="flex flex-col items-start gap-3">
                  <h4
                    className="rounded-pill bg-(--marker) px-4 py-1.5 text-body font-bold text-on-flavor"
                    style={markerColor(i)}
                  >
                    {item.title}
                  </h4>
                  <p className="text-small text-text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
