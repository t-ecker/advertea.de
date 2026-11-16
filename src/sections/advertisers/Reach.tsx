import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { advertisers } from "@/content/advertisers";

const { reach } = advertisers;

/**
 * Reichweite: Argumente als Faktenliste, darunter ein Foto der Rückseite im Alltag.
 * Keine Gesamtpreise für Kampagnen (die gibt es nur auf Anfrage).
 */
export function Reach() {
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
          <FactList items={reach.items} columns={3} rules={false} />
        </Reveal>

        <Reveal className="grid items-end gap-stack md:grid-cols-12 md:gap-x-gutter">
          <Parallax className="rounded-lg bg-photo-placeholder md:col-span-7">
            <Photo image={reach.photo} sizes="(min-width: 48rem) 58vw, 100vw" />
          </Parallax>
        </Reveal>
      </div>
    </Section>
  );
}
