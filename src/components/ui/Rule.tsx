import { cn } from "@/lib/cn";

/**
 * Tinten-Linie über einem Listenpunkt (Ersatz für border-t border-text), die sich in einem
 * <Reveal> von links zeichnet (data-rule). Der Punkt braucht `relative` und Abstand oben.
 * Ohne JS und bei Reduced Motion steht sie sofort.
 */
export function Rule({ muted = false, className }: { muted?: boolean; className?: string }) {
  return (
    <span
      data-rule
      aria-hidden="true"
      className={cn(
        "absolute inset-x-0 top-0 h-px origin-left",
        muted ? "bg-border" : "bg-text",
        className,
      )}
    />
  );
}
