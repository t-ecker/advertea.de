import { Heading } from "@/components/ui/Heading";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { home } from "@/content/home";

const { sustainability: content } = home;

/**
 * Sektion 4. Links „Bio. Fair. Mehrweg.“, ein Video als Karte und vier Punkte im 2×2-Raster.
 * Rechts dreht die Bühnen-Flasche zur Rückseite und zoomt auf Etikett und Siegel (turn-back,
 * danach Standbild back-*). Die Sektion hält eine halbe Bildschirmhöhe an.
 * Mobil liegt der Text über der Flasche (data-overlap), die Flasche tritt zurück.
 */
export function Sustainability() {
  return (
    <section
      id={content.id}
      data-scene="sustainability"
      className="relative z-20 h-(--sustain-height) scroll-mt-8 md:z-0"
    >
      <div className="sticky top-0 flex min-h-dvh flex-col justify-center px-gutter py-16 md:w-1/2 md:pl-(--flavor-inset)">
        <div
          data-overlap
          data-sustain-text
          className="flex max-w-(--sustain-width) flex-col gap-stack"
        >
          <Heading level={2} size="h1">
            <span className="block">{content.heading[0]}</span>
            <span className="block">{content.heading[1]}</span>
          </Heading>
          <div className="aspect-(--sustain-video-ratio) overflow-hidden rounded-lg bg-photo-placeholder">
            <LoopVideo video={content.video} />
          </div>
          <dl className="grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2">
            {content.points.map((point) => (
              <div key={point.title} className="flex flex-col gap-1 border-t border-text pt-4">
                <dt className="text-body font-bold">{point.title}</dt>
                <dd className="text-small text-text-muted">{point.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
