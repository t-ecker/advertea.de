import type { StillKind } from "@/components/bottle/sequences";
import { BottleStill } from "@/components/ui/BottleStill";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SpinStill, type SpinStillProps } from "@/components/ui/SpinStill";
import { cn } from "@/lib/cn";

type CornerBottleProps = {
  kind: StillKind;
  slug: string;
  /**
   * diagonal: groß quer durch die untere Hälfte, Boden unten links, Deckel oben rechts (Hero).
   * diagonal-left: gespiegelt oben links, Deckel links oben außerhalb, Boden zur Mitte.
   */
  placement: "diagonal" | "diagonal-left";
  /** Sofort laden (Hero: größtes Element beim Laden, LCP) */
  eager?: boolean;
  /** Dreht sich beim Scrollen ein Stück auf der Stelle (SpinStill) */
  spin?: Pick<SpinStillProps, "sequence" | "range" | "direction" | "start" | "end">;
  className?: string;
};

const placementClass = {
  diagonal:
    "top-(--diagonal-bottle-y) left-(--diagonal-bottle-x) h-(--diagonal-bottle-height) -translate-1/2 rotate-(--diagonal-bottle-tilt)",
  "diagonal-left":
    "top-(--diagonal-left-top) left-(--diagonal-left-x) h-(--diagonal-left-height) -translate-1/2 rotate-(--diagonal-left-tilt)",
} as const;

// Bildbreite ist ca. das Dreifache der sichtbaren Flaschenbreite (BottleStill)
const placementSizes = { diagonal: "220vw", "diagonal-left": "240vw" } as const;

/**
 * Nur mobil: die Flasche als Standbild, schräg und an den Rändern angeschnitten. Sie ersetzt
 * dort die Bühne von Desktop (HomeScroll) und steht auf der Seite, wo auf Desktop die Bühne ist.
 * Sie darf in die Nachbarsektionen hineinragen (kein Clipping an der Sektion, seitlich schneidet
 * HomeScroll ab). Die Sektion braucht Platz für den Text. Schwebt beim Scrollen leicht von
 * ihrer Seite herein und hinaus (ScrollDrift, Reduced Motion: steht).
 * Werte: --diagonal-bottle-*, --diagonal-left-*.
 */
export function CornerBottle({ kind, slug, placement, eager, spin, className }: CornerBottleProps) {
  return (
    <ScrollDrift
      side={placement === "diagonal-left" ? -1 : 1}
      className="pointer-events-none absolute inset-0 md:hidden"
    >
      <div aria-hidden="true" className={cn("absolute", placementClass[placement], className)}>
        {spin ? (
          <SpinStill
            kind={kind}
            slug={slug}
            sizes={placementSizes[placement]}
            eager={eager}
            className="h-full drop-shadow-md"
            {...spin}
          />
        ) : (
          <BottleStill
            kind={kind}
            slug={slug}
            alt=""
            sizes={placementSizes[placement]}
            eager={eager}
            className="h-full drop-shadow-md"
          />
        )}
      </div>
    </ScrollDrift>
  );
}
