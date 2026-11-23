import type { StillKind } from "@/components/bottle/sequences";
import { BottleStill } from "./BottleStill";
import { ScrollDrift } from "./ScrollDrift";

/**
 * Nur mobil: Flasche leicht geneigt am rechten Rand, angeschnitten, vertikal mittig neben dem
 * Inhalt (wie die Werbeseite auf der Startseite). Der Container braucht `relative`, Platz rechts
 * (pr-(--side-bottle-space)) und mindestens die Höhe der Flasche (min-h-(--side-bottle-height)).
 * Schwebt beim Scrollen leicht von rechts herein und hinaus (ScrollDrift, Reduced Motion: steht).
 * Die Ebene reicht bis an den Bildschirmrand und schneidet dort ab, sonst wird die Seite breiter.
 * Werte: --side-bottle-* in tokens.css.
 */
export function SideBottle({ kind, slug, alt }: { kind: StillKind; slug: string; alt: string }) {
  return (
    // Außen: Ebene bis zum Bildschirmrand, schneidet dort ab. Innen: schwebt (eigenes transform)
    <div className="pointer-events-none absolute inset-y-0 -right-(--spacing-gutter) left-0 overflow-x-clip md:hidden">
      <ScrollDrift side={1} className="absolute inset-0">
        <div className="absolute top-1/2 right-(--side-bottle-right) h-(--side-bottle-height) -translate-y-1/2 rotate-(--side-bottle-tilt)">
          <BottleStill
            kind={kind}
            slug={slug}
            alt={alt}
            sizes="120vw"
            className="h-full drop-shadow-md"
          />
        </div>
      </ScrollDrift>
    </div>
  );
}
