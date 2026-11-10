import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type SectionProps<T extends ElementType> = {
  as?: T;
  /** Volle Breite ohne Content-Container, z. B. für Scroll-Inszenierungen */
  bleed?: boolean;
  /** Ohne Sektions-Abstand oben/unten */
  flush?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Section<T extends ElementType = "section">({
  as,
  bleed = false,
  flush = false,
  className,
  children,
  ...rest
}: SectionProps<T>) {
  const Tag: ElementType = as ?? "section";

  return (
    <Tag className={cn(!flush && "py-section", "px-gutter", className)} {...rest}>
      {bleed ? children : <div className="mx-auto w-full max-w-content">{children}</div>}
    </Tag>
  );
}
