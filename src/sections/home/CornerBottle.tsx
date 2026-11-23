import type { StillKind } from "@/components/bottle/sequences";
import { BottleStill } from "@/components/ui/BottleStill";
import { cn } from "@/lib/cn";

type CornerBottleProps = {
  kind: StillKind;
  slug: string;
  /**
   * diagonal: groß quer durch die untere Hälfte, Boden unten links und Deckel oben rechts
   * außerhalb des Bilds (Hero). top-right: hängt oben rechts neben einer Headline herein.
   */
  placement: "diagonal" | "top-right";
  className?: string;
};

const placementClass = {
  diagonal:
    "top-(--diagonal-bottle-y) left-(--diagonal-bottle-x) h-(--diagonal-bottle-height) -translate-1/2 rotate-(--diagonal-bottle-tilt)",
  "top-right":
    "top-0 right-0 h-(--corner-bottle-height) translate-x-(--corner-bottle-out-x) -translate-y-(--corner-bottle-out-y) rotate-(--corner-bottle-tilt)",
} as const;

// Bildbreite ist ca. das Dreifache der sichtbaren Flaschenbreite (BottleStill)
const placementSizes = { diagonal: "130vw", "top-right": "90vw" } as const;

/**
 * Nur mobil: die Flasche als Standbild, schräg und an den Rändern angeschnitten. Sie ersetzt
 * dort die Bühne von Desktop (HomeScroll) und steht auf der Seite, wo auf Desktop die Bühne ist.
 * Sie darf in die Nachbarsektionen hineinragen (kein Clipping an der Sektion, seitlich schneidet
 * HomeScroll ab). Die Sektion braucht Platz für den Text. Steht still (keine Animation,
 * deshalb auch kein Reduced-Motion-Fall). Werte: --diagonal-bottle-*, --corner-bottle-*.
 */
export function CornerBottle({ kind, slug, placement, className }: CornerBottleProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute md:hidden", placementClass[placement], className)}
    >
      <BottleStill
        kind={kind}
        slug={slug}
        alt=""
        sizes={placementSizes[placement]}
        className="h-full drop-shadow-md"
      />
    </div>
  );
}
