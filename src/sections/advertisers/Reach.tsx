import { CountUp } from "@/components/ui/CountUp";
import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { advertisers } from "@/content/advertisers";

const { reach } = advertisers;

/**
 * Reichweite: Argumente als Faktenliste, darunter ein Foto der Rückseite im Alltag und ein
 * Rechenbeispiel (Beispielwerte, so gekennzeichnet).
 */
export function Reach() {
  const { example } = reach;
  return (
    <Section id={reach.id} className="scroll-mt-8">
      <div className="flex flex-col gap-section">
        <Reveal className="flex flex-col gap-stack">
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={reach.heading} />
          </Heading>
          <p data-reveal className="max-w-prose text-lead text-text-muted">
            {reach.lead}
          </p>
          <FactList items={reach.items} columns={3} />
        </Reveal>

        <Reveal className="grid items-end gap-stack md:grid-cols-12 md:gap-x-gutter">
          <Parallax className="rounded-lg bg-photo-placeholder md:col-span-7">
            <Photo image={reach.photo} sizes="(min-width: 48rem) 58vw, 100vw" />
          </Parallax>
          <div className="flex flex-col gap-4 md:col-span-4 md:col-start-9">
            <Heading level={3}>{example.heading}</Heading>
            <dl className="flex flex-col">
              {example.rows.map((row) => (
                <div
                  key={row.label}
                  className="relative flex items-baseline justify-between gap-4 py-3"
                >
                  <Rule muted />
                  <dt className="text-body text-text-muted">{row.label}</dt>
                  <dd className="text-body font-bold tabular-nums">{row.value}</dd>
                </div>
              ))}
              <div className="relative flex items-baseline justify-between gap-4 py-4">
                <Rule />
                <dt className="text-body font-bold">{example.total.label}</dt>
                <dd className={figureClass}>
                  <CountUp value={example.total.value} />
                </dd>
              </div>
            </dl>
            <p className="text-small text-text-muted">{example.note}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
