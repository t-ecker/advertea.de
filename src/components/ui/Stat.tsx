import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";
import { Rule } from "./Rule";

export const figureClass =
  "text-(length:--text-figure) leading-(--text-figure--line-height) font-bold " +
  "tracking-(--text-figure--letter-spacing) tabular-nums";

type StatProps = {
  value: ReactNode;
  label: string;
  /** Kleiner Zusatz unter der Beschriftung, z. B. „Beispielwert“ */
  note?: string;
  className?: string;
};

/** Kennzahl: Zahl groß, fett, tabular-nums, Beschriftung darunter (wie Warum Werbung). */
export function Stat({ value, label, note, className }: StatProps) {
  return (
    <div
      data-reveal
      className={cn("relative flex flex-col-reverse justify-end gap-2 pt-4", className)}
    >
      <Rule />
      <dt className="text-small text-text-muted">
        {label}
        {note && <span className="block">{note}</span>}
      </dt>
      <dd className={figureClass}>
        {typeof value === "string" ? <CountUp value={value} /> : value}
      </dd>
    </div>
  );
}
