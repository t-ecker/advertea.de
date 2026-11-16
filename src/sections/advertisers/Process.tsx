import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { advertisers } from "@/content/advertisers";

const { process, faq, closing } = advertisers;

/** Ablauf in vier Schritten: nummerierte Punkte mit Linie oben, keine Kästen. */
export function Process() {
  return (
    <Section>
      <Reveal className="flex flex-col gap-stack">
        <Heading level={2} data-reveal>
          <Lines lines={process.heading} />
        </Heading>
        <ol className="grid gap-x-gutter gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <li key={step.title} data-reveal className="relative flex flex-col gap-2 pt-4">
              <Rule />
              <span aria-hidden="true" className={figureClass}>
                {i + 1}
              </span>
              <h3 className="pt-2 text-body font-bold">{step.title}</h3>
              <p className="text-small text-text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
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
      <Reveal className="flex flex-col items-start gap-stack">
        <Heading level={2} size="display" data-reveal>
          <Lines lines={closing.heading} />
        </Heading>
        <p data-reveal className="max-w-prose text-lead text-text-muted">
          {closing.text}
        </p>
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
