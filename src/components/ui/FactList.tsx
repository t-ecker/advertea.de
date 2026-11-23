import { cn } from "@/lib/cn";
import { Rule } from "./Rule";

type FactListProps = {
  /** href: Text wird zum Link (z. B. mailto: für den Kontakt) */
  items: readonly { title: string; text: string; href?: string }[];
  /** Spalten ab sm (Standard 2, wie Nachhaltigkeit auf der Startseite; 1 für schmale Spalten) */
  columns?: 1 | 2 | 3;
  /** Linie über jedem Punkt (Standard). false: nur Typografie und Abstand */
  rules?: boolean;
  className?: string;
};

/** Bis zu dieser Textlänge stehen die Punkte mobil zu zweit nebeneinander */
const SHORT_TEXT = 60;

/**
 * Faktenliste: Punkte mit Tinten-Linie oben, Titel fett, Text gedämpft. Keine Kästen.
 * Mobil ohne Linien und mit größeren Titeln (wie Nachhaltigkeit auf der Startseite): kurze Texte
 * im 2er-Raster, längere untereinander.
 */
export function FactList({ items, columns = 2, rules = true, className }: FactListProps) {
  const short = columns !== 1 && items.every((item) => item.text.length <= SHORT_TEXT);
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-x-5 gap-y-6 md:gap-x-gutter md:gap-y-8",
        short && "max-md:grid-cols-2",
        columns !== 1 && "md:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.title}
          data-reveal
          className={cn("relative flex flex-col gap-1", rules && "md:pt-4")}
        >
          {rules && <Rule className="max-md:hidden" />}
          <dt className="text-lead leading-(--text-h3--line-height) font-bold md:text-body">
            {item.title}
          </dt>
          <dd className="max-w-prose text-small text-text-muted">
            {item.href ? (
              <a
                href={item.href}
                className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
              >
                {item.text}
              </a>
            ) : (
              item.text
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
