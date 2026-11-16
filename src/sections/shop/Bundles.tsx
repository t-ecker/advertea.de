"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon, PlusIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import {
  bottlesIn,
  bundleKey,
  bundleSaving,
  bundles,
  pricePerBottle,
  type Bundle,
} from "@/content/bundles";
import { getFlavor } from "@/content/flavors";
import { pricing } from "@/content/pricing";
import { shop } from "@/content/shop";
import { useCart, useCartReady } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { bundles: copy } = shop;

/** Drei Flaschen fürs Bild: die Sorten im Paket, bei nur einer Sorte dreimal dieselbe */
const bottleSlugs = (bundle: Bundle) => {
  const slugs = bundle.contents.map((item) => item.slug);
  const first = slugs[0] ?? "";
  return slugs.length >= 3 ? slugs.slice(0, 3) : [first, first, first];
};

/** „In den Warenkorb“; liegt das Paket im Warenkorb, wird der Button zu „Warenkorb ansehen“ */
function AddBundle({ bundle }: { bundle: Bundle }) {
  const key = bundleKey(bundle.id);
  const add = useCart((state) => state.add);
  const inCart = useCart((state) => state.items[key] ?? 0);
  const ready = useCartReady();

  if (ready && inCart > 0) {
    return (
      <Button href={copy.viewCart.href} className="w-full whitespace-nowrap">
        <span className="inline-flex items-center gap-2 motion-safe:animate-rise">
          {copy.viewCart.label}
          <ArrowIcon />
        </span>
      </Button>
    );
  }

  return (
    <Button
      onClick={() => add(key)}
      aria-label={copy.addLabel(bundle.name)}
      className="w-full whitespace-nowrap"
    >
      <PlusIcon />
      {copy.add}
    </Button>
  );
}

/** Farbe des Aufklebers: Etikettfarbe bei einer Sorte, Akzent bei gemischten Paketen */
const stickerColorOf = (bundle: Bundle) => {
  const slugs = new Set(bundle.contents.map((item) => item.slug));
  const only = slugs.size === 1 ? getFlavor([...slugs][0] ?? "") : undefined;
  return `var(${only?.colorToken ?? "--color-accent"})`;
};

function BundleCard({ bundle }: { bundle: Bundle }) {
  const bottles = bottlesIn(bundle);
  const slugs = bottleSlugs(bundle);
  const contents = bundle.contents.map((item) => ({
    name: getFlavor(item.slug)?.name ?? item.slug,
    quantity: item.quantity,
  }));
  const liters = (bottles * (getFlavor(slugs[0] ?? "")?.volume ?? 330)) / 1000;

  return (
    <article
      className="group flex h-full flex-col gap-5 rounded-lg bg-surface p-5 md:p-6"
      style={{ "--sticker": stickerColorOf(bundle) } as CSSProperties}
    >
      {/* Bild: Preis pro Flasche riesig, die Flaschen stehen davor, Aufkleber mit der Anzahl */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex flex-col items-center">
          <p className="font-display text-(length:--bundle-price-size) leading-(--text-giant--line-height) font-bold tracking-(--text-giant--letter-spacing) whitespace-nowrap tabular-nums select-none">
            {formatPrice(pricePerBottle(bundle))}
          </p>
          <div className="relative z-10 -mt-(--bundle-price-overlap) flex items-end transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--bottle-lift)">
            {slugs.map((slug, i) => (
              <BottleStill
                key={`${slug}-${i}`}
                kind="front"
                slug={slug}
                alt=""
                sizes="12rem"
                className={cn(
                  "h-(--bundle-bottle-height) origin-bottom",
                  i !== 1 && "scale-(--bundle-side-scale)",
                  i === 1 && "z-10",
                  i > 0 && "-ml-(--bundle-overlap)",
                )}
              />
            ))}
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-(--bundle-sticker-bottom) z-20 grid size-(--bundle-sticker-size) translate-x-1/2 -rotate-[calc(var(--bundle-sticker-tilt)*1deg)] place-content-center gap-0.5 rounded-full bg-(--sticker) p-(--bundle-sticker-pad) text-center text-on-flavor shadow-sm"
            >
              <span className="text-h2 leading-none font-bold tabular-nums">{bottles}</span>
              <span className="text-small font-medium">{copy.sticker}</span>
            </span>
          </div>
        </div>
        <p className="text-small tabular-nums">
          <span className="font-bold">{copy.perBottle}</span>{" "}
          <span className="text-text-muted">{copy.instead}</span>{" "}
          <span className="text-text-muted line-through">{formatPrice(pricing.shelf)}</span>
        </p>
      </div>

      <div className="flex flex-col gap-1 border-t border-border pt-5">
        <h3 className="text-h3 font-bold">{bundle.name}</h3>
        <p className="text-small text-text-muted">{copy.contents(contents)}</p>
      </div>

      <div className="mt-auto flex flex-col gap-1">
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className={figureClass}>{formatPrice(bundle.price)}</span>
          <span className="text-body text-text-muted">{copy.forBottles(bottles)}</span>
        </p>
        <p className="text-small text-text-muted tabular-nums">
          {copy.meta(formatPrice(bundleSaving(bundle)), formatPrice(bundle.price / liters))}
        </p>
      </div>

      <AddBundle bundle={bundle} />
    </article>
  );
}

/**
 * Kombi-Pakete unter den Einzelflaschen: eine horizontale Reihe, durch die man mit den Pfeilen
 * klickt (Touch und Trackpad: auch wischen). Das Mausrad scrollt die Seite normal weiter.
 * Pakete rasten ein (scroll-snap). Jedes Paket: Flaschengruppe vor der Flaschenzahl, Preis mit
 * Einzelpreis zum Vergleich, „In den Warenkorb“ legt das Paket als eigenen Posten ab und wird
 * danach zu „Warenkorb ansehen“.
 * Reduced Motion: Reihe springt statt zu gleiten, Hover ohne Bewegung.
 */
export function Bundles() {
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
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({
      left: direction * (first.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const arrow =
    "grid size-11 place-items-center rounded-full border border-text transition-[opacity,scale] duration-(--dur-fast) ease-out active:scale-(--press-scale) disabled:pointer-events-none disabled:opacity-30 md:size-12";

  return (
    <Section id={copy.id} flush className="scroll-mt-8 pb-section">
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

        <ul
          ref={track}
          data-reveal
          className="-mx-gutter flex snap-x snap-mandatory scroll-px-gutter [scrollbar-width:none] gap-gutter overflow-x-auto px-gutter pb-2 [&::-webkit-scrollbar]:hidden"
        >
          {bundles.map((bundle) => (
            <li key={bundle.id} className="w-(--bundle-card-width) shrink-0 snap-start">
              <BundleCard bundle={bundle} />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
