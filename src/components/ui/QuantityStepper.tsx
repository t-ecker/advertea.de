"use client";

import { cn } from "@/lib/cn";
import { MinusIcon, PlusIcon } from "./Icons";

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max: number;
  step?: number;
  labels: { group: string; less: string; more: string };
  /** Anzeige des Werts, z. B. mit Tausenderpunkt */
  format?: (value: number) => string;
  className?: string;
};

const button =
  "grid size-11 place-items-center rounded-full transition-[scale,opacity] duration-(--dur-fast) " +
  "ease-out hover:opacity-60 active:scale-(--press-scale) disabled:pointer-events-none disabled:opacity-30";

/** Menge wählen: Minus, Zahl, Plus in einer Pille. Tastflächen 44 px. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  step = 1,
  labels,
  format,
  className,
}: QuantityStepperProps) {
  return (
    <div
      role="group"
      aria-label={labels.group}
      className={cn("inline-flex items-center rounded-pill border border-border", className)}
    >
      <button
        type="button"
        aria-label={labels.less}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - step))}
        className={button}
      >
        <MinusIcon />
      </button>
      <output
        aria-live="polite"
        className="min-w-8 px-1 text-center text-body font-bold tabular-nums"
      >
        {format ? format(value) : value}
      </output>
      <button
        type="button"
        aria-label={labels.more}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
        className={button}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
