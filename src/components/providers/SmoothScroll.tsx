"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis, { type VirtualScrollData } from "lenis";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

// Aktive Lenis-Instanz als kleiner externer Store, damit useLenis() neu rendert.
let current: Lenis | null = null;
const listeners = new Set<() => void>();

function setCurrent(next: Lenis | null) {
  current = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Filter für Scroll-Eingaben (Mausrad, Trackpad): gibt er false zurück, verwirft Lenis die Eingabe.
 * Für den weichen Halt der Startseite (HomeScroll). null = alles durchlassen.
 */
let inputFilter: ((data: VirtualScrollData) => boolean) | null = null;

export function setScrollInputFilter(filter: ((data: VirtualScrollData) => boolean) | null) {
  inputFilter = filter;
}

/** Lenis-Instanz für scrollTo o. Ä. null bei Reduced Motion und vor dem Mount. */
export function useLenis(): Lenis | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}

/**
 * Smooth Scroll mit Lenis, synchronisiert mit GSAP ScrollTrigger.
 * Lenis läuft im GSAP-Ticker, damit Scroll und Animationen im selben Frame rechnen.
 * Touch bleibt nativ (syncTouch: false). Bei Reduced Motion gibt es kein Lenis.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: readNumberToken("--scroll-lerp", 0.1),
      syncTouch: false,
      anchors: true,
      autoRaf: false,
      virtualScroll: (data) => inputFilter?.(data) ?? true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    setCurrent(lenis);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      setCurrent(null);
    };
  }, [reducedMotion]);

  return children;
}
