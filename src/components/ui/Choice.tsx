import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ChoiceProps = {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  text?: string;
  /** Rechts: Preis oder Zusatz */
  aside?: ReactNode;
  required?: boolean;
  className?: string;
};

/**
 * Auswahlzeile für Formulare (Versand, Zahlung, Format, Sorte): ganze Zeile klickbar, Linie oben,
 * Markierung links. Kein Kasten.
 */
export function Choice({
  type,
  name,
  value,
  checked,
  onChange,
  title,
  text,
  aside,
  required,
  className,
}: ChoiceProps) {
  return (
    <label
      className={cn(
        // Linie nur zwischen den Optionen, nicht über der ersten; die Auswahl zeigt das Kästchen
        "group flex min-h-14 cursor-pointer items-start gap-4 border-t border-border py-4 transition-opacity duration-(--dur-fast) first-of-type:border-t-0",
        className,
      )}
    >
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        required={required}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 grid size-6 shrink-0 place-items-center border border-text transition-[scale] duration-(--dur-fast) ease-out group-active:scale-(--press-scale) peer-focus-visible:outline peer-focus-visible:outline-(length:--focus-width) peer-focus-visible:outline-offset-(--focus-offset) peer-focus-visible:outline-text",
          type === "radio" ? "rounded-full" : "rounded-sm",
        )}
      >
        <span
          className={cn(
            "size-3 bg-text opacity-0 transition-opacity duration-(--dur-fast) group-has-checked:opacity-100",
            type === "radio" && "rounded-full",
          )}
        />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-body font-bold">{title}</span>
        {text && <span className="text-small text-text-muted">{text}</span>}
      </span>
      {aside && <span className="shrink-0 text-body font-bold tabular-nums">{aside}</span>}
    </label>
  );
}
