import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { advertisers } from "@/content/advertisers";

const { process, faq, closing } = advertisers;

/**
 * Ablauf in vier Schritten, aufgebaut wie „Fünf Dinge, die für uns gelten“ (Über uns): links die
 * Headline (Desktop: bleibt stehen), rechts die Schritte als große Titel mit Nummer und Text.
 * Keine Linien, keine Kästen.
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
          <ol className="flex flex-col gap-12 md:gap-16">
            {process.steps.map((step, i) => (
              <li key={step.title} data-reveal className="flex flex-col gap-3">
                <span
                  aria-hidden="true"
                  className="text-lead font-bold text-text-muted tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-h2 font-bold text-balance">{step.title}</h3>
                <p className="max-w-prose text-lead text-text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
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

/** Abschluss: eine Aktion, zum Buchungstool. */
export function Closing() {
  return (
    <Section>
      {/* Kleiner als Display, damit es nicht mit dem Schriftzug im Footer konkurriert. Button
          rechts daneben (Desktop), damit der Block trotzdem klar als Aufforderung wirkt */}
      <Reveal className="flex flex-col items-start gap-stack md:flex-row md:items-end md:justify-between">
        <Heading level={2} size="h1" data-reveal>
          <Lines lines={closing.heading} />
        </Heading>
        <div data-reveal className="shrink-0">
          <Button href={closing.cta.href}>
            {closing.cta.label}
            <ArrowIcon />
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
