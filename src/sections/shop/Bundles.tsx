"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { FlavorPicker, type FlavorOption } from "@/components/ui/FlavorPicker";
import { AddToCartButton } from "@/components/ui/AddToCartButton";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import {
  bundleKey,
  bundles,
  MIXED,
  packContents,
  packFreeBottles,
  packPerBottle,
  packPercentOff,
  packs,
  pricePerBottle,
  type Bundle,
  type Pack,
} from "@/content/bundles";
import { flavors, getFlavor } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { MAX_QUANTITY, shop } from "@/content/shop";
import { useCart, useCartReady } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { bundles: copy } = shop;

type Contents = readonly { slug: string; quantity: number }[];

/** A/B-Test der Pakete über /shop?v=b (docs/entscheidungen/2026-11-23-ab-test-pakete.md) */
export type BundleVariant = "a" | "b";

const colorOf = (slug: string) => `var(${getFlavor(slug)?.colorToken ?? "--color-accent"})`;

/** Drei Flaschen fürs Bild: die Sorten im Paket, bei nur einer Sorte dreimal dieselbe */
const bottleSlugs = (contents: Contents) => {
  const slugs = contents.map((item) => item.slug);
  const first = slugs[0] ?? "";
  return slugs.length >= 3 ? slugs.slice(0, 3) : [first, first, first];
};

/** Farbe des Aufklebers: Etikettfarbe bei einer Sorte, Akzent bei gemischten Paketen */
const stickerColorOf = (contents: Contents) => {
  const slugs = new Set(contents.map((item) => item.slug));
  return slugs.size === 1 ? colorOf([...slugs][0] ?? "") : "var(--color-accent)";
};

const namesOf = (contents: Contents) =>
  contents.map((item) => ({
    name: getFlavor(item.slug)?.name ?? item.slug,
    quantity: item.quantity,
  }));

/**
 * Eine Paket-Karte: Preis pro Flasche riesig, Flaschengruppe davor, Name, Inhalt, Paketpreis.
 * Darunter children (Sortenwahl, Button).
 */
function BundleCard({
  name,
  contents,
  price,
  perBottle,
  sticker,
  stamp,
  children,
}: {
  name: string;
  contents: Contents;
  price: number;
  perBottle: number;
  /** Text der Pille auf den Flaschen, sonst die Flaschenzahl */
  sticker?: string;
  /** Variante B: Stempel mit den Gratis-Flaschen statt der Pille */
  stamp?: { size: number; paid: number; free: number };
  children: ReactNode;
}) {
  const bottles = contents.reduce((sum, item) => sum + item.quantity, 0);
  const slugs = bottleSlugs(contents);
  const liters = (bottles * (getFlavor(slugs[0] ?? "")?.volume ?? 330)) / 1000;

  return (
    <article
      className="group flex h-full flex-col gap-5 rounded-lg bg-surface p-4 sm:p-5 md:p-6"
      style={{ "--sticker": stickerColorOf(contents) } as CSSProperties}
    >
      {/* Bild: Preis pro Flasche riesig, die Flaschen stehen davor, kleine Pille mit der Anzahl */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex flex-col items-center">
          <p className="font-display text-(length:--bundle-price-size) leading-(--text-giant--line-height) font-bold tracking-(--text-giant--letter-spacing) whitespace-nowrap tabular-nums select-none">
            {formatPrice(perBottle)}
          </p>
          <div className="relative z-10 -mt-(--bundle-price-overlap) flex items-end transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--bottle-lift)">
            {slugs.map((slug, i) => (
              <BottleStill
                key={`${slug}-${i}`}
                kind="front"
                slug={slug}
                sizes="12rem"
                className={cn(
                  "h-(--bundle-bottle-height) origin-bottom",
                  i !== 1 && "scale-(--bundle-side-scale)",
                  i === 1 && "z-10",
                  i > 0 && "-ml-(--bundle-overlap)",
                )}
              />
            ))}
            {stamp ? (
              <span
                role="img"
                aria-label={copy.stampB.aria(stamp.size, stamp.paid, stamp.free)}
                className="absolute top-0 right-0 z-20 grid size-(--bundle-stamp-size) translate-x-1/3 rotate-(--bundle-stamp-tilt) place-content-center rounded-full bg-(--sticker) text-center leading-none text-on-flavor tabular-nums ring-2 ring-(--sticker) ring-offset-2 ring-offset-surface"
              >
                <span aria-hidden className="text-micro font-bold whitespace-nowrap">
                  {copy.stampB.deal(stamp.size, stamp.paid)}
                </span>
                <span
                  aria-hidden
                  className="font-display text-(length:--bundle-stamp-value-size) font-bold"
                >
                  {copy.stampB.free(stamp.free)}
                </span>
                <span aria-hidden className="text-small font-bold">
                  {copy.stampB.label}
                </span>
              </span>
            ) : (
              <span className="absolute right-0 bottom-(--bundle-sticker-bottom) z-20 translate-x-1/3 rounded-pill bg-(--sticker) px-3 py-1 text-small font-bold whitespace-nowrap text-on-flavor tabular-nums">
                {sticker ?? copy.sticker(bottles)}
              </span>
            )}
          </div>
        </div>
        <p className="text-small tabular-nums">
          <span className="font-bold">{copy.perBottle}</span>{" "}
          <span className="text-text-muted">{copy.instead}</span>{" "}
          <span className="text-text-muted line-through">{formatPrice(pricing.shelf)}</span>
        </p>
      </div>

      <div className="flex flex-col gap-1 border-t border-border pt-5">
        <h3 className="text-h3 font-bold">{name}</h3>
        <p className="text-small text-text-muted">{copy.contents(namesOf(contents))}</p>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        {/* Immer eine Zeile: Paketpreis, Anzahl und Literpreis */}
        <p className="flex items-baseline gap-x-2 whitespace-nowrap">
          <span className="text-h3 font-bold tabular-nums">{formatPrice(price)}</span>
          <span className="text-small text-text-muted tabular-nums">
            {copy.forBottles(bottles)} · {copy.meta(formatPrice(price / liters))}
          </span>
        </p>
        {children}
      </div>
    </article>
  );
}

/** Sonderpaket (fester Preis, eigener Posten). Liegt es im Warenkorb: „Warenkorb ansehen“ */
function SpecialCard({ bundle }: { bundle: Bundle }) {
  const key = bundleKey(bundle.id);
  const add = useCart((state) => state.add);
  const inCart = useCart((state) => state.items[key] ?? 0);
  const ready = useCartReady();

  return (
    <BundleCard
      name={bundle.name}
      contents={bundle.contents}
      price={bundle.price}
      perBottle={pricePerBottle(bundle)}
    >
      <AddToCartButton
        labels={{ add: copy.add, added: copy.added, view: copy.viewCart }}
        fills={bundle.contents.map((item) => colorOf(item.slug))}
        onAdd={() => add(key)}
        inCart={ready && inCart > 0}
        ariaLabel={copy.addLabel(bundle.name)}
        className="w-full"
      />
    </BundleCard>
  );
}

const pickerOptions: FlavorOption[] = [
  ...flavors.map((flavor) => ({
    value: flavor.slug,
    label: flavor.name,
    colors: [colorOf(flavor.slug)],
  })),
  { value: MIXED, label: copy.mixed, colors: flavors.map((flavor) => colorOf(flavor.slug)) },
];

/**
 * Pack (6, 12, 24) mit Sortenwahl. Legt Einzelflaschen in den Warenkorb, der Preis kommt über den
 * Mengenrabatt (content/bundles.ts). Nach einem Sortenwechsel steht wieder „In den Warenkorb“.
 */
function PackCard({ pack, variant }: { pack: Pack; variant: BundleVariant }) {
  const [choice, setChoice] = useState(pack.size >= 24 ? MIXED : (flavors[0]?.slug ?? MIXED));
  const add = useCart((state) => state.add);
  const items = useCart((state) => state.items);
  const contents = packContents(pack, choice);
  const fits = contents.every((item) => (items[item.slug] ?? 0) + item.quantity <= MAX_QUANTITY);

  return (
    <BundleCard
      name={pack.name}
      contents={contents}
      price={pack.price}
      perBottle={packPerBottle(pack)}
      sticker={variant === "a" ? copy.stickerA(packPercentOff(pack)) : undefined}
      stamp={
        variant === "b"
          ? {
              size: pack.size,
              paid: pack.size - packFreeBottles(pack),
              free: packFreeBottles(pack),
            }
          : undefined
      }
    >
      <FlavorPicker
        legend={copy.flavorLegend(pack.name)}
        options={pickerOptions}
        value={choice}
        onChange={setChoice}
      />
      <AddToCartButton
        key={choice}
        labels={{ add: copy.add, added: copy.added, view: copy.viewCart }}
        fills={contents.map((item) => colorOf(item.slug))}
        onAdd={() => contents.forEach((item) => add(item.slug, item.quantity))}
        disabled={!fits}
        ariaLabel={copy.addLabel(`${pack.name} ${copy.contents(namesOf(contents))}`)}
        className="w-full"
      />
    </BundleCard>
  );
}

/**
 * Pakete unter den Einzelflaschen: Probierpaket (fester Preis) und die Packs 6, 12, 24 mit
 * Sortenwahl (Mengenrabatt). Eine horizontale Reihe, durch die man mit den Pfeilen
 * klickt (Touch und Trackpad: auch wischen). Das Mausrad scrollt die Seite normal weiter.
 * Auf Touch rasten Pakete ein (scroll-snap). Mit Maus und Trackpad nicht: Dort zog das Einrasten
 * kurze Wischer zurück auf dieselbe Karte. Jedes Paket: Flaschengruppe vor der Flaschenzahl, Preis mit
 * Einzelpreis zum Vergleich, „In den Warenkorb“ legt das Paket als eigenen Posten ab und wird
 * danach zu „Warenkorb ansehen“.
 * A/B-Test: Die Ersparnis auf den Packs steht als kleine Pille mit Prozent (A, /shop?v=a) oder als
 * großer, gedrehter Stempel mit Gratis-Flaschen (B, Standard, final). Preise sind in beiden gleich.
 * Reduced Motion: Reihe springt statt zu gleiten, Hover ohne Bewegung.
 */
export function Bundles({ variant = "b" }: { variant?: BundleVariant }) {
  const track = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft >= max - 1 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    // Trackpad: Jedes Wisch-Ereignis mit waagrechtem Anteil gehört der Reihe, auch schräge.
    // Sonst nimmt Lenis es als senkrecht, verhindert es und die Reihe bewegt sich nicht
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > 0) {
        (event as WheelEvent & { lenisStopPropagation?: boolean }).lenisStopPropagation = true;
      }
    };
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("wheel", wheel);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  // Pfeile springen auf den Anfang der nächsten bzw. vorigen Karte (bündig mit dem Seitenrand)
  const step = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const start =
      el.getBoundingClientRect().left + (parseFloat(getComputedStyle(el).paddingLeft) || 0);
    const offsets = [...el.children].map(
      (card) => (card as HTMLElement).getBoundingClientRect().left - start,
    );
    const target =
      direction === 1
        ? offsets.find((offset) => offset > 1)
        : offsets.findLast((offset) => offset < -1);
    if (target === undefined) return;
    el.scrollBy({ left: target, behavior: reduced ? "auto" : "smooth" });
  };

  const arrow =
    "grid size-11 place-items-center rounded-full border border-text transition-[opacity,scale] duration-(--dur-fast) ease-out active:scale-(--press-scale) disabled:pointer-events-none disabled:opacity-30 md:size-12";

  return (
    <Section id={copy.id} flush className="scroll-mt-8 pb-section max-md:pt-section">
      <Reveal className="flex flex-col gap-stack">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading level={2} data-reveal>
            <Lines lines={copy.heading} />
          </Heading>
          <div className="flex flex-col items-start gap-4 md:max-w-(--container-lead) md:items-end">
            <p data-reveal className="text-lead text-text-muted md:text-right">
              {copy.lead}
            </p>
            <div data-reveal className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={edges.start}
                aria-label={copy.prev}
                className={arrow}
              >
                <ArrowIcon className="size-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={edges.end}
                aria-label={copy.next}
                className={arrow}
              >
                <ArrowIcon className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Wischen mit waagrechtem Anteil scrollt die Reihe nativ (wheel-Listener oben), rein
            senkrechtes Scrollen übernimmt Lenis. overscroll-x-contain: am Ende der Reihe nicht an
            die Seite oder die Browser-Zurück-Geste weitergeben. relative: auch absolut gesetzte
            Inhalte (sr-only) bleiben in der Reihe, sonst wird die Seite mobil breiter */}
        <ul
          ref={track}
          data-reveal
          className="relative -mx-gutter flex scroll-px-gutter [scrollbar-width:none] gap-gutter overflow-x-auto overscroll-x-contain px-gutter pb-2 pointer-coarse:snap-x pointer-coarse:snap-mandatory [&::-webkit-scrollbar]:hidden"
        >
          {bundles.map((bundle) => (
            <li key={bundle.id} className="w-(--bundle-card-width) shrink-0 snap-start">
              <SpecialCard bundle={bundle} />
            </li>
          ))}
          {packs.map((pack) => (
            <li key={pack.id} className="w-(--bundle-card-width) shrink-0 snap-start">
              <PackCard pack={pack} variant={variant} />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
