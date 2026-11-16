import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Heading } from "./Heading";
import { Section } from "./Section";

type PageHeaderProps = {
  /** Zwei Zeilen mit festem Umbruch (oder eine) */
  heading: readonly string[];
  lead?: string;
  /** Starke Seiten setzen die Headline größer (text-display) */
  size?: "h1" | "display";
  /** Aktion oder Zusatz unter dem Lead */
  children?: ReactNode;
  /** Bild, Flasche oder Grafik rechts (Desktop) bzw. unter dem Text (mobil) */
  aside?: ReactNode;
  className?: string;
};

/** Gestaffelter Einstieg per CSS (ohne JS sichtbar, Reduced Motion: steht sofort) */
export const rise =
  "motion-safe:animate-rise motion-safe:[animation-delay:calc(var(--stagger)*var(--i,0))]";

export const riseIndex = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Headline-Zeilen, die beim Laden aus ihrer Maske aufsteigen, gestaffelt. Die Maske hat unten
 * ein Polster (--line-mask-pad), damit Unterlängen nicht abgeschnitten werden.
 * Ohne JS und bei Reduced Motion stehen die Zeilen sofort.
 */
export function MaskedLines({ lines, start = 0 }: { lines: readonly string[]; start?: number }) {
  return lines.map((line, i) => (
    <span key={line} className="-mb-(--line-mask-pad) block overflow-hidden pb-(--line-mask-pad)">
      <span
        className="block motion-safe:animate-line motion-safe:[animation-delay:calc(var(--stagger)*2*var(--i,0))]"
        style={riseIndex(start + i)}
      >
        {line}
      </span>
    </span>
  ));
}

/**
 * Seitenkopf der Unterseiten (docs/design.md → Bausteine): h1 zweizeilig, darunter der Lead.
 * Die Zeilen steigen aus ihrer Maske, danach kommen Lead und Aktion. Mit `aside` steht rechts
 * ein Bild oder eine Flasche, das weich aus der Mitte aufwächst.
 */
export function PageHeader({
  heading,
  lead,
  size = "h1",
  children,
  aside,
  className,
}: PageHeaderProps) {
  const title = (
    <Heading level={1} size={size}>
      <MaskedLines lines={heading} />
    </Heading>
  );
  const body = (lead || children) && (
    <div className="flex flex-col items-start gap-stack">
      {lead && (
        <p className={cn("max-w-prose text-lead text-text-muted", rise)} style={riseIndex(4)}>
          {lead}
        </p>
      )}
      {children && (
        <div className={rise} style={riseIndex(6)}>
          {children}
        </div>
      )}
    </div>
  );

  return (
    <Section flush className={cn("pt-page-top pb-stack", className)}>
      {aside ? (
        // Headline über die volle Breite (auch in Display-Größe ohne Umbruch), darunter Lead und Bild
        <div className="grid items-start gap-stack md:grid-cols-12 md:gap-x-gutter">
          <div className="md:col-span-12">{title}</div>
          <div className="md:col-span-6">{body}</div>
          <div className="motion-safe:animate-unveil motion-safe:[animation-delay:calc(var(--stagger)*3)] md:col-span-5 md:col-start-8">
            {aside}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-stack">
          {title}
          {body}
        </div>
      )}
    </Section>
  );
}
