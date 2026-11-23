"use client";

import { AnimatePresence, animate, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { hoverVeil } from "@/components/ui/Button";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { selectCartCount, useCart, useCartReady } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { readSprings } from "@/lib/springs";
import { readDurationToken, readEaseToken, readNumberToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { nav } = ui;

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const textLink =
  "inline-flex min-h-11 items-center px-2 text-body font-medium underline-offset-6 " +
  "transition-opacity duration-(--dur-fast) ease-out hover:opacity-60 " +
  "aria-[current=page]:underline md:px-0";

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
      <path
        d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L20 8H6.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="19.5" r="1.25" fill="currentColor" />
      <circle cx="16.5" cy="19.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

/**
 * Navigation auf allen Seiten (docs/aufbau.md → Navigation).
 * Mobil: schwebende Pille unten mittig. Ab md: oben rechts, bündig mit --spacing-gutter.
 * Logo oben links nur auf Unterseiten; auf der Startseite übernimmt die Flasche diese Rolle.
 * Warenkorb erst ab 1 Artikel im DOM. Kommt etwas dazu, hüpft der Zähler einmal (nicht beim
 * Lesen aus dem localStorage). Reduced Motion: Einblenden nur über Opacity, kein Hüpfen.
 * Mobil steht der Warenkorb als eigener runder Knopf rechts neben der Pille (wie das Schließen-X
 * neben einem Suchfeld bei Apple): Er löst sich aus der Pille, die Pille gleitet zur Seite, beide
 * zusammen bleiben mittig. Ohne Warenkorb steht die Pille allein in der Mitte.
 */
export function SiteNav() {
  const pathname = usePathname();
  const count = useCart(selectCartCount);
  const reduced = useReducedMotion();
  const [spring] = useState(readSprings);

  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);

  const ready = useCartReady();
  const badge = useRef<HTMLSpanElement>(null);
  const previous = useRef({ count, ready });

  useEffect(() => {
    const before = previous.current;
    previous.current = { count, ready };
    if (!ready || !before.ready || count <= before.count || !badge.current) return;
    const bump = readNumberToken("--cart-bump-scale", 1.35);
    if (bump === 1) return;
    void animate(
      badge.current,
      { scale: [1, bump, 1] },
      {
        duration: readDurationToken("--dur-base", 0.4),
        delay: readDurationToken("--cart-bump-delay", 0.25),
        ease: readEaseToken("--ease-out", [0.22, 1, 0.36, 1]),
      },
    );
  }, [count, ready]);

  const desktop = useMediaQuery("(min-width: 48rem)");
  const [detach] = useState(() => readNumberToken("--nav-cart-detach", -24));
  // Mobil kommt der Knopf aus der Pille heraus (von links), Desktop wächst er an Ort und Stelle
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, x: desktop ? 0 : detach };
  const shown = reduced ? { opacity: 1 } : { opacity: 1, scale: 1, x: 0 };
  const transition = reduced
    ? { duration: spring.ui }
    : { type: "spring" as const, visualDuration: spring.ui, bounce: spring.bounce };

  return (
    <header>
      {pathname !== "/" && (
        <Link
          href="/"
          aria-label={nav.logoLabel}
          className="absolute top-0 left-gutter z-20 inline-flex min-h-11 items-center pt-6 text-body font-bold tracking-wide md:min-h-12"
        >
          {site.logo}
        </Link>
      )}
      <nav
        aria-label={nav.label}
        className={cn(
          "fixed bottom-(--nav-pill-bottom) left-1/2 z-20 flex -translate-x-1/2 items-center gap-2",
          "md:absolute md:top-6 md:right-gutter md:bottom-auto md:left-auto md:translate-x-0 md:gap-8",
        )}
      >
        {/* Pille (mobil). Ab md lösen sich Pille und Knopf auf (contents), alles steht in einer Reihe */}
        <motion.div
          layout={!desktop && !reduced}
          transition={transition}
          className="flex items-center gap-1 rounded-pill border border-border bg-surface p-1.5 pl-3 md:contents"
        >
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={cn(textLink, "whitespace-nowrap")}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={nav.shop.href}
            aria-current={isActive(pathname, nav.shop.href) ? "page" : undefined}
            className={cn(
              hoverVeil,
              "ml-1 inline-flex min-h-11 items-center rounded-pill bg-text px-5 text-body font-medium text-bg transition-[scale,opacity] duration-(--dur-fast) ease-out active:scale-(--press-scale) md:ml-0 md:min-h-12 md:px-6",
            )}
          >
            {nav.shop.label}
          </Link>
        </motion.div>
        <AnimatePresence initial={false}>
          {count > 0 && (
            <motion.div
              key="cart"
              initial={hidden}
              animate={shown}
              exit={hidden}
              transition={transition}
              className="rounded-full border border-border bg-surface p-1.5 md:-ml-5 md:border-0 md:bg-transparent md:p-0"
            >
              <Link
                href={nav.cart.href}
                aria-label={nav.cart.label(count)}
                aria-current={isActive(pathname, nav.cart.href) ? "page" : undefined}
                className="relative grid size-11 place-items-center rounded-full border border-text transition-[scale] duration-(--dur-fast) ease-out active:scale-(--press-scale) md:size-12"
              >
                <CartIcon />
                <span
                  ref={badge}
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-pill bg-accent px-1.5 text-small font-bold text-on-accent tabular-nums"
                >
                  {count}
                </span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
