import { cn } from "@/lib/cn";
import { Rule } from "./Rule";

type FactListProps = {
  items: readonly { title: string; text: string }[];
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
          <dd className="max-w-prose text-small text-text-muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
