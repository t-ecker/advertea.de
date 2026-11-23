import { FactList } from "@/components/ui/FactList";
import { Heading, Lines } from "@/components/ui/Heading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { advertisers } from "@/content/advertisers";
import { cn } from "@/lib/cn";

const { reach } = advertisers;

/**
 * Reichweite: Argumente als Faktenliste, darunter eine Collage: die Rückseite mit den Anzeigen
 * in verschiedenen Alltagsmomenten und auf verschiedenen Sorten.
 * Keine Gesamtpreise für Kampagnen (die gibt es nur auf Anfrage).
 */
/**
 * Raster der Collage (Reihenfolge wie reach.collage):
 * Desktop: links groß über zwei Reihen, rechts zwei Bilder, darunter ein Quadrat und ein breites.
 * Mobil: groß oben über die volle Breite, darunter zwei Quadrate, dann zwei volle Breiten.
 */
const tiles = [
  "col-span-2 aspect-4/3 md:col-span-7 md:row-span-2 md:aspect-auto",
  "aspect-square md:col-span-5 md:aspect-4/3",
  "aspect-square md:col-span-5 md:aspect-4/3",
  "col-span-2 aspect-4/3 md:col-span-5 md:aspect-square",
  "col-span-2 aspect-video md:col-span-7 md:aspect-auto",
];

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

        {/* Collage: groß links das Schreibtischbild, rechts und darunter weitere Momente */}
        <Reveal className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-gutter">
          {reach.collage.map((image, i) => (
            <div key={image.alt} data-reveal className={cn("relative", tiles[i])}>
              {/* Eigenes Element für den Sammelkarten-Effekt: data-reveal bewegt das äußere */}
              <TiltCard className="absolute inset-0 overflow-hidden rounded-lg bg-photo-placeholder">
                <Photo
                  image={image}
                  fill
                  sizes={
                    i === 0 ? "(min-width: 48rem) 58vw, 100vw" : "(min-width: 48rem) 42vw, 50vw"
                  }
                />
              </TiltCard>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
