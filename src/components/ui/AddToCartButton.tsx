"use client";

import { AnimatePresence, motion, type Transition } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { readSprings } from "@/lib/springs";
import { readDurationToken, readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";

const MotionLink = motion.create(Link);

type Phase = "idle" | "added" | "view";

type Labels = {
  add: string;
  added: string;
  view: { label: string; href: string };
};

type AddToCartButtonProps = {
  labels: Labels;
  onAdd: () => void;
  /** Liegt der Artikel schon im Warenkorb, steht gleich „Warenkorb ansehen“ da (ohne Animation) */
  inCart?: boolean;
  /** Farben, die nacheinander in den Button laufen (CSS-Werte, z. B. var(--flavor)) */
  fills: readonly string[];
  /** Wird aufgerufen, sobald der Button zu „Warenkorb ansehen“ wird */
  onView?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
};

function readMotion() {
  const spring = readSprings();
  if (typeof window === "undefined") {
    return {
      spring,
      base: 0.4,
      reduced: 0.2,
      stagger: 0.06,
      hold: 0.9,
      turn: 90,
      shift: 70,
      arrow: -60,
      radius: 999,
    };
  }
  return {
    spring,
    base: readDurationToken("--dur-base", 0.4),
    reduced: readDurationToken("--dur-reduced", 0.2),
    stagger: readDurationToken("--stagger", 0.06),
    hold: readDurationToken("--dur-added-hold", 0.9),
    turn: readNumberToken("--added-icon-turn", 90),
    shift: readNumberToken("--added-text-shift", 70),
    arrow: readNumberToken("--added-arrow-shift", -60),
    radius: readNumberToken("--radius-pill", 999),
  };
}

/**
 * „In den Warenkorb“ mit Bestätigung: Die Sortenfarbe läuft von links in den Button, das Plus
 * dreht sich weg und der Haken zeichnet sich, „Liegt im Warenkorb“ gleitet ein. Nach
 * --dur-added-hold wird der Button zu „Warenkorb ansehen“, die Farbe blendet aus, der Pfeil
 * rückt nach. „Warenkorb ansehen“ ist eine Nebenaktion: umrandet wie das Warenkorb-Icon in der
 * Navigation statt schwarz gefüllt. Ändert sich dabei die Breite (Produktseite), gleitet der Button per layout mit.
 * Reduced Motion: nur Überblendungen in --dur-reduced.
 */
export function AddToCartButton({
  labels,
  onAdd,
  inCart = false,
  fills,
  onView,
  disabled,
  ariaLabel,
  className,
}: AddToCartButtonProps) {
  const reduced = useReducedMotion();
  const [m] = useState(readMotion);
  const [phase, setPhase] = useState<Phase>("idle");
  const layoutId = useId();
  const timer = useRef<number | undefined>(undefined);
  const focusLink = useRef(false);
  const link = useRef<HTMLAnchorElement>(null);

  const shown: Phase = phase === "idle" && inCart ? "view" : phase;
  const fromAdded = phase === "view";
  const added = shown === "added";

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (shown === "view" && focusLink.current) {
      focusLink.current = false;
      link.current?.focus();
    }
  }, [shown]);

  const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (phase !== "idle") return;
    focusLink.current = event.currentTarget === document.activeElement;
    onAdd();
    setPhase("added");
    timer.current = window.setTimeout(() => {
      setPhase("view");
      onView?.();
    }, m.hold * 1000);
  };

  const spring: Transition = reduced
    ? { duration: m.reduced }
    : { type: "spring", visualDuration: m.spring.ui, bounce: m.spring.bounce };
  const fillSpring = (index: number): Transition =>
    reduced
      ? { duration: m.reduced }
      : { type: "spring", visualDuration: m.base, bounce: 0, delay: index * m.stagger * 2 };
  const textIn = { opacity: 0, y: `${m.shift}%` };
  const textOut = { opacity: 0, y: `-${m.shift}%` };
  const style = { borderRadius: m.radius };
  const lastFill = fills[fills.length - 1];

  const live = (
    <span aria-live="polite" className="sr-only">
      {shown === "idle" ? "" : labels.added}
    </span>
  );

  if (shown === "view") {
    return (
      <>
        <MotionLink
          ref={link}
          href={labels.view.href}
          layout={!reduced}
          layoutId={layoutId}
          transition={spring}
          style={style}
          className={buttonClass(
            "secondary",
            cn("overflow-hidden border-text whitespace-nowrap", className),
          )}
        >
          {fromAdded && lastFill && (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={reduced ? { duration: m.reduced } : { duration: m.base }}
              className="absolute inset-0"
              style={{ backgroundColor: lastFill }}
            />
          )}
          <motion.span
            layout={reduced ? false : "position"}
            initial={fromAdded ? textIn : false}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
            className="relative inline-flex items-center gap-2"
          >
            {labels.view.label}
            <motion.span
              initial={fromAdded ? { x: `${m.arrow}%`, opacity: 0 } : false}
              animate={{ x: 0, opacity: 1 }}
              transition={reduced ? spring : { ...spring, delay: m.stagger * 2 }}
              className="inline-flex"
            >
              <ArrowIcon />
            </motion.span>
          </motion.span>
        </MotionLink>
        {live}
      </>
    );
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={added ? undefined : ariaLabel}
        layout={!reduced}
        layoutId={layoutId}
        transition={spring}
        style={style}
        className={buttonClass("primary", cn("overflow-hidden whitespace-nowrap", className))}
      >
        {fills.map((color, index) => (
          <motion.span
            key={`${color}-${index}`}
            aria-hidden="true"
            initial={false}
            animate={reduced ? { opacity: added ? 1 : 0 } : { scaleX: added ? 1 : 0 }}
            transition={fillSpring(index)}
            className="absolute inset-0 origin-left"
            style={{ backgroundColor: color, scaleX: reduced ? 1 : 0, opacity: reduced ? 0 : 1 }}
          />
        ))}

        <motion.span
          layout={reduced ? false : "position"}
          transition={spring}
          className="relative inline-flex"
        >
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true" fill="none">
            <motion.path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              strokeWidth="1.75"
              initial={false}
              animate={
                added
                  ? { opacity: 0, rotate: m.turn, scale: reduced ? 1 : 0.4 }
                  : { opacity: 1, rotate: 0, scale: 1 }
              }
              transition={spring}
            />
            <motion.path
              d="m5 12.5 4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2"
              className="text-on-flavor"
              initial={false}
              animate={
                added ? { opacity: 1, pathLength: 1 } : { opacity: 0, pathLength: reduced ? 1 : 0 }
              }
              transition={
                reduced
                  ? { duration: m.reduced }
                  : { type: "spring", visualDuration: m.base, bounce: 0, delay: m.stagger * 2 }
              }
            />
          </svg>
        </motion.span>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={added ? "added" : "add"}
            layout={reduced ? false : "position"}
            initial={reduced ? { opacity: 0 } : textIn}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : textOut}
            transition={spring}
            className={cn("relative", added && "text-on-flavor")}
          >
            {added ? labels.added : labels.add}
          </motion.span>
        </AnimatePresence>
      </motion.button>
      {live}
    </>
  );
}
