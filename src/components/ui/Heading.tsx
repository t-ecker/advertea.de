import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Level = 1 | 2 | 3 | 4;
type Size = "display" | "h1" | "h2" | "h3";

const sizeClass: Record<Size, string> = {
  display: "text-display font-bold",
  h1: "text-h1 font-bold",
  h2: "text-h2 font-bold",
  h3: "text-h3 font-medium",
};

const defaultSize: Record<Level, Size> = { 1: "h1", 2: "h2", 3: "h3", 4: "h3" };

type HeadingProps = {
  /** Semantische Ebene (h1–h4) */
  level?: Level;
  /** Optische Größe, unabhängig von der Ebene */
  size?: Size;
} & ComponentPropsWithoutRef<"h1">;

export function Heading({ level = 2, size, className, ...rest }: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cn(
        "font-display text-balance text-text",
        sizeClass[size ?? defaultSize[level]],
        className,
      )}
      {...rest}
    />
  );
}

/** Feste Umbrüche: eine Zeile pro Eintrag (Text als Array in src/content). */
export function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => (
    <span key={line} className="block">
      {line}
    </span>
  ));
}
