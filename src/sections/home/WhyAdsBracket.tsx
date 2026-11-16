"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState, type RefObject } from "react";
import { readNumberToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { poses } from "./poses";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = "(min-width: 48rem)";

/**
 * Standbild der Werbefläche (stills/ad-*.webp, 1440 × 1920), gemessen am Render:
 * Werbeblock von der Oberkante der nochmal.-Anzeige bis zur Unterkante der Restlos-Anzeige
 * (Prozent der Bildhöhe), linke Flaschenkante (Prozent der Bildbreite).
 * Bei einem neuen Render neu messen.
 */
const STILL = { width: 1440, height: 1920, adTop: 37.56, adBottom: 75.76, bottleLeft: 33.75 };

type Geometry = {
  width: number;
  height: number;
  /** Start an der gelben Fläche */
  start: { x: number; y: number };
  /** x, an dem die Linie nach unten knickt */
  knee: number;
  top: number;
  bottom: number;
  /** x der Klammer-Enden (an der Flasche) */
  right: number;
  depth: number;
};

/**
 * Lage der Bühnen-Flasche in Sektion 2, gerechnet statt gemessen: Bühnen-Box (klebt oben),
 * Standbild per contain darin, dann Pose „why“ (xPercent, scale um die Mitte). Die Flasche
 * schwebt dort nicht (HomeScroll, steady). Koordinaten relativ zum Container, der ebenfalls oben
 * klebt.
 */
function measure(
  container: HTMLElement,
  origin: HTMLElement,
  figures: HTMLElement,
): Geometry | null {
  const stage = document.querySelector<HTMLElement>("[data-stage-box]");
  if (!stage) return null;
  const c = container.getBoundingClientRect();
  const o = origin.getBoundingClientRect();
  const f = figures.getBoundingClientRect();
  const box = stage.getBoundingClientRect();
  const style = getComputedStyle(stage);
  const pl = Number.parseFloat(style.paddingLeft);
  const pr = Number.parseFloat(style.paddingRight);
  const pt = Number.parseFloat(style.paddingTop);
  const pb = Number.parseFloat(style.paddingBottom);

  const w = box.width - pl - pr;
  const h = box.height - pt - pb;
  const x0 = box.left - c.left + pl;
  const y0 = pt;
  const pose = poses(true, 0, 0).why;
  const k = Math.min(w / STILL.width, h / STILL.height);
  const dx = x0 + (w - STILL.width * k) / 2;
  const dy = y0 + (h - STILL.height * k) / 2;
  const cx = x0 + w / 2;
  const cy = y0 + h / 2;
  const tx = (pose.x / 100) * w;
  const X = (u: number) => cx + (dx + u * k - cx) * pose.scale + tx;
  const Y = (v: number) => cy + (dy + v * k - cy) * pose.scale;
  const stillWidth = STILL.width * k * pose.scale;
  const gap = (readNumberToken("--why-bracket-gap", 1.6) / 100) * stillWidth;

  return {
    width: c.width,
    height: c.height,
    start: { x: o.left - c.left, y: o.top - c.top },
    knee: f.right - c.left,
    top: Y((STILL.adTop / 100) * STILL.height),
    bottom: Y((STILL.adBottom / 100) * STILL.height),
    right: X((STILL.bottleLeft / 100) * STILL.width) - gap,
    depth: (readNumberToken("--why-bracket-depth", 2.6) / 100) * stillWidth,
  };
}

const round = (g: Geometry) =>
  JSON.stringify(g, (_k, v) => (typeof v === "number" ? Math.round(v) : v));

type WhyAdsBracketProps = {
  container: RefObject<HTMLElement | null>;
  /** Punkt an der Außenkante der gelben Fläche im Diagramm */
  origin: RefObject<HTMLElement | null>;
  /** Zahlenspalte neben dem Diagramm: An ihrer rechten Kante knickt die Linie */
  figures: RefObject<HTMLElement | null>;
};

/**
 * Sektion 2 (Desktop): geschweifte Klammer am Werbeblock der Flasche und Linie von der gelben
 * Fläche im Diagramm: waagerecht, an der Zahlenspalte nach unten, dann zur Klammerspitze.
 * Steht ohne Animation fertig da: Das Zeichnen beim Feststehen der Sektion wirkte ruckelig
 * (entfernt am 16.11.2026). Gemessen wird bei Laden, Größenänderung und nach dem Laden der Schrift.
 */
export function WhyAdsBracket({ container, origin, figures }: WhyAdsBracketProps) {
  const desktop = useMediaQuery(DESKTOP);
  const [geo, setGeo] = useState<Geometry | null>(null);

  // Messen bei Laden, Größenänderung (ScrollTrigger-Refresh) und nach dem Laden der Schrift
  useEffect(() => {
    if (!desktop) return;
    let last = "";
    const update = () => {
      const c = container.current;
      const o = origin.current;
      const f = figures.current;
      const next = c && o && f ? measure(c, o, f) : null;
      const key = next ? round(next) : "";
      if (key === last) return;
      last = key;
      setGeo(next);
    };
    update();
    void document.fonts.ready.then(update);
    ScrollTrigger.addEventListener("refresh", update);
    return () => ScrollTrigger.removeEventListener("refresh", update);
  }, [desktop, container, origin, figures]);

  if (!desktop || !geo) return null;

  const { top, bottom, right, depth, start, knee } = geo;
  const mid = (top + bottom) / 2;
  const tip = right - depth;
  const stem = right - depth / 2;
  const r = Math.min(depth / 2, (bottom - top) / 4);
  const brace = [
    `M${right},${top}`,
    `Q${stem},${top} ${stem},${top + r}`,
    `L${stem},${mid - r}`,
    `Q${stem},${mid} ${tip},${mid}`,
    `Q${stem},${mid} ${stem},${mid + r}`,
    `L${stem},${bottom - r}`,
    `Q${stem},${bottom} ${right},${bottom}`,
  ].join(" ");
  const run = `M${start.x},${start.y} H${knee} V${mid} H${tip}`;

  return (
    <svg
      aria-hidden="true"
      width={geo.width}
      height={geo.height}
      className="pointer-events-none absolute inset-0 overflow-visible text-text"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      style={{ strokeWidth: "var(--rule-width)" }}
    >
      <path d={run} strokeLinecap="butt" />
      <path d={brace} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
