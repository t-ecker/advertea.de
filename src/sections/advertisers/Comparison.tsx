import { CountUp } from "@/components/ui/CountUp";
import { Heading, Lines } from "@/components/ui/Heading";
import { markerClass, markerColor } from "@/components/ui/MarkedList";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { advertisers } from "@/content/advertisers";

const { comparison } = advertisers;

/**
 * Preisvergleich unter den Formaten: Was man für die kleinste Kampagne an Flyern, Plakaten und
 * Flaschen bekommt (wie das Dokument auf LinkedIn). Drei Spalten mit Linie, keine Kästen, die
 * Flasche trägt den Marker. Mobil untereinander. Quellen stehen klein darunter.
 */
export function Comparison() {
  return (
    <Section id={comparison.id} className="scroll-mt-8">
      <Reveal className="flex flex-col gap-stack">
        <Heading level={2} size="h1" data-reveal>
          <Lines lines={comparison.heading} />
        </Heading>
        <p data-reveal className="max-w-prose text-lead text-text-muted">
          {comparison.lead}
        </p>
        <ul className="grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-gutter">
          {comparison.items.map((item) => (
            <li key={item.key} data-reveal className="relative flex flex-col gap-4 pt-4">
              <Rule />
              <h3 className="text-h3 font-bold" style={markerColor(0)}>
                {item.key === "bottle" ? (
                  <span className={markerClass}>{item.title}</span>
                ) : (
                  item.title
                )}
              </h3>
              <p className="flex flex-col gap-1">
                <span className={figureClass}>
                  <CountUp value={item.value} />
                </span>
                <span className="text-small text-text-muted">{item.unit}</span>
              </p>
              <p className="text-body font-medium">{item.period}</p>
              <p className="max-w-prose text-body text-text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
        <p data-reveal className="max-w-prose text-small text-text-muted">
          {comparison.source}
        </p>
      </Reveal>
    </Section>
  );
}
