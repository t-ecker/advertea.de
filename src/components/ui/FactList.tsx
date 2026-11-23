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

/** Faktenliste: Punkte mit Tinten-Linie oben, Titel fett, Text gedämpft. Keine Kästen. */
export function FactList({ items, columns = 2, rules = true, className }: FactListProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-x-gutter gap-y-8",
        columns !== 1 && "sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.title}
          data-reveal
          className={cn("relative flex flex-col gap-1", rules && "pt-4")}
        >
          {rules && <Rule />}
          <dt className="text-body font-bold">{item.title}</dt>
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
