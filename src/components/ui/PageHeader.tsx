import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Heading, Lines } from "./Heading";
import { Section } from "./Section";

type PageHeaderProps = {
  /** Zwei Zeilen mit festem Umbruch (oder eine) */
  heading: readonly string[];
  lead?: string;
  /** Starke Seiten setzen die Headline größer (text-display) */
  size?: "h1" | "display";
  /** Aktion oder Zusatz unter dem Lead */
  children?: ReactNode;
  className?: string;
};

/** Gestaffelter Einstieg per CSS (ohne JS sichtbar, Reduced Motion: steht sofort) */
export const rise =
  "motion-safe:animate-rise motion-safe:[animation-delay:calc(var(--stagger)*var(--i,0))]";

export const riseIndex = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Seitenkopf der Unterseiten (docs/design.md → Bausteine): h1 zweizeilig, darunter der Lead.
 * Oben Platz für Logo und Navigation. Steigt beim Laden einmal auf.
 */
export function PageHeader({ heading, lead, size = "h1", children, className }: PageHeaderProps) {
  return (
    <Section flush className={cn("pt-page-top pb-stack", className)}>
      <div className="flex flex-col items-start gap-stack">
        <Heading level={1} size={size} className={rise}>
          <Lines lines={heading} />
        </Heading>
        {lead && (
          <p className={cn("max-w-prose text-lead text-text-muted", rise)} style={riseIndex(2)}>
            {lead}
          </p>
        )}
        {children && (
          <div className={rise} style={riseIndex(4)}>
            {children}
          </div>
        )}
      </div>
    </Section>
  );
}
