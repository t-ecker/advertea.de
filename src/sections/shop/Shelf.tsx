"use client";

import Link from "next/link";
import { useEffect, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { setCursorColor } from "@/components/ui/Cursor";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors } from "@/content/flavors";
import { shop } from "@/content/shop";

const { shelf } = shop;
const DEFAULT_CURSOR = "--color-flavor-zitrone";

/**
 * Regal im Shop: oben der Preis als Riesenzeile (alle Sorten kosten gleich viel), davor stehen die
 * drei Flaschen nebeneinander, ohne Linie. Beim Laden steigen sie nacheinander von unten auf.
 * Danach schweben sie leicht versetzt und neigen sich beim Scrollen gegeneinander (FloatingBottle).
 * Mit Maus hebt sich die Flasche unter dem Zeiger, der Cursor-Kreis nimmt ihre Etikettfarbe an.
 * Darunter pro Sorte: Name, Geschmack und der Weg zur Sorte (Menge wählt man dort).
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

      <ul className="relative -mt-[calc(var(--text-giant)*var(--shelf-overlap))] grid grid-cols-3 overflow-hidden pt-6">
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
              className="flex flex-col gap-4 py-6 md:items-center md:text-center"
            >
              {/* Preis steht groß über dem Regal, hier nur Name und Geschmack */}
              <div className="flex flex-col gap-1 md:items-center">
                <Link
                  href={`/shop/${flavor.slug}`}
                  className="text-h3 font-bold underline-offset-6 hover:underline"
                >
                  {flavor.name}
                </Link>
                <p className="text-small text-text-muted">{flavor.taste}</p>
              </div>
              <div>
                <Button
                  href={`/shop/${flavor.slug}`}
                  aria-label={shelf.detailsLabel(flavor.name)}
                  className="group whitespace-nowrap"
                >
                  {shelf.details}
                  <ArrowIcon className="size-5 transition-transform duration-(--dur-fast) ease-out motion-safe:group-hover:translate-x-1" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <p
          data-reveal
          className="mx-auto max-w-lead pt-stack text-center text-lead text-text-muted"
        >
          {shelf.why.text}{" "}
          <Link
            href={shelf.why.link.href}
            className="font-bold text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
          >
            {shelf.why.link.label}
          </Link>
        </p>
      </Reveal>
    </Section>
  );
}
