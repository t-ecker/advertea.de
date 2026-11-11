"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken, readToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { poses } from "./poses";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP = "(min-width: 48rem)";

/**
 * Standbild der Werbefläche (stills/ad-*.webp, 1440 × 1920), gemessen am Render:
 * Werbeblock von der Oberkante der NABE-Anzeige bis zur Unterkante der Kante-Anzeige
 * (Prozent der Bildhöhe), linke Flaschenkante (Prozent der Bildbreite).
 * Bei einem neuen Render neu messen.
 */
const STILL = { width: 1440, height: 1920, adTop: 37.85, adBottom: 75.79, bottleLeft: 33.65 };

type Geometry = {
  width: number;
  height: number;
  dot: { x: number; y: number; r: number };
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
  anchor: HTMLElement,
  amount: HTMLElement,
): Geometry | null {
  const stage = document.querySelector<HTMLElement>("[data-stage-box]");
  if (!stage) return null;
  const c = container.getBoundingClientRect();
  const a = anchor.getBoundingClientRect();
  const m = amount.getBoundingClientRect();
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
    // Punkt mittig unter dem Betrag, in der Höhe des Platzhalters unter der Beschriftung
    dot: { x: m.left - c.left + m.width / 2, y: a.top - c.top + a.height / 2, r: a.width / 2 },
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
  /** Unsichtbarer Platzhalter in Punktgröße unter der Beschriftung des Werbebetrags */
  anchor: RefObject<HTMLElement | null>;
  /** Der Werbebetrag (1,20 €): Der Punkt sitzt mittig darunter */
  amount: RefObject<HTMLElement | null>;
  /** Textblock links. Wird bei Bedarf leicht angehoben, damit die Linie zum Punkt hochgeht */
  content: RefObject<HTMLElement | null>;
};

/** Länge-Token (rem oder px) in Pixel */
function readLength(name: `--${string}`, fallback: number) {
  const raw = readToken(name);
  const value = Number.parseFloat(raw);
  if (!Number.isFinite(value)) return fallback;
  if (!raw.endsWith("rem")) return value;
  return value * Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
}

/**
 * Sektion 2 (Desktop): geschweifte Klammer am Werbeblock der Flasche und Linie bis unter den
 * Werbebetrag, als ein SVG. Sobald die Sektion feststeht (nach der turn-ad-Drehung), zeichnet sich
 * in --dur-draw erst die Linie vom Punkt bis zur Klammerspitze, dann die Klammer von der Spitze
 * nach oben und unten. Verlässt man die Sektion (in beide Richtungen), zieht sich alles in
 * --dur-erase zurück. Zeitgesteuert, nicht an den Scroll gekoppelt.
 * Die Linie liegt auf Höhe der Klammerspitze und geht am Ende um --why-line-rise hoch zum Punkt.
 * Liegt der Punkt dafür zu tief, hebt sich der Textblock entsprechend an.
 * Gezeichnet wird nur per transform (scale), die Klammer über eine Maske.
 * Reduced Motion: sofort komplett.
 */
export function WhyAdsBracket({ section, container, anchor, amount, content }: WhyAdsBracketProps) {
  const desktop = useMediaQuery(DESKTOP);
  const reduced = useReducedMotion();
  const [geo, setGeo] = useState<Geometry | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const lift = useRef(0);
  // useId enthält Doppelpunkte, die in url(#…) nicht zuverlässig funktionieren
  const maskId = `why-brace-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  // Messen bei Laden, Größenänderung (ScrollTrigger-Refresh) und nach dem Laden der Schrift
  useEffect(() => {
    const block = content.current;
    if (!desktop) {
      if (block) gsap.set(block, { clearProps: "transform" });
      lift.current = 0;
      return;
    }
    let last = "";
    const update = () => {
      const c = container.current;
      const a = anchor.current;
      const m = amount.current;
      const next = c && a && m ? measure(c, a, m) : null;
      if (next && block) {
        // Punkt ohne Anhebung, dann so weit anheben, dass er --why-line-rise über der Linie liegt
        const natural = next.dot.y + lift.current;
        const line = (next.top + next.bottom) / 2 - readLength("--why-line-rise", 24);
        lift.current = Math.max(0, natural - line);
        gsap.set(block, { y: -lift.current });
        next.dot.y = natural - lift.current;
      }
      const key = next ? round(next) : "";
      if (key === last) return;
      last = key;
      setGeo(next);
    };
    update();
    void document.fonts.ready.then(update);
    ScrollTrigger.addEventListener("refresh", update);
    return () => ScrollTrigger.removeEventListener("refresh", update);
  }, [desktop, container, anchor, amount, content]);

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
      origin("[data-rise]", `${geo.dot.x} ${geo.dot.y}`);
      origin("[data-run]", `${geo.dot.x} ${mid}`);
      origin("[data-open]", `${geo.right} ${mid}`);

      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "none" } })
        .fromTo(q("[data-dot]"), { opacity: 0 }, { opacity: 1, duration: 0.08 })
        .fromTo(q("[data-rise]"), { scaleY: 0 }, { scaleY: 1, duration: 0.1 })
        .fromTo(q("[data-run]"), { scaleX: 0 }, { scaleX: 1, duration: 0.47 })
        .fromTo(q("[data-open]"), { scaleY: 0 }, { scaleY: 1, duration: 0.35 });

      // Zeichnen, solange die Sektion feststeht (von --why-stick bis die Sektion unten endet),
      // in beide Scrollrichtungen. Beim Verlassen zieht sich alles schnell zurück
      const ease = easeFromToken("--ease-in-out");
      const toggle = (on: boolean) => {
        tween?.kill();
        tween = gsap.to(tl, {
          progress: on ? 1 : 0,
          duration: readDurationToken(on ? "--dur-draw" : "--dur-erase", on ? 1.2 : 0.5),
          ease,
        });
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
    }, el);

    return () => {
      tween?.kill();
      ctx.revert();
    };
  }, [geo, reduced, section]);

  if (!desktop || !geo) return null;

  const { top, bottom, right, depth, dot } = geo;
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
      <circle data-dot cx={dot.x} cy={dot.y} r={dot.r} fill="currentColor" stroke="none" />
      <line data-rise x1={dot.x} y1={dot.y} x2={dot.x} y2={mid} vectorEffect="non-scaling-stroke" />
      <line data-run x1={dot.x} y1={mid} x2={tip} y2={mid} vectorEffect="non-scaling-stroke" />
      <path d={brace} mask={`url(#${maskId})`} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
