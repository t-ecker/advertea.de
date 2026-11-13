import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";
import { FlavorShape } from "./FlavorShape";

const { flavors: content } = home;

/**
 * Sektion 3. Links „Such dir einen Geschmack aus“, Sortenname, Nährwerte Beschreibung und „Zur Sorte“. Rechts liegt
 * eine flüssige Form in der Sortenfarbe (FlavorShape). Sie scrollt mit der Sektion, die
 * Bühnen-Flasche landet beim Hereinscrollen in ihrem Kern.
 * Desktop: Die Sektion hält an, die Panels liegen übereinander, HomeScroll setzt data-active.
 * Der Text wechselt sofort, die Form blendet in Farbe und Charakter über.
 * Mobil: Wisch mit Scroll-Snap, die Flasche klebt oben. Reduced Motion: Panels untereinander.
 */
export function Flavors() {
  return (
    <section
      id={content.id}
      data-scene="flavors"
      aria-labelledby="flavors-heading"
      style={{ "--flavor-count": flavors.length } as CSSProperties}
      className="relative z-0 motion-safe:md:h-[calc((1+var(--flavor-count)*var(--flavor-step))*100dvh)]"
    >
      <h2 id="flavors-heading" className="sr-only">
        {content.heading}
      </h2>
      <div className="relative motion-safe:md:sticky motion-safe:md:top-0 motion-safe:md:h-dvh motion-safe:md:overflow-hidden">
        {/* Flüssige Form: gehört zur Sektion, die Flasche (Bühne) landet beim Scrollen darauf */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <FlavorShape flavors={flavors} />
        </div>
        <ul
          data-flavor-track
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto motion-reduce:flex-col motion-reduce:overflow-visible md:snap-none md:overflow-visible motion-safe:md:grid motion-safe:md:grid-cols-1"
        >
          {flavors.map((flavor, index) => (
            <li
              key={flavor.slug}
              data-flavor={flavor.slug}
              data-active={index === 0 ? "" : undefined}
              className="group flex h-dvh w-full shrink-0 snap-start flex-col pt-[45dvh] md:flex-row md:items-center md:justify-start md:pt-0 motion-safe:md:col-start-1 motion-safe:md:row-start-1 motion-safe:md:data-active:z-1"
            >
              <div className="flex flex-col items-start gap-4 px-gutter pt-4 pb-24 md:w-1/2 md:gap-6 md:pt-0 md:pb-0 md:pl-(--flavor-inset) motion-safe:md:invisible motion-safe:md:group-data-active:visible">
                <p aria-hidden="true" className="text-body font-bold md:text-h3">
                  {content.heading}
                </p>
                <h3 className="font-display text-(length:--text-flavor-name) leading-(--text-flavor-name--line-height) font-bold tracking-(--text-flavor-name--letter-spacing) md:mt-[calc(var(--spacing-stack)*0.5)]">
                  {/* Eine Zeile pro Wort, das „&“ fällt weg: „Kamille & Pfirsich“ → Kamille / Pfirsich */}
                  {flavor.name
                    .split(" ")
                    .filter((word) => word !== "&")
                    .map((word) => (
                      <span key={word} className="block">
                        {word}
                      </span>
                    ))}
                </h3>
                <p className="max-w-prose text-body text-text-muted md:text-lead">
                  {flavor.description}
                </p>
                <dl className="flex gap-7">
                  {(
                    [
                      ["kcal", flavor.nutrition.kcal, ""],
                      ["sugar", flavor.nutrition.sugar, " g"],
                      ["caffeine", flavor.nutrition.caffeine, " mg"],
                    ] as const
                  ).map(([key, value, unit]) => (
                    <div key={key} className="flex flex-col-reverse">
                      <dt className="text-small text-text-muted">{content.nutrition[key]}</dt>
                      <dd className="text-body font-bold tabular-nums md:text-h3">
                        {value.toLocaleString("de-DE")}
                        {unit}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Button href={`/shop/${flavor.slug}`}>
                  {content.linkLabel}
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
                    <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
