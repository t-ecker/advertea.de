"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { TiltBottle } from "@/components/ui/TiltCard";
import { home } from "@/content/home";
import { readSprings } from "@/lib/springs";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { bottleAlt } from "@/content/images";
import bottle from "../../../public/bottle/stills/hero-liegend.png";

const { hero } = home;
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * Die liegende Flasche im Hero, eigene Ebene (data-hero-bottle) für den späteren Scroll-Übergang.
 * Sie ist der CTA: ein Link in den Shop. Mit Maus ersetzt ein Kreis „Zum Shop“ den Cursor und
 * folgt ihm mit einer Feder ohne Nachschwingen. Touch: kein Kreis. Reduced Motion: Kreis folgt
 * direkt, ohne Feder und ohne Skalieren.
 */
export function HeroBottle({ className }: { className?: string }) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const [spring] = useState(readSprings);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const options = { visualDuration: spring.follow, bounce: spring.bounce };
  const springX = useSpring(x, options);
  const springY = useSpring(y, options);

  const place = (event: PointerEvent<HTMLAnchorElement>, jump: boolean) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
    // Beim Hereinfahren direkt an der Maus starten, nicht aus der Ecke heranfliegen
    if (jump) {
      springX.jump(x.get());
      springY.jump(y.get());
    }
  };

  const showCursor = fine && hovered;
  const scale = showCursor ? (pressed ? spring.press : 1) : 0;

  return (
    <div data-hero-bottle className={className}>
      <Link
        href={hero.bottle.href}
        aria-label={hero.bottle.label}
        className="relative block rounded-lg [@media(hover:hover)_and_(pointer:fine)]:cursor-none"
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          place(event, true);
          setHovered(true);
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") place(event, false);
        }}
        onPointerLeave={() => {
          setHovered(false);
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
      >
        {/* Schatten hinter dem Bild: Umgebung (breit, sehr weich) und Kontakt (schmal, dunkler),
            Mitte jeweils an der Unterkante der Flasche */}
        <span data-hero-shadows aria-hidden="true" className="absolute inset-0">
          <span
            aria-hidden="true"
            className="absolute top-full left-1/2 aspect-(--hero-shadow-ambient-ratio) w-(--hero-shadow-ambient-width) -translate-1/2 bg-[radial-gradient(closest-side,var(--color-text),transparent)] opacity-(--hero-shadow-ambient-opacity) blur-(--hero-shadow-ambient-blur)"
          />
          <span
            aria-hidden="true"
            className="absolute top-full left-1/2 aspect-(--hero-shadow-contact-ratio) w-(--hero-shadow-contact-width) -translate-1/2 bg-[radial-gradient(closest-side,var(--color-text),transparent)] opacity-(--hero-shadow-contact-opacity) blur-(--hero-shadow-contact-blur)"
          />
        </span>
        {/* Minimaler Maus-Effekt (liegende Flasche: Drehpunkt in der Mitte, halbe Stärke) */}
        <TiltBottle origin="50% 50%" strength={0.5} className="relative">
          <Image
            data-hero-image
            src={bottle}
            alt={bottleAlt.heroLying}
            preload
            fetchPriority="high"
            sizes="88vw"
            className="relative h-auto w-full select-none"
            draggable={false}
          />
        </TiltBottle>
        {fine && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0"
            style={{ x: reduced ? x : springX, y: reduced ? y : springY }}
          >
            <motion.span
              className="absolute grid size-(--cursor-label-size) -translate-1/2 place-items-center rounded-full bg-text text-body font-medium text-bg"
              initial={false}
              animate={{
                scale: reduced ? (showCursor ? 1 : 0) : scale,
                opacity: showCursor ? 1 : 0,
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", visualDuration: spring.ui, bounce: spring.bounce }
              }
            >
              {hero.bottle.label}
            </motion.span>
          </motion.span>
        )}
      </Link>
    </div>
  );
}
