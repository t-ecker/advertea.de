"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import { selectCartCount, useCart } from "@/lib/cart";
import { readSprings } from "@/lib/springs";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { nav } = ui;

const itemClass =
  "inline-flex min-h-12 items-center text-body font-medium transition-opacity duration-(--dur-fast) ease-out hover:opacity-60";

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
 * Navigation oben rechts, auf allen Seiten (kein Logo). Der Warenkorb erscheint nur mit Inhalt.
 * Mobil kommt später die Pille unten (docs/aufbau.md → Navigation).
 */
export function SiteNav() {
  const count = useCart(selectCartCount);
  const reduced = useReducedMotion();
  const [spring] = useState(readSprings);

  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex justify-end px-gutter pt-6">
      <nav aria-label={nav.label} className="flex items-center gap-8">
        {nav.links.map((link) => (
          <Link key={link.href} href={link.href} className={itemClass}>
            {link.label}
          </Link>
        ))}
        {/* TODO: öffnet später das Menü-Sheet (eigene Aufgabe) */}
        <button type="button" className={itemClass}>
          {nav.menu}
        </button>
        <AnimatePresence initial={false}>
          {count > 0 && (
            <motion.div
              key="cart"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", visualDuration: spring.ui, bounce: spring.bounce }
              }
            >
              <Link
                href={nav.cart.href}
                aria-label={nav.cart.label(count)}
                className="relative grid size-12 place-items-center rounded-full border border-text transition-[scale] duration-(--dur-fast) ease-out active:scale-(--press-scale)"
              >
                <CartIcon />
                <span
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
