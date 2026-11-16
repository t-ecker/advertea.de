import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BottleStill } from "@/components/ui/BottleStill";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { Statement } from "@/components/ui/Statement";
import { about } from "@/content/about";
import { flavors } from "@/content/flavors";
import { cn } from "@/lib/cn";

const { statement, mission, values, closing } = about;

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

/** Mission: Text links, großes Gruppenfoto rechts. */
export function Mission() {
  return (
    <Section id={mission.id} className="scroll-mt-8">
      <div className="grid items-start gap-stack md:grid-cols-12 md:gap-x-gutter">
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
          <Parallax className="rounded-lg bg-photo-placeholder">
            <Photo image={mission.photo} sizes="(min-width: 48rem) 50vw, 100vw" />
          </Parallax>
        </Reveal>
      </div>
    </Section>
  );
}

/**
 * Werte aus docs/marke.md als nummerierte Liste: links die Headline (Desktop: bleibt stehen),
 * rechts fünf Zeilen mit großer Nummer, Titel und Text. Linien zeichnen sich von links.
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
          <ol className="flex flex-col">
            {values.items.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                className="relative grid grid-cols-[auto_1fr] gap-x-6 pt-5 pb-10 sm:gap-x-10"
              >
                <Rule />
                <span aria-hidden="true" className={cn(figureClass, "text-text-muted")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-h3 font-medium">{item.title}</h3>
                  <p className="max-w-prose text-body text-text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}

/** Reihenfolge der Gruppe: die Hauptsorte in der Mitte und vorn */
const trio = [flavors[1], flavors[0], flavors[2]].filter((flavor) => flavor !== undefined);

/**
 * Abschluss mit einer Aktion. Daneben alle drei Sorten als Gruppe (Standbilder flavor-*), die
 * mittlere vorn und größer, die äußeren leicht dahinter. Sie schweben versetzt (FloatingBottle).
 */
export function AboutClosing() {
  return (
    <Section>
      <div className="grid items-center gap-section md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col items-start gap-stack md:col-span-6">
          <Heading level={2} size="display" data-reveal>
            <Lines lines={closing.heading} />
          </Heading>
          <div data-reveal className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={closing.cta.href}>
              {closing.cta.label}
              <ArrowIcon />
            </Button>
            <p className="text-body text-text-muted">
              {closing.brands.text}{" "}
              <Link href={closing.brands.link.href} className={textLink}>
                {closing.brands.link.label}
              </Link>
            </p>
          </div>
        </Reveal>
        <div
          role="img"
          aria-label={closing.bottlesAlt(trio.map((flavor) => flavor.name))}
          className="flex items-end justify-center md:col-span-6"
        >
          {trio.map((flavor, i) => (
            <FloatingBottle
              key={flavor.slug}
              mirror={i === 2}
              phase={i / trio.length}
              className={cn(
                i === 1 ? "relative z-10" : "-mx-(--trio-overlap) scale-(--trio-side-scale)",
              )}
            >
              <BottleStill
                kind="flavor"
                slug={flavor.slug}
                alt=""
                sizes="(min-width: 48rem) 24rem, 40vw"
                className="h-(--bottle-shelf-height) motion-safe:animate-rise"
              />
            </FloatingBottle>
          ))}
        </div>
      </div>
    </Section>
  );
}
