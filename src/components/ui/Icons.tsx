import { cn } from "@/lib/cn";

type IconProps = { className?: string };

const base = "size-5 shrink-0";

/** Pfeil der Hauptaktion (wie auf der Startseite). */
export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn(base, className)} aria-hidden="true" fill="none">
      <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn(base, className)} aria-hidden="true" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function MinusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn(base, className)} aria-hidden="true" fill="none">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn(base, className)} aria-hidden="true" fill="none">
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn(base, className)} aria-hidden="true" fill="none">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}
