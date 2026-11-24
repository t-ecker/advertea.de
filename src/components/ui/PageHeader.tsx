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
  /**
   * Desktop: Bild nur so hoch wie Headline und Lead (statt eigenem Seitenverhältnis), der Kopf
   * wird dadurch flacher. Das Bild in `aside` füllt dann seine Zelle (absolute inset-0).
   */
  asideFit?: boolean;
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
        {line}{" "}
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
  asideFit = false,
  className,
}: PageHeaderProps) {
  const title = (
    <Heading level={1} size={aside ? "h1" : size}>
      <MaskedLines lines={heading} />
    </Heading>
  );
  const body = (lead || children) && (
    <div className="flex flex-col items-start gap-stack">
      {lead && (
        <p className={cn("max-w-lead text-lead text-text-muted", rise)} style={riseIndex(4)}>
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
        // Links Headline und Lead, rechts das Bild, beide oben bündig. Mobil steht das Bild darunter.
        // Headline mit Bild höchstens h1, sonst bricht sie in acht Spalten um. Ab lg ist die
        // Textspalte so breit wie die Headline, das Bild nimmt den ganzen Rest.
        <div
          className={cn(
            "grid gap-stack md:grid-cols-12 md:gap-x-gutter lg:grid-cols-[auto_minmax(0,1fr)]",
            asideFit ? "md:items-stretch" : "items-start",
          )}
        >
          <div className="flex flex-col gap-stack md:col-span-8 lg:col-auto">
            {title}
            {body}
          </div>
          <div
            className={cn(
              "motion-safe:animate-unveil motion-safe:[animation-delay:calc(var(--stagger)*3)] md:col-span-4 lg:col-auto",
              asideFit && "md:relative",
            )}
          >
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
