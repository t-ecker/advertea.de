"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { setCursorColor } from "@/components/ui/Cursor";
import { useLenis } from "@/components/providers/SmoothScroll";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors, type Flavor } from "@/content/flavors";
import { product } from "@/content/shop";
import { formatPrice } from "@/lib/format";

/**
 * „Noch nicht deins?“ am Ende der Produktseite: die zwei anderen Sorten groß nebeneinander, ohne
 * Trennlinien. Hinter jeder Flasche eine runde Fläche in ihrer Etikettfarbe. Die Flaschen schweben
 * und neigen sich beim Scrollen gegeneinander (FloatingBottle). Mit Maus hebt sich die Flasche,
 * die Fläche wächst leicht, der Cursor nimmt die Sortenfarbe an. Klick: neue Sorte beginnt oben.
 * Reduced Motion: alles steht, Hover ohne Bewegung.
 */
export function OtherFlavors({ flavor }: { flavor: Flavor }) {
  const others = flavors.filter((other) => other.slug !== flavor.slug);
  const lenis = useLenis();

  // Neue Sorte beginnt oben: vor dem Seitenwechsel sofort nach oben springen (Lenis hält sonst
  // die alte Position, weil die Route gleich bleibt)
  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  };

  return (
    <Section flush className="pb-section" data-other-flavors>
      <Reveal className="flex flex-col gap-stack">
        <div className="flex flex-col gap-4">
          <Heading level={2} data-reveal>
            <Lines lines={product.others.heading} />
          </Heading>
          <p data-reveal className="text-lead text-text-muted">
            {product.others.lead}
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-gutter">
          {others.map((other, i) => (
            <li key={other.slug} data-reveal>
              <Link
                href={`/shop/${other.slug}`}
                onPointerEnter={() => setCursorColor(other.colorToken)}
                onPointerLeave={() => setCursorColor(flavor.colorToken)}
                onClick={toTop}
                className="group flex flex-col items-center gap-6 text-center"
                style={{ "--other": `var(${other.colorToken})` } as CSSProperties}
              >
                <span className="relative flex w-full justify-center pt-(--other-top-space)">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-(--other-disc-bottom) left-1/2 aspect-square w-(--other-disc-size) -translate-x-1/2 rounded-pill bg-(--other) transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:scale-(--other-disc-hover-scale)"
                  />
                  <FloatingBottle
                    trigger="[data-other-flavors]"
                    mirror={i % 2 === 1}
                    phase={i / others.length}
                    className="relative"
                  >
                    <BottleStill
                      kind="front"
                      slug={other.slug}
                      alt=""
                      sizes="(min-width: 48rem) 20rem, 45vw"
                      className="h-(--other-bottle-height) transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--bottle-lift)"
                    />
                  </FloatingBottle>
                </span>
                <span className="flex flex-col items-center gap-1">
                  <span className="text-h3 font-medium text-balance">{other.name}</span>
                  <span className="text-small text-text-muted">{other.taste}</span>
                  <span className="flex items-center gap-2 pt-2 text-body font-bold tabular-nums">
                    {formatPrice(other.price)}
                    <ArrowIcon className="size-5 transition-transform duration-(--dur-fast) ease-out motion-safe:group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
