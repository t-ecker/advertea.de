import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";
import { CornerBottle } from "./CornerBottle";
import { HeroBottle } from "./HeroBottle";

const { hero } = home;
const [firstWord, ...restWords] = hero.headline[0].split(" ");

/**
 * Sektion 1 (Variante „E7“). Die liegende Flasche reicht über fast die ganze Breite und endet
 * rechts am Seitenrand (--spacing-gutter), bündig mit der Navigation. Links bleibt mehr Luft. Zeile 1 steht darüber und beginnt an der linken Kante von „ADVERTEA“, Zeile 2 steht
 * darunter und endet kurz vor dem Deckel. Schriftgröße und Abstände hängen in cqw an der
 * Flaschenbreite, deshalb bleibt die Komposition bei jeder Fensterbreite gleich.
 * Die h1 enthält beide Zeilen als echten Text; dazwischen hält ein leerer Platz in Flaschenhöhe
 * die Fläche frei, über der die Flasche (Link) liegt.
 * Mobil: Zeile 1 groß oben links (erstes Wort allein), Zeile 2 kleiner darunter, Button „Zum Shop“.
 * Statt der liegenden Flasche liegt sie groß und diagonal quer durch die untere Hälfte
 * (CornerBottle), Boden unten links, Deckel oben rechts angeschnitten.
 */
export function Hero() {
  return (
    <section
      data-scene="hero"
      className="relative z-0 flex min-h-dvh flex-col justify-center py-24 max-md:min-h-(--hero-height-mobile) max-md:justify-start max-md:pt-12"
    >
      <div className="@container relative z-10 mr-gutter ml-auto w-(--hero-bottle-span) max-md:ml-gutter max-md:w-auto">
        <h1 className="font-display text-(length:--hero-type) leading-(--text-hero--line-height) font-bold tracking-(--text-hero--letter-spacing) max-md:text-(length:--text-hero-mobile)">
          <span className="block pl-(--hero-line1-start) max-md:pl-0">
            <span className="max-md:block">{firstWord}</span> {restWords.join(" ")}{" "}
          </span>
          <span
            aria-hidden="true"
            className="my-(--hero-gap) block aspect-(--hero-bottle-ratio) max-md:hidden"
          />
          <span className="block pr-[calc(100%-var(--hero-line2-end))] text-right max-md:mt-5 max-md:pr-0 max-md:text-left max-md:text-(length:--text-h3) max-md:leading-(--text-h3--line-height) max-md:tracking-normal">
            {hero.headline[1]}
          </span>
        </h1>
        <HeroBottle className="absolute inset-x-0 top-[calc(var(--hero-type)*var(--text-hero--line-height)+var(--hero-gap))] max-md:hidden" />
        <Button href={hero.bottle.href} className="mt-stack md:hidden">
          {hero.bottle.label}
          <ArrowIcon />
        </Button>
      </div>
      <CornerBottle
        // flavor: letztes Frame von turn-front, damit die Drehung nahtlos startet
        kind="flavor"
        slug={flavors[0]?.slug ?? ""}
        placement="diagonal"
        eager
        spin={{ sequence: "turn-front", range: 0.25, start: 0, end: "bottom top" }}
      />
    </section>
  );
}
