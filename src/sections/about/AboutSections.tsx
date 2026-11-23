import Link from "next/link";
import type { CSSProperties } from "react";
import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { about } from "@/content/about";
import { flavors } from "@/content/flavors";

const { statement, mission, values, company } = about;

// Marker: Farbstreifen in --marker hinter der unteren Hälfte der Zeile (Werte, Heilbronn)
const marker =
  "-mx-1 box-decoration-clone bg-[linear-gradient(transparent_55%,var(--marker)_55%,var(--marker)_90%,transparent_90%)] px-1";

const textLink =
  "font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70";

/** Vision als Leitsatz: der Moment der Seite, die Wörter füllen sich beim Scrollen. */
export function Vision() {
  return (
    <Section>
      <Statement label={statement.label} lines={statement.lines} />
    </Section>
  );
}

/** Mission: Text links, großes Foto rechts. */
export function Mission() {
  return (
    <Section id={mission.id} className="scroll-mt-8">
      {/* Ab md so hoch wie der Textblock (Grid streckt beide Spalten), mobil im Seitenverhältnis */}
      <div className="grid gap-stack md:grid-cols-12 md:items-stretch md:gap-x-gutter">
        <Reveal className="flex flex-col gap-stack md:col-span-5">
          <Heading level={2} data-reveal>
            <Lines lines={mission.heading} />
          </Heading>
          {mission.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              data-reveal
              className="max-w-prose text-lead whitespace-pre-line text-text-muted"
            >
              {paragraph}
            </p>
          ))}
          <p data-reveal>
            <Link href={mission.link.href} className={textLink}>
              {mission.link.label}
            </Link>
          </p>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7">
          <Parallax
            className="aspect-(--photo-ratio) rounded-lg bg-photo-placeholder md:aspect-auto md:h-full"
            style={{ "--photo-ratio": mission.photo.ratio } as CSSProperties}
          >
            <Photo image={mission.photo} sizes="(min-width: 48rem) 50vw, 100vw" fill />
          </Parallax>
        </Reveal>
      </div>
    </Section>
  );
}

/**
 * Werte aus docs/marke.md: links die Headline (Desktop: bleibt stehen), rechts die fünf Werte
 * als große Titel mit Text darunter. Jeder Titel trägt einen Marker in einer Sortenfarbe (der
 * Reihe nach), mobil stehen die Werte abwechselnd links und rechts. Keine Linien, keine Nummern.
 */
export function Values() {
  return (
    <Section id={values.id} className="scroll-mt-8">
      <div className="grid items-start gap-stack md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="md:sticky md:top-page-top md:col-span-5">
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={values.heading} />
          </Heading>
        </Reveal>
        <Reveal className="md:col-span-7">
          <ul className="flex flex-col gap-12 md:gap-16">
            {values.items.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                className="flex flex-col gap-3 max-md:even:items-end max-md:even:text-right"
                style={
                  {
                    "--marker": `var(${flavors[i % flavors.length]?.colorToken ?? "--color-accent"})`,
                  } as CSSProperties
                }
              >
                <h3 className="text-h2 font-bold text-balance">
                  {/* Marker: Farbstreifen hinter der unteren Hälfte der Zeile */}
                  <span className={marker}>{item.title}</span>
                </h3>
                <p className="max-w-prose text-lead text-text-muted max-md:max-w-[30ch]">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

/**
 * Firmeninfos: der Firmensitz groß, daneben die Headline und ein Satz, in dem Jahr, Städte und
 * Läden einen Marker in Sortenfarbe tragen (wie die Werte), darunter Sitz und Kontakt. Keine Namen, keine Porträts.
 */
export function Company() {
  const { location } = company;
  return (
    <Section id={company.id} className="scroll-mt-8">
      <div className="grid gap-stack md:grid-cols-12 md:items-end md:gap-x-gutter">
        <Reveal className="md:col-span-7">
          <Parallax className="rounded-lg bg-photo-placeholder">
            <Photo image={location.photo} sizes="(min-width: 48rem) 58vw, 100vw" />
          </Parallax>
        </Reveal>
        <Reveal className="flex flex-col gap-stack md:col-span-5">
          <Heading level={2} data-reveal>
            <Lines lines={company.heading} />
          </Heading>
          <p data-reveal className="text-h3 font-bold text-balance">
            {location.story.map((part, k) =>
              "mark" in part ? (
                <span
                  key={k}
                  className={marker}
                  style={
                    {
                      "--marker": `var(${flavors[Math.floor(k / 2) % flavors.length]?.colorToken ?? "--color-accent"})`,
                    } as CSSProperties
                  }
                >
                  {part.mark}
                </span>
              ) : (
                <span key={k}>{part.text}</span>
              ),
            )}
          </p>
          <FactList items={location.facts} rules={false} />
        </Reveal>
      </div>
    </Section>
  );
}
