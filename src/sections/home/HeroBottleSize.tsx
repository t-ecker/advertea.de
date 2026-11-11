"use client";

import { useEffect } from "react";

/** Erlaubter Bereich für ?bottle= (Anteil der Viewport-Breite) */
const MIN = 0.3;
const MAX = 1;

/**
 * Nur für Previews: ?bottle=0.6 setzt --hero-bottle-width auf 60vw (ohne Obergrenze), damit
 * Größen im Browser verglichen werden können. Auf der Produktions-Domain ohne Wirkung.
 */
export function HeroBottleSize() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") return;
    const value = Number.parseFloat(
      new URLSearchParams(window.location.search).get("bottle") ?? "",
    );
    if (!Number.isFinite(value) || value < MIN || value > MAX) return;
    const root = document.documentElement;
    root.style.setProperty("--hero-bottle-width", `${value * 100}vw`);
    return () => {
      root.style.removeProperty("--hero-bottle-width");
    };
  }, []);
  return null;
}
