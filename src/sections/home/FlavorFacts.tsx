import type { Flavor } from "@/content/flavors";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const { nutrition } = home.flavors;

/** Nährwerte pro Flasche (kcal, Zucker, Koffein) für Sektion 3, Desktop-Panels und Slider */
export function FlavorFacts({ flavor, className }: { flavor: Flavor; className?: string }) {
  return (
    <dl className={cn("flex gap-7", className)}>
      {(
        [
          ["kcal", flavor.nutrition.kcal, ""],
          ["sugar", flavor.nutrition.sugar, " g"],
          ["caffeine", flavor.nutrition.caffeine, " mg"],
        ] as const
      ).map(([key, value, unit]) => (
        <div key={key} className="flex flex-col-reverse">
          <dt className="text-small text-text-muted">{nutrition[key]}</dt>
          <dd className="text-body font-bold tabular-nums md:text-h3">
            {value.toLocaleString("de-DE")}
            {unit}
          </dd>
        </div>
      ))}
    </dl>
  );
}
