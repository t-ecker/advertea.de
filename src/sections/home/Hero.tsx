import { home } from "@/content/home";
import { HeroBottle } from "./HeroBottle";

const { hero } = home;

/**
 * Sektion 1 (Variante „E7“). Die liegende Flasche reicht über fast die ganze Breite und endet
 * rechts am Seitenrand (--spacing-gutter), bündig mit der Navigation. Links bleibt mehr Luft. Zeile 1 steht darüber und beginnt an der linken Kante von „ADVERTEA“, Zeile 2 steht
 * darunter und endet kurz vor dem Deckel. Schriftgröße und Abstände hängen in cqw an der
 * Flaschenbreite, deshalb bleibt die Komposition bei jeder Fensterbreite gleich.
 * Die h1 enthält beide Zeilen als echten Text; dazwischen hält ein leerer Platz in Flaschenhöhe
 * die Fläche frei, über der die Flasche (Link) liegt.
 */
export function Hero() {
  return (
    <section
      data-scene="hero"
      className="relative z-0 flex min-h-dvh flex-col justify-center py-24"
    >
      <div className="@container relative mr-gutter ml-auto w-(--hero-bottle-span)">
        <h1 className="font-display text-(length:--hero-type) leading-(--text-hero--line-height) font-bold tracking-(--text-hero--letter-spacing)">
          <span className="block pl-(--hero-line1-start)">{hero.headline[0]}</span>
          <span aria-hidden="true" className="my-(--hero-gap) block aspect-(--hero-bottle-ratio)" />
          <span className="block pr-[calc(100%-var(--hero-line2-end))] text-right">
            {hero.headline[1]}
          </span>
        </h1>
        <HeroBottle className="absolute inset-x-0 top-[calc(var(--hero-type)*var(--text-hero--line-height)+var(--hero-gap))]" />
      </div>
    </section>
  );
}
