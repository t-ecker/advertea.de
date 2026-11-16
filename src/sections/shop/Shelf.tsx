"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { setCursorColor } from "@/components/ui/Cursor";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { CheckIcon, PlusIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors } from "@/content/flavors";
import { MAX_QUANTITY, shop } from "@/content/shop";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { readDurationToken } from "@/lib/tokens";

const { shelf } = shop;
const DEFAULT_CURSOR = "--color-flavor-zitrone";

function QuickAdd({ slug, name }: { slug: string; name: string }) {
  const add = useCart((state) => state.add);
  const inCart = useCart((state) => state.items[slug] ?? 0);
  const [added, setAdded] = useState(false);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onAdd = () => {
    add(slug);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => setAdded(false),
      readDurationToken("--dur-slow", 0.9) * 2000,
    );
  };

  return (
    <Button
      variant="secondary"
      onClick={onAdd}
      disabled={inCart >= MAX_QUANTITY}
      aria-label={shelf.addLabel(name)}
      className="whitespace-nowrap"
    >
      <span aria-live="polite" className="inline-flex items-center gap-2">
        {added ? (
          <>
            <CheckIcon className="motion-safe:animate-pop" />
            {shelf.added}
          </>
        ) : (
          <>
            <PlusIcon />
            {shelf.add}
          </>
        )}
      </span>
    </Button>
  );
}

/**
 * Regal im Shop: oben der Preis als Riesenzeile (alle Sorten kosten gleich viel), davor stehen die
 * drei Flaschen auf einer Linie. Beim Laden steigen sie nacheinander hinter der Regalkante auf.
 * Danach schweben sie leicht versetzt und neigen sich beim Scrollen gegeneinander (FloatingBottle).
 * Mit Maus hebt sich die Flasche unter dem Zeiger, der Cursor-Kreis nimmt ihre Etikettfarbe an.
 * Darunter pro Sorte: Name, Geschmack, Preis und der schnelle Weg in den Warenkorb.
 * Reduced Motion: steht sofort.
 */
export function Shelf() {
  // Cursorfarbe beim Verlassen der Seite zurücksetzen
  useEffect(() => () => setCursorColor(DEFAULT_CURSOR), []);

  return (
    <Section id={shelf.id} flush className="scroll-mt-8 pb-section">
      <h2 className="sr-only">{shelf.heading}</h2>
      <p className="text-center font-display text-(length:--text-giant) leading-(--text-giant--line-height) font-bold tracking-(--text-giant--letter-spacing) whitespace-nowrap tabular-nums select-none motion-safe:animate-rise">
        <span aria-hidden="true">{shelf.price}</span>
        <span className="sr-only">{shelf.priceLabel(shelf.price)}</span>
      </p>

      <ul className="relative -mt-[calc(var(--text-giant)*var(--shelf-overlap))] grid grid-cols-3 overflow-hidden border-b border-text pt-6">
        {flavors.map((flavor, i) => (
          <li key={flavor.slug} className="flex justify-center">
            <Link
              href={`/shop/${flavor.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              onPointerEnter={() => setCursorColor(flavor.colorToken)}
              onPointerLeave={() => setCursorColor(DEFAULT_CURSOR)}
              className="group block px-2 motion-safe:animate-shelf motion-safe:[animation-delay:calc(var(--stagger)*var(--i)*2)]"
              style={{ "--i": i + 2 } as CSSProperties}
            >
              <FloatingBottle trigger="section" mirror={i % 2 === 1} phase={i / flavors.length}>
                <BottleStill
                  kind="flavor"
                  slug={flavor.slug}
                  alt=""
                  sizes="(min-width: 48rem) 30rem, 60vw"
                  priority
                  className="h-(--bottle-shelf-height) transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--bottle-lift)"
                />
              </FloatingBottle>
            </Link>
          </li>
        ))}
      </ul>

      <Reveal>
        <ul className="grid md:grid-cols-3 md:gap-x-gutter">
          {flavors.map((flavor) => (
            <li
              key={flavor.slug}
              data-reveal
              className="flex flex-col gap-4 border-b border-border py-6 md:items-center md:border-0 md:text-center"
            >
              <div className="flex items-baseline justify-between gap-4 md:flex-col md:items-center md:gap-1">
                <Link
                  href={`/shop/${flavor.slug}`}
                  className="text-h3 font-medium underline-offset-6 hover:underline"
                >
                  {flavor.name}
                </Link>
                <p className="text-body font-bold tabular-nums md:order-last md:pt-2">
                  {formatPrice(flavor.price)}
                  <span className="pl-2 text-small font-regular text-text-muted">
                    {shelf.perBottle(flavor.volume)}
                  </span>
                </p>
                <p className="hidden text-small text-text-muted md:block">{flavor.taste}</p>
              </div>
              <p className="text-small text-text-muted md:hidden">{flavor.taste}</p>
              <div>
                <QuickAdd slug={flavor.slug} name={flavor.name} />
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
