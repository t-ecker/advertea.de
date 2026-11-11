import { FitText } from "@/components/ui/FitText";
import { home } from "@/content/home";
import { HeroBottle } from "./HeroBottle";

const { hero } = home;

/**
 * Sektion 1 (Variante „E7“). Die liegende Flasche reicht von --hero-bottle-left bis 92 % der
 * Breite. Zeile 1 steht darüber und ist genau so breit wie die Flasche (FitText), Zeile 2 steht
 * darunter, gleiche Größe, linksbündig. Die h1 enthält beide Zeilen als echten Text; dazwischen
 * hält ein leerer Platz in Flaschenhöhe die Fläche frei, über der die Flasche (Link) liegt.
 * Ihr Abstand nach oben ist eine Zeilenhöhe (line-height 1) plus --hero-gap.
 */
export function Hero() {
  return (
    <section
      data-scene="hero"
      className="relative z-0 flex min-h-dvh flex-col justify-center py-24"
    >
      <FitText className="relative ml-(--hero-bottle-left) w-(--hero-bottle-span) [--fit-size:var(--text-hero)]">
        <h1 className="font-display text-(length:--fit-size) leading-(--text-hero--line-height) font-bold tracking-(--text-hero--letter-spacing)">
          <span data-fit-text className="block w-max whitespace-nowrap">
            {hero.headline[0]}
          </span>
          <span aria-hidden="true" className="my-(--hero-gap) block aspect-(--hero-bottle-ratio)" />
          <span className="block">{hero.headline[1]}</span>
        </h1>
        <HeroBottle className="absolute inset-x-0 top-[calc(var(--fit-size)*var(--text-hero--line-height)+var(--hero-gap))]" />
      </FitText>
    </section>
  );
}
