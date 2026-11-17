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
 * Ablauf in vier Schritten: links die Headline (Desktop: bleibt stehen), rechts die Schritte mit
 * Nummer im Kreis. Eine Linie verbindet die Kreise und zeichnet sich beim Scrollen (ProcessSteps).
 */
export function Process() {
  return (
    <Section>
      <div className="grid items-start gap-stack md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="md:sticky md:top-page-top md:col-span-5">
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={process.heading} />
          </Heading>
        </Reveal>
        <Reveal className="md:col-span-7">
          <ProcessSteps steps={process.steps} />
        </Reveal>
      </div>
    </Section>
  );
}

/** Kurze Fragen von Werbekunden (Akkordeon wie das FAQ der Startseite). */
export function AdvertisersFaq() {
  return (
    <Section>
      <div className="grid gap-stack md:grid-cols-[1fr_2fr]">
        <Heading level={2}>{faq.heading}</Heading>
        <Accordion name="advertisers-faq" items={faq.items} />
      </div>
    </Section>
  );
}

/**
 * Abschluss: eine Aktion, zum Buchungstool. Darunter ein Laufband mit Branchen, die zur
 * Zielgruppe passen (überregionale Marken). Der Inhalt liegt doppelt, damit das Band nahtlos
 * läuft; die Kopie ist für Screenreader versteckt. Reduced Motion: Band steht still.
 */
export function Closing() {
  return (
    <Section>
      {/* Kleiner als Display, damit es nicht mit dem Schriftzug im Footer konkurriert */}
      <Reveal className="flex flex-col items-start gap-stack">
        <Heading level={2} size="h1" data-reveal>
          <Lines lines={closing.heading} />
        </Heading>
        <div data-reveal>
          <Button href={closing.cta.href}>
            {closing.cta.label}
            <ArrowIcon />
          </Button>
        </div>
      </Reveal>
      <div className="mt-section flex flex-col gap-4">
        <p className="text-small text-text-muted">{closing.fitsLabel}</p>
        <div className="overflow-hidden mask-x-from-90% mask-x-to-100%">
          <div className="flex w-max motion-safe:animate-marquee">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 items-baseline"
              >
                {closing.fits.map((fit) => (
                  <li key={fit} className="flex items-baseline text-h2 font-bold whitespace-nowrap">
                    {fit}
                    <span aria-hidden="true" className="px-[0.5em] text-text-muted">
                      ·
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
