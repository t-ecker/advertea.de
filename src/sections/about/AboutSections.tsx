import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { Drift } from "@/components/ui/Drift";
import { ArrowIcon } from "@/components/ui/Icons";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { about } from "@/content/about";

const { statement, mission, values, team, project, closing } = about;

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
            <p key={paragraph} data-reveal className="max-w-prose text-lead text-text-muted">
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

/** Werte aus docs/marke.md als Faktenliste. */
export function Values() {
  return (
    <Section id={values.id} className="scroll-mt-8">
      <Reveal className="flex flex-col gap-stack">
        <Heading level={2} size="h1" data-reveal>
          <Lines lines={values.heading} />
        </Heading>
        <FactList items={values.items} columns={3} />
      </Reveal>
    </Section>
  );
}

/**
 * Team: vier Porträts nebeneinander (mobil zwei pro Zeile), Name und Rolle darunter. Die Porträts
 * wandern beim Scrollen versetzt (jedes zweite schneller), wie ein lockerer Bildstreifen.
 */
export function Team() {
  return (
    <Section id={team.id} className="scroll-mt-8">
      <Reveal className="flex flex-col gap-stack">
        <Heading level={2} size="h1" data-reveal>
          <Lines lines={team.heading} />
        </Heading>
        <p data-reveal className="max-w-prose text-lead text-text-muted">
          {team.lead}
        </p>
        <ul className="grid grid-cols-2 gap-x-gutter gap-y-8 lg:grid-cols-4">
          {team.members.map((member, i) => (
            <li key={i} data-reveal>
              <Drift speed={i % 2 === 0 ? 0.5 : -0.5} className="flex flex-col gap-3">
                <Photo
                  image={member.photo}
                  sizes="(min-width: 64rem) 22vw, 50vw"
                  className="rounded-lg"
                />
                <p className="flex flex-col">
                  <span className="text-body font-bold">{member.name}</span>
                  <span className="text-small text-text-muted">{member.role}</span>
                </p>
              </Drift>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

/** Hinweis auf das Hochschulprojekt und Abschluss mit einer Aktion. */
export function AboutClosing() {
  return (
    <Section>
      <div className="flex flex-col gap-section">
        <Reveal className="relative flex max-w-prose flex-col gap-3 pt-4">
          <Rule />
          <Heading level={2} size="h3">
            {project.heading}
          </Heading>
          <p className="text-body text-text-muted">{project.text}</p>
        </Reveal>
        <Reveal className="flex flex-col items-start gap-stack">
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
      </div>
    </Section>
  );
}
