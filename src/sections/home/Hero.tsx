import { home } from "@/content/home";
import { HeroBottle } from "./HeroBottle";
import { HeroBottleSize } from "./HeroBottleSize";

const { hero } = home;

/**
 * Sektion 1 (Variante „E7“). Die liegende Flasche ist die Bühne, „ADVERTEA“ auf dem Etikett die
 * visuelle Headline. Zeile 1 beginnt an der linken Kante des Schriftzugs, Zeile 2 endet an
 * seiner rechten. Die Kanten kommen als Anteil der Bildbreite aus Tokens, deshalb hat der Block
 * genau die Breite der Flasche. Die h1 enthält beide Zeilen; die sichtbaren Zeilen sind
 * aria-hidden, damit die Flasche (Link) dazwischen liegen kann.
 */
export function Hero() {
  return (
    <section
      data-scene="hero"
      className="relative z-0 flex min-h-dvh flex-col items-center justify-center py-24"
    >
      <HeroBottleSize />
      <h1 className="sr-only">{hero.headline.join(" ")}</h1>
      <div className="w-(--hero-bottle-width) font-display text-hero font-bold">
        <p aria-hidden="true" className="mb-(--hero-gap) pl-(--hero-word-start)">
          {hero.headline[0]}
        </p>
        <HeroBottle />
        <p
          aria-hidden="true"
          className="mt-(--hero-gap) pr-[calc(100%-var(--hero-word-end))] text-right"
        >
          {hero.headline[1]}
        </p>
      </div>
    </section>
  );
}
