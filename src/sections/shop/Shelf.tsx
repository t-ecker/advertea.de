"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { setCursorColor } from "@/components/ui/Cursor";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors } from "@/content/flavors";
import { shop } from "@/content/shop";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/useMediaQuery";

const { shelf } = shop;
const DEFAULT_CURSOR = "--color-flavor-zitrone";

/**
 * Regal im Shop: oben der Preis als Riesenzeile (alle Sorten kosten gleich viel), davor stehen die
 * drei Flaschen nebeneinander, ohne Linie. Beim Laden steigen sie nacheinander von unten auf.
 * Danach schweben sie leicht versetzt und neigen sich beim Scrollen gegeneinander (FloatingBottle).
 * Mit Maus hebt sich die Flasche unter dem Zeiger, der Cursor-Kreis nimmt ihre Etikettfarbe an.
 * Darunter pro Sorte: Name, Geschmack und der Weg zur Sorte (Menge wählt man dort).
 * Mobil: Die Flaschen sind eine Auswahl (Knöpfe). Die gewählte hebt sich (wie beim Hover auf
 * Desktop) und bekommt einen Strich in ihrer Etikettfarbe, die anderen treten nur leicht zurück
 * (die Farben bleiben kräftig). Darunter steht knapp
 * nur die gewählte Sorte mit dem Weg zur Sorte. Antippen einer anderen Flasche wechselt.
 * Reduced Motion: steht sofort, Wechsel ohne Übergang.
 */
export function Shelf() {
  // Cursorfarbe beim Verlassen der Seite zurücksetzen
  useEffect(() => () => setCursorColor(DEFAULT_CURSOR), []);
  const mobile = useMediaQuery("(max-width: 47.99rem)");
  const [active, setActive] = useState(0);
  const chosen = flavors[active] ?? flavors[0];

  return (
    <Section id={shelf.id} flush className="scroll-mt-8 pb-section">
      <h2 className="sr-only">{shelf.heading}</h2>
      <p className="text-center font-display text-(length:--text-giant) leading-(--text-giant--line-height) font-bold tracking-(--text-giant--letter-spacing) whitespace-nowrap tabular-nums select-none motion-safe:animate-rise">
        <span aria-hidden="true">{shelf.price}</span>
        <span className="sr-only">{shelf.priceLabel(shelf.price)}</span>
      </p>

      <ul className="relative -mt-[calc(var(--text-giant)*var(--shelf-overlap))] grid grid-cols-3 overflow-hidden pt-6">
        {flavors.map((flavor, i) => (
          <li
            key={flavor.slug}
            data-active={active === i ? "" : undefined}
            className="group/pick relative flex flex-col items-center"
            style={{ "--flavor": `var(${flavor.colorToken})` } as CSSProperties}
          >
            <Link
              href={`/shop/${flavor.slug}`}
              // Mobil: Auswahl statt Link (die Sorte darunter führt weiter)
              {...(mobile
                ? {
                    role: "button",
                    "aria-pressed": active === i,
                    "aria-label": flavor.name,
                    onClick: (event) => {
                      event.preventDefault();
                      setActive(i);
                    },
                  }
                : { tabIndex: -1, "aria-hidden": true })}
              onPointerEnter={() => setCursorColor(flavor.colorToken)}
              onPointerLeave={() => setCursorColor(DEFAULT_CURSOR)}
              className={cn(
                "group block px-2 motion-safe:animate-shelf motion-safe:[animation-delay:calc(var(--stagger)*var(--i)*2)]",
                "max-md:transition-[opacity,translate] max-md:duration-(--dur-base) max-md:ease-out max-md:group-not-data-active/pick:opacity-(--shelf-idle-opacity) max-md:group-data-active/pick:-translate-y-(--shelf-active-lift)",
              )}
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
            {/* Mobil: Strich in der Etikettfarbe unter der gewählten Flasche */}
            <span
              aria-hidden="true"
              className="mt-3 h-1 w-10 origin-center scale-x-0 rounded-pill bg-(--flavor) transition-transform duration-(--dur-base) ease-out group-data-active/pick:scale-x-100 md:hidden"
            />
          </li>
        ))}
      </ul>

      {/* Mobil: nur die gewählte Sorte, knapp */}
      {chosen && (
        <div
          aria-live="polite"
          className="flex flex-col items-center gap-4 pt-6 text-center md:hidden"
          style={{ "--flavor": `var(${chosen.colorToken})` } as CSSProperties}
        >
          <div className="flex flex-col gap-1">
            <p className="text-h3 font-bold">{chosen.name}</p>
            <p className="text-small text-text-muted">{chosen.taste}</p>
          </div>
          <Button
            href={`/shop/${chosen.slug}`}
            variant="flavor"
            aria-label={shelf.detailsLabel(chosen.name)}
            className="whitespace-nowrap"
          >
            {shelf.details}
            <ArrowIcon />
          </Button>
        </div>
      )}

      <Reveal>
        <ul className="grid max-md:hidden md:grid-cols-3 md:gap-x-gutter">
          {flavors.map((flavor) => (
            <li
              key={flavor.slug}
              data-reveal
              className="flex flex-col gap-4 py-6 md:items-center md:text-center"
              style={{ "--flavor": `var(${flavor.colorToken})` } as CSSProperties}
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
                  variant="flavor"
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
