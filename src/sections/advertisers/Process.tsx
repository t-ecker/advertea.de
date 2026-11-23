import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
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

/** Kurze Fragen von Werbekunden (Akkordeon wie das FAQ der Startseite), Headline links. */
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
 * Abschluss: eine Aktion, zum Buchungstool. Links groß die Aufforderung, rechts ein Foto: das
 * Kühlregal mit Rückseiten voller Anzeigen und einer Lücke, dem Platz für die eigene Marke.
 * Unter dem Button die Kontakt-Adresse für Marken, die erst sprechen wollen.
 */
export function Closing() {
  return (
    <Section>
      <div className="grid items-center gap-section md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col items-start gap-stack md:col-span-7">
          <Heading level={2} size="display" data-reveal>
            <Lines lines={closing.heading} />
          </Heading>
          <div data-reveal>
            <Button href={closing.cta.href}>
              {closing.cta.label}
              <ArrowIcon />
            </Button>
          </div>
          <p data-reveal className="text-small text-text-muted">
            {closing.contact.text}{" "}
            <a
              href={`mailto:${closing.contact.email}`}
              className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {closing.contact.email}
            </a>
          </p>
        </Reveal>
        <div className="md:col-span-5">
          <Parallax className="rounded-lg bg-photo-placeholder">
            <Photo image={closing.photo} sizes="(min-width: 48rem) 40vw, 100vw" />
          </Parallax>
        </div>
      </div>
    </Section>
  );
}
