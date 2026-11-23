import { BottleStill } from "@/components/ui/BottleStill";
import { Heading } from "@/components/ui/Heading";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";

const { sustainability: content } = home;

/**
 * Sektion 4. Links „Bio. Fair. Mehrweg.“, ein Video als Karte und vier Punkte im 2×2-Raster.
 * Rechts dreht die Bühnen-Flasche zur Rückseite und zoomt auf Etikett und Siegel (turn-back,
 * danach Standbild back-*). Die Sektion hält eine halbe Bildschirmhöhe an.
 * Mobil: kein Halten, keine Bühne. Die vier Punkte stehen ohne Linien im 2×2-Raster, darunter
 * die Rückseite stark vergrößert mit Fokus auf den Siegeln (wie die Nahaufnahme auf Desktop).
 * Oben blendet sie weich aus, der Flaschenboden steht im Bild.
 */
export function Sustainability() {
  return (
    <section
      id={content.id}
      data-scene="sustainability"
      className="relative z-20 scroll-mt-8 md:z-0 md:h-(--sustain-height)"
    >
      <div className="relative flex flex-col px-gutter py-section md:sticky md:top-0 md:min-h-dvh md:w-1/2 md:justify-center md:py-16 md:pl-(--flavor-inset)">
        <div data-sustain-text className="flex max-w-(--sustain-width) flex-col gap-stack">
          <Heading level={2} size="h1">
            <span className="block">{content.heading[0]}</span>
            <span className="block">{content.heading[1]}</span>
          </Heading>
          <div className="aspect-(--sustain-video-ratio) overflow-hidden rounded-lg bg-photo-placeholder">
            <LoopVideo video={content.video} />
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-6 md:gap-x-7 md:gap-y-5">
            {content.points.map((point) => (
              <div
                key={point.title}
                className="flex flex-col gap-1 md:border-t md:border-text md:pt-4"
              >
                <dt className="text-lead leading-(--text-h3--line-height) font-bold md:text-body">
                  {point.title}
                </dt>
                <dd className="text-small text-text-muted">{point.text}</dd>
              </div>
            ))}
          </dl>
          <div
            aria-hidden="true"
            className="relative -mx-gutter h-(--sustain-closeup-height) mask-[linear-gradient(to_bottom,transparent,black_35%)] md:hidden"
          >
            <div className="absolute bottom-4 left-1/2 origin-bottom -translate-x-1/2 rotate-(--sustain-closeup-tilt)">
              <BottleStill
                kind="back"
                slug={flavors.at(-1)?.slug ?? ""}
                alt=""
                sizes="400vw"
                className="w-(--sustain-closeup-width) drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
