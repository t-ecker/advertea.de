import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { advertisers } from "@/content/advertisers";
import { ProcessSteps } from "./ProcessSteps";

const { process, faq, closing } = advertisers;

/**
 * Ablauf in vier Schritten: Headline oben, darunter die Schritte als Zeitleiste über die volle
 * Breite (Desktop waagerecht, mobil senkrecht). Die Linie zeichnet sich beim Scrollen (ProcessSteps).
 */
export function Process() {
  return (
    <Section>
      <div className="flex flex-col gap-section">
        <Reveal>
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={process.heading} />
          </Heading>
        </Reveal>
        <Reveal>
          <ProcessSteps steps={process.steps} />
        </Reveal>
      </div>
    </Section>
  );
}

/**
 * Kurze Fragen von Werbekunden: schmale Lesespalte in der Mitte, Headline darüber. Bricht bewusst
 * aus dem Raster „Headline links, Inhalt rechts“ der übrigen Sektionen aus.
 */
export function AdvertisersFaq() {
  return (
    <Section>
      <div className="mx-auto flex max-w-prose flex-col gap-stack">
        <Heading level={2} className="text-center">
          {faq.heading}
        </Heading>
        <Accordion name="advertisers-faq" items={faq.items} />
      </div>
    </Section>
  );
}

/**
 * Abschluss: eine Aktion, zum Buchungstool. Zentriert und groß als Schlusspunkt der Seite.
 * Display-Größe wie der Seitenkopf, der Footer-Schriftzug darunter bleibt trotzdem größer.
 */
export function Closing() {
  return (
    <Section>
      <Reveal className="flex flex-col items-center gap-stack text-center">
        <Heading level={2} size="display" data-reveal className="text-balance">
          <Lines lines={closing.heading} />
        </Heading>
        <div data-reveal>
          <Button href={closing.cta.href}>
            {closing.cta.label}
            <ArrowIcon />
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
