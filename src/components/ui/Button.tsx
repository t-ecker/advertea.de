import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent" | "flavor" | "onPhoto" | "light";

const variantClass: Record<Variant, string> = {
  primary: "bg-text text-bg",
  secondary: "border border-border bg-surface text-text",
  accent: "bg-accent text-on-accent",
  // Etikettfarbe der Sorte: Eltern-Element setzt --flavor
  flavor: "bg-(--flavor) text-on-flavor",
  onPhoto: "border border-on-photo/40 text-on-photo",
  light: "bg-on-photo text-text",
};

// Animiert werden nur scale (Transform) und opacity. Feedback schon beim Drücken (active).
// Hover: heller Schleier über dem Button (after), der Button selbst bleibt deckend. Sonst schiene
// der Cursor-Kreis, der hinter den Inhalten liegt, durch den Button.
export const hoverVeil =
  "relative isolate after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] " +
  "after:bg-bg after:opacity-0 after:transition-opacity after:duration-(--dur-fast) " +
  "hover:after:opacity-(--hover-veil)";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-6 text-body font-medium " +
  "select-none transition-[scale,opacity] duration-(--dur-fast) ease-out " +
  `${hoverVeil} active:scale-(--press-scale) ` +
  "disabled:pointer-events-none disabled:opacity-40";

/** Klassen eines Buttons, für Elemente, die selbst animieren (z. B. AddToCartButton) */
export const buttonClass = (variant: Variant = "primary", className?: string) =>
  cn(base, variantClass[variant], className);

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const classes = buttonClass(variant, className);

  if (props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, ...linkProps } = props;
    return (
      <Link className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, type = "button", ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
