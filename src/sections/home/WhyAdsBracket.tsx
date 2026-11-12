"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { poses } from "./poses";
import { LINE_AT } from "./WhyAdsChart";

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
  section: RefObject<HTMLElement | null>;
  container: RefObject<HTMLElement | null>;
  /** Punkt an der Außenkante der gelben Fläche im Diagramm */
  origin: RefObject<HTMLElement | null>;
  /** Zahlenspalte neben dem Diagramm: An ihrer rechten Kante knickt die Linie */
  figures: RefObject<HTMLElement | null>;
};

/**
 * Sektion 2 (Desktop): geschweifte Klammer am Werbeblock der Flasche und Linie von der gelben
 * Fläche im Diagramm: waagerecht, an der Zahlenspalte nach unten, dann zur Klammerspitze. Sobald
 * die Sektion feststeht, zeichnet sich in --dur-draw erst die Linie, dann die Klammer von der Spitze
 * nach oben und unten. Beim ersten Mal wartet das, bis das Diagramm (WhyAdsChart) die gelbe Fläche
 * aufgebaut hat. Verlässt man die Sektion (in beide Richtungen), zieht sich alles in --dur-erase
 * zurück. Zeitgesteuert, nicht an den Scroll gekoppelt.
 * Linie per stroke-dashoffset, Klammer per scale über eine Maske. Reduced Motion: sofort komplett.
 */
export function WhyAdsBracket({ section, container, origin, figures }: WhyAdsBracketProps) {
  const desktop = useMediaQuery(DESKTOP);
  const reduced = useReducedMotion();
  const [geo, setGeo] = useState<Geometry | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  // useId enthält Doppelpunkte, die in url(#…) nicht zuverlässig funktionieren
  const maskId = `why-brace-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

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

  useEffect(() => {
    const el = svg.current;
    const trigger = section.current;
    if (!el || !trigger || !geo || reduced) return;
    const q = gsap.utils.selector(el);
    const mid = (geo.top + geo.bottom) / 2;
    // Drehpunkte als feste SVG-Koordinaten: Elemente in <mask> haben keine messbare Box,
    // ein Prozent-Origin würde dort an der Oberkante landen

    let tween: gsap.core.Tween | null = null;
    const ctx = gsap.context(() => {
      // Drehpunkte vorab setzen, ohne smoothOrigin: Sonst gleicht GSAP den Wechsel des
      // Drehpunkts mit einer Verschiebung aus, und die Klammer endet verschoben (unten fehlt)
      const origin = (target: string, svgOrigin: string) =>
        gsap.set(q(target), { svgOrigin, smoothOrigin: false });
      origin("[data-open]", `${geo.right} ${mid}`);

      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "none" } })
        .fromTo(q("[data-run]"), { strokeDashoffset: 1 }, { strokeDashoffset: 1e-4, duration: 0.6 })
        .fromTo(q("[data-open]"), { scaleY: 0 }, { scaleY: 1, duration: 0.4 });

      // Zeichnen, solange die Sektion feststeht (von --why-stick bis die Sektion unten endet),
      // in beide Scrollrichtungen. Beim Verlassen zieht sich alles schnell zurück
      const ease = easeFromToken("--ease-in-out");
      // Beim ersten Zeichnen auf das Diagramm warten (gleicher Auslöser wie WhyAdsChart)
      let first = true;
      const toggle = (on: boolean) => {
        tween?.kill();
        tween = gsap.to(tl, {
          progress: on ? 1 : 0,
          duration: readDurationToken(on ? "--dur-draw" : "--dur-erase", on ? 1.2 : 0.5),
          delay: on && first ? LINE_AT * readDurationToken("--dur-chart", 2.6) : 0,
          ease,
        });
        if (on) first = false;
      };
      const stick = readNumberToken("--why-stick", 0);
      const active = ScrollTrigger.create({
        trigger,
        // Knapp vor dem Feststehen, damit es sicher auslöst, wenn man genau dort anhält
        start: `top ${stick + 1}%`,
        end: "bottom bottom",
        onToggle: (self) => toggle(self.isActive),
      });
      // Nach Größenänderung oder beim Laden mitten in der Sektion: sofort im richtigen Zustand
      tl.progress(active.isActive ? 1 : 0);
      if (active.isActive) first = false;
    }, el);

    return () => {
      tween?.kill();
      ctx.revert();
    };
  }, [geo, reduced, section]);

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
  const pad = depth;

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      width={geo.width}
      height={geo.height}
      className="pointer-events-none absolute inset-0 overflow-visible text-text"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      style={{ strokeWidth: "var(--rule-width)" }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <rect
            data-open
            x={tip - pad}
            y={top - pad}
            width={depth + pad * 2}
            height={bottom - top + pad * 2}
            fill="white"
            stroke="none"
          />
        </mask>
      </defs>
      <path data-run d={run} pathLength={1} strokeDasharray="1" strokeLinecap="butt" />
      <path d={brace} mask={`url(#${maskId})`} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
