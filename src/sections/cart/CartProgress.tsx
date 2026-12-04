"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { packs, packsFor, packsLabel, shippingRule } from "@/content/bundles";
import { cart } from "@/content/shop";
import { readSprings } from "@/lib/springs";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { progress: copy } = cart.summary;
/** Kleinstes Pack (6): Schritt zum nächsten vollen Pack */
const step = packs[0]?.size ?? 6;

/** Ziel, Stand und Satz des Fortschritts */
function goalFor(count: number, loose: number, freeShipping: boolean) {
  // Mit Rabattcode ist der Versand schon kostenlos: dann nur noch bis zum nächsten vollen Pack
  if (!freeShipping && count < shippingRule.freeFrom) {
    const missing = shippingRule.freeFrom - count;
    return {
      value: count,
      goal: shippingRule.freeFrom,
      text: copy.shipping(missing, loose === count),
    };
  }
  const { rest } = packsFor(loose);
  if (loose > 0 && rest > 0) {
    const missing = step - rest;
    return {
      value: rest,
      goal: step,
      text: copy.pack(missing, packsLabel(packsFor(loose + missing).used)),
    };
  }
  return { value: 1, goal: 1, text: loose >= step ? copy.done : copy.doneShipping };
}

/**
 * Fortschritt über der Summe im Warenkorb: erst bis zum kostenlosen Versand (ab 6 Flaschen),
 * danach bis zum nächsten vollen Pack (content/bundles.ts). Nutzt den Effekt, dass man etwas
 * fast Fertiges gern fertig macht, ohne Druck: kein Countdown, keine Knappheit.
 * Mit Rabattcode (freeShipping) entfällt der Schritt bis zum kostenlosen Versand.
 * Der Balken wächst per scaleX mit der UI-Feder. Reduced Motion: springt ohne Bewegung.
 */
export function CartProgress({
  count,
  loose,
  freeShipping,
}: {
  count: number;
  loose: number;
  freeShipping: boolean;
}) {
  const reduced = useReducedMotion();
  const [spring] = useState(readSprings);
  const { value, goal, text } = goalFor(count, loose, freeShipping);

  return (
    <div className="flex flex-col gap-3">
      <p aria-live="polite" className="text-small font-medium text-balance">
        {text}
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={value}
        aria-valuetext={copy.label(value, goal)}
        aria-label={text}
        className="h-2 overflow-hidden rounded-pill bg-border"
      >
        <motion.div
          className="h-full origin-left rounded-pill bg-accent"
          initial={false}
          animate={{ scaleX: value / goal }}
          transition={
            reduced
              ? { duration: 0 }
              : { type: "spring", visualDuration: spring.ui, bounce: spring.bounce }
          }
        />
      </div>
    </div>
  );
}
