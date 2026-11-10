import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent" | "onPhoto" | "light";

const variantClass: Record<Variant, string> = {
  primary: "bg-text text-bg",
  secondary: "border border-border bg-surface text-text",
  accent: "bg-accent text-on-accent",
  onPhoto: "border border-on-photo/40 text-on-photo",
  light: "bg-on-photo text-text",
};

// Animiert werden nur scale (Transform) und opacity. Feedback schon beim Drücken (active).
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-6 text-body font-medium " +
  "select-none transition-[scale,opacity] duration-(--dur-fast) ease-out " +
  "hover:opacity-85 active:scale-(--press-scale) " +
  "disabled:pointer-events-none disabled:opacity-40";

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
  const classes = cn(base, variantClass[variant], className);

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
