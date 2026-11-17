"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

export type FlavorOption = {
  value: string;
  label: string;
  /** CSS-Farben: eine Sorte oder mehrere (gemischt) */
  colors: readonly string[];
};

/**
 * Sortenwahl als Farbpunkte (Radiogruppe). Jeder Punkt hat 44 px Trefferfläche, der gewählte
 * bekommt einen Ring. Gemischt: die Farben als kleine überlappende Punkte. Der Name der gewählten
 * Sorte steht daneben, die anderen nennt nur der Screenreader.
 * Nur scale und opacity bewegen sich (Ring blendet ein, Punkt wird beim Drücken kleiner).
 */
export function FlavorPicker({
  legend,
  options,
  value,
  onChange,
  className,
}: {
  legend: string;
  options: readonly FlavorOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const name = useId();
  const selected = options.find((option) => option.value === value);

  return (
    <fieldset className={cn("flex min-w-0 items-center gap-3", className)}>
      <legend className="sr-only">{legend}</legend>
      <div className="-ml-2 flex">
        {options.map((option) => (
          <label
            key={option.value}
            className="group/dot relative grid size-11 cursor-pointer place-items-center"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="sr-only">{option.label}</span>
            {/* Ring der gewählten Sorte; Fokus-Ring per Tastatur */}
            <span
              aria-hidden="true"
              className="absolute inset-1.5 rounded-full border-(length:--focus-width) border-text opacity-0 transition-opacity duration-(--dur-fast) ease-out peer-checked:opacity-100 peer-focus-visible:outline peer-focus-visible:outline-(length:--focus-width) peer-focus-visible:outline-offset-(--focus-offset) peer-focus-visible:outline-text"
            />
            <span
              aria-hidden="true"
              className="flex transition-[scale] duration-(--dur-fast) ease-out group-active/dot:scale-(--press-scale)"
            >
              {option.colors.map((color, i) => (
                <span
                  key={`${color}-${i}`}
                  className={cn(
                    "rounded-full border border-text/15",
                    option.colors.length > 1 ? "size-3" : "size-5",
                    i > 0 && "-ml-1",
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </span>
          </label>
        ))}
      </div>
      {selected && (
        <span aria-hidden="true" className="truncate text-small text-text-muted">
          {selected.label}
        </span>
      )}
    </fieldset>
  );
}
