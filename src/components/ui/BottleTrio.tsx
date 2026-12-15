import { BottleStill } from "@/components/ui/BottleStill";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { tryClosing } from "@/content/closing";
import { flavors } from "@/content/flavors";
import { cn } from "@/lib/cn";

/** Reihenfolge der Gruppe: die Hauptsorte in der Mitte und vorn */
const trio = [flavors[1], flavors[0], flavors[2]].filter((flavor) => flavor !== undefined);

/**
 * Alle drei Sorten als Gruppe (Standbilder flavor-*): die mittlere vorn und größer, die äußeren
 * leicht dahinter. Sie schweben versetzt (FloatingBottle). Abschluss der Käufer-Seiten, /probieren.
 */
export function BottleTrio({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={tryClosing.bottlesAlt(trio.map((flavor) => flavor.name))}
      className={cn("flex items-end justify-center", className)}
    >
      {trio.map((flavor, i) => (
        <FloatingBottle
          key={flavor.slug}
          mirror={i === 2}
          phase={i / trio.length}
          className={cn(
            i === 1 ? "relative z-10" : "-mx-(--trio-overlap) scale-(--trio-side-scale)",
          )}
        >
          <BottleStill
            kind="flavor"
            slug={flavor.slug}
            sizes="(min-width: 48rem) 24rem, 40vw"
            className="h-(--bottle-shelf-height) motion-safe:animate-rise"
          />
        </FloatingBottle>
      ))}
    </div>
  );
}
