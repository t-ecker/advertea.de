"use client";

import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { setCursorColor } from "@/components/ui/Cursor";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { flavors, type Flavor } from "@/content/flavors";
import { product } from "@/content/shop";

/**
 * Andere Sorten am Ende der Produktseite als ein Satz: „Noch nicht deins? Probier [A] oder [B]“.
 * Die Sorten sind Pillen in ihrer Etikettfarbe, links ragt die geneigte Flasche oben und unten
 * heraus. Mit Maus richtet sich die Flasche auf und hebt sich leicht, der Cursor nimmt die
 * Sortenfarbe an. Mobil bricht der Satz um, die Pillen bleiben ganz.
 * Reduced Motion: Flasche bleibt geneigt stehen.
 */
export function OtherFlavors({ flavor }: { flavor: Flavor }) {
  const others = flavors.filter((other) => other.slug !== flavor.slug);
  const { intro, joiner } = product.others;

  return (
    <Section flush className="pt-section pb-section max-md:pt-0">
      <Reveal>
        <h2
          data-reveal
          className="flex flex-wrap items-center justify-center gap-x-(--other-gap-x) gap-y-(--other-gap-y) text-center text-h2 font-bold text-text-muted max-md:gap-y-(--other-gap-y-mobile)"
        >
          <span>{intro}</span>
          {others.map((other, i) => (
            <Fragment key={other.slug}>
              {i > 0 && <span>{joiner}</span>}
              <Link
                href={`/shop/${other.slug}`}
                onPointerEnter={() => setCursorColor(other.colorToken)}
                onPointerLeave={() => setCursorColor(flavor.colorToken)}
                className="group relative inline-flex h-(--other-pill-height) items-center rounded-pill bg-(--other) pr-(--other-pill-pad) pl-(--other-pill-inset) whitespace-nowrap text-on-flavor before:absolute before:inset-x-0 before:-inset-y-(--tap-extend)"
                style={{ "--other": `var(${other.colorToken})` } as CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-(--other-pill-bottle-x) -translate-y-1/2 rotate-[calc(var(--other-pill-tilt)*1deg)] transition-transform duration-(--dur-base) ease-out motion-safe:group-hover:translate-y-(--other-pill-lift) motion-safe:group-hover:rotate-[calc(var(--other-pill-tilt-hover)*1deg)] motion-safe:group-focus-visible:rotate-[calc(var(--other-pill-tilt-hover)*1deg)]"
                >
                  <BottleStill
                    kind="front"
                    slug={other.slug}
                    alt=""
                    sizes="8rem"
                    className="h-(--other-pill-bottle) drop-shadow-md"
                  />
                </span>
                {other.name}
              </Link>
            </Fragment>
          ))}
        </h2>
      </Reveal>
    </Section>
  );
}
