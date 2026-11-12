"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from "react";
import { home } from "@/content/home";
import { priceChart as chart, type PriceSegment } from "@/content/priceChart";
import { cn } from "@/lib/cn";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

const { chart: copy } = home.whyAds;
const { cx, cy, inner, outer, adOuter, view } = chart;

/**
 * Ablauf im Mockup-Takt (Sekunden von 2,6). Gestreckt auf --dur-chart.
 * LINE_AT: ab hier zeichnet sich die Linie zur Klammer (WhyAdsBracket wartet beim ersten Mal so lange)
 */
const BASE = 2.6;
const T = {
  sweep: [0.1, 1.2],
  center: [0.6, 0.3],
  ad: [1.35, 0.6],
  count: [1.6, 0.5],
  you: [2.1, 0.4],
} as const;
export const LINE_AT = 1.95 / BASE;
const LEADER = 0.2;

/** Ende jedes Segments in Grad, aufsteigend ab startDeg */
const ends = chart.segments.reduce<number[]>((acc, s) => {
  acc.push((acc.at(-1) ?? chart.startDeg) + (s.share / 100) * 360);
  return acc;
}, []);
const starts = [chart.startDeg, ...ends.slice(0, -1)];
const adHalf = (chart.ad.share / 100) * 180;

const rad = (deg: number) => (deg * Math.PI) / 180;
const point = (r: number, deg: number) =>
  `${(cx + r * Math.cos(rad(deg))).toFixed(2)} ${(cy + r * Math.sin(rad(deg))).toFixed(2)}`;

/** Ringsegment als Pfad (Winkel in Grad, im Uhrzeigersinn) */
function arc(r0: number, r1: number, a0: number, a1: number) {
  if (a1 - a0 < 0.01) return "";
  const large = a1 - a0 > 180 ? 1 : 0;
  return [
    `M${point(r1, a0)}`,
    `A${r1} ${r1} 0 ${large} 1 ${point(r1, a1)}`,
    `L${point(r0, a1)}`,
    `A${r0} ${r0} 0 ${large} 0 ${point(r0, a0)}`,
    "Z",
  ].join(" ");
}

/** Fuge als Linie über den Ring hinaus, damit die Kanten sauber sind */
const joint = (deg: number) => ({
  x1: (cx + (inner - 1) * Math.cos(rad(deg))).toFixed(2),
  y1: (cy + (inner - 1) * Math.sin(rad(deg))).toFixed(2),
  x2: (cx + (outer + 1) * Math.cos(rad(deg))).toFixed(2),
  y2: (cy + (outer + 1) * Math.sin(rad(deg))).toFixed(2),
});
// Fugen: Anfang jedes Segments, die erste (Herstellung → Handel) schließt den Ring
const joints = [...starts.slice(1), ends.at(-1) ?? 0];

/** Prozent der Diagramm-Box für einen Punkt im Mockup */
const px = (x: number) => `${(((x - view.x) / view.width) * 100).toFixed(3)}%`;
const py = (y: number) => `${(((y - view.y) / view.height) * 100).toFixed(3)}%`;

function labelStyle({ labelBox }: PriceSegment): CSSProperties {
  return labelBox.align === "right"
    ? {
        right: `${(((view.x + view.width - labelBox.x) / view.width) * 100).toFixed(3)}%`,
        top: py(labelBox.y),
      }
    : { left: px(labelBox.x), top: py(labelBox.y) };
}

type WhyAdsChartProps = {
  section: RefObject<HTMLElement | null>;
  /** Punkt an der Außenkante der gelben Fläche (3 Uhr): Start der Linie zur Klammer */
  origin: RefObject<HTMLSpanElement | null>;
  /** Spalte mit 43 % und 0,99 €: An ihrer rechten Kante knickt die Linie nach unten */
  figures: RefObject<HTMLDivElement | null>;
};

/**
 * Donut „Preis ohne Werbung“ mit direkter Beschriftung, gelb gestreifter Werbefläche (43 %) und
 * rechts den Zahlen. Baut sich einmal auf, wenn Sektion 2 feststeht (Desktop, wie Linie und
 * Klammer) bzw. zu gut einem Drittel im Bild ist (Mobil). Kein Scroll-Scrubbing, kein Replay.
 * Ring und Werbefläche wachsen über ihre Winkel (Pfad pro Frame), Führungslinien per
 * stroke-dashoffset. Reduced Motion und ohne JS: sofort der Endzustand.
 */
export function WhyAdsChart({ section, origin, figures }: WhyAdsChartProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<PriceSegment["key"] | null>(null);
  const patternId = `why-stripes-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const el = root.current;
    const trigger = section.current;
    if (!el || !trigger) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add(
      { desktop: "(min-width: 48rem)", motion: "(prefers-reduced-motion: no-preference)" },
      (context) => {
        const { desktop, motion } = context.conditions ?? {};
        if (!motion) return;

        const segs = q<SVGPathElement>("[data-seg]");
        const ad = q<SVGPathElement>("[data-ad]")[0];
        const count = q<HTMLElement>("[data-count]")[0];
        if (!ad) return;
        const state = { sweep: 0, ad: 0, count: 0 };

        const renderRing = () => {
          const angle = chart.startDeg + state.sweep * 360;
          segs.forEach((seg, i) => {
            seg.setAttribute("d", arc(inner, outer, starts[i] ?? 0, Math.min(ends[i] ?? 0, angle)));
          });
          q<SVGLineElement>("[data-joint]").forEach((line, i) => {
            const at = joints[i] ?? 0;
            // Die schließende Fuge erst ganz am Ende
            line.style.opacity =
              angle >= at - 0.01 && (i < joints.length - 1 || state.sweep >= 1) ? "1" : "0";
          });
        };
        const renderAd = () => {
          const half = adHalf * state.ad;
          ad.setAttribute("d", arc(inner, outer + (adOuter - outer) * state.ad, -half, half));
        };
        const renderCount = () => {
          if (count) count.textContent = String(Math.round(state.count));
        };

        const total = readDurationToken("--dur-chart", BASE);
        const k = total / BASE;
        const inOut = easeFromToken("--ease-in-out");
        const out = easeFromToken("--ease-out");
        const sweepEase = gsap.parseEase(inOut);
        // Zeitpunkt, an dem der Sweep ein Segment-Ende erreicht (Ease umkehren)
        const timeAt = (p: number) => {
          let lo = 0;
          let hi = 1;
          for (let n = 0; n < 30; n++) {
            const mid = (lo + hi) / 2;
            if (sweepEase(mid) < p) lo = mid;
            else hi = mid;
          }
          return (T.sweep[0] + hi * T.sweep[1]) * k;
        };

        const tl = gsap.timeline({ paused: true });
        tl.to(
          state,
          {
            sweep: 1,
            duration: T.sweep[1] * k,
            ease: inOut,
            onUpdate: renderRing,
          },
          T.sweep[0] * k,
        );
        chart.segments.forEach((seg, i) => {
          const at = timeAt(((ends[i] ?? 0) - chart.startDeg) / 360);
          tl.fromTo(
            q(`[data-leader="${seg.key}"]`),
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: LEADER * k, ease: "none" },
            at,
          ).fromTo(
            q(`[data-label="${seg.key}"]`),
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: LEADER * k, ease: out },
            at,
          );
        });
        tl.fromTo(
          q("[data-center]"),
          { opacity: 0 },
          { opacity: 1, duration: T.center[1] * k },
          T.center[0] * k,
        )
          .to(state, { ad: 1, duration: T.ad[1] * k, ease: out, onUpdate: renderAd }, T.ad[0] * k)
          .to(
            state,
            { count: chart.ad.display, duration: T.count[1] * k, ease: out, onUpdate: renderCount },
            T.count[0] * k,
          )
          .fromTo(
            q("[data-ad-text]"),
            { opacity: 0 },
            { opacity: 1, duration: T.count[1] * k },
            T.count[0] * k,
          )
          .fromTo(
            q("[data-you]"),
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: T.you[1] * k, ease: out },
            T.you[0] * k,
          );

        // Startzustand sofort zeigen (Timeline steht bei 0)
        tl.progress(0.0001).progress(0);
        renderRing();
        renderAd();
        renderCount();

        const st = ScrollTrigger.create({
          trigger,
          start: desktop ? `top ${readNumberToken("--why-stick", 0) + 1}%` : "top 65%",
          once: true,
          onEnter: () => tl.play(),
        });

        return () => {
          st.kill();
          tl.kill();
          // Endzustand wiederherstellen (z. B. nach Wechsel zu Reduced Motion)
          state.sweep = 1;
          state.ad = 1;
          state.count = chart.ad.display;
          renderRing();
          renderAd();
          renderCount();
        };
      },
    );
    return () => mm.revert();
  }, [section]);

  const dim = (key: PriceSegment["key"]) => active !== null && active !== key;

  return (
    <div ref={root} className="flex items-stretch gap-5">
      <div
        className="relative ml-[calc(var(--why-chart-width)*var(--why-chart-shift))] aspect-(--why-chart-ratio) w-(--why-chart-width) shrink-0"
        style={
          {
            "--why-chart-ratio": `${view.width} / ${view.height}`,
            // Labels ragen links über die Textkante hinaus wie im Mockup
            "--why-chart-shift": -(chart.contentX - view.x) / view.width,
          } as CSSProperties
        }
      >
        <svg
          role="img"
          aria-label={copy.label}
          viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`}
          className="absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <pattern
              id={patternId}
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="3.6" height="9" fill="var(--color-chart-ad)" />
            </pattern>
          </defs>
          {chart.segments.map((seg, i) => (
            <path
              key={seg.key}
              data-seg
              d={arc(inner, outer, starts[i] ?? 0, ends[i] ?? 0)}
              fill={`var(${seg.color})`}
              stroke="var(--color-bg)"
              strokeWidth={chart.gap}
              onPointerEnter={() => setActive(seg.key)}
              onPointerLeave={() => setActive(null)}
              className={cn(
                "transition-opacity duration-(--dur-fast)",
                dim(seg.key) && "opacity-45",
              )}
            />
          ))}
          <path
            data-ad
            d={arc(inner, adOuter, -adHalf, adHalf)}
            fill={`url(#${patternId})`}
            fillOpacity="0.95"
            stroke="var(--color-chart-ad)"
            strokeWidth="2"
            strokeLinejoin="round"
            className="pointer-events-none"
          />
          {joints.map((deg) => (
            <line
              key={deg}
              data-joint
              {...joint(deg)}
              stroke="var(--color-bg)"
              strokeWidth={chart.gap}
              className="pointer-events-none"
            />
          ))}
          {chart.segments.map((seg) => (
            <path
              key={seg.key}
              data-leader={seg.key}
              d={seg.leader}
              pathLength={1}
              strokeDasharray="1"
              fill="none"
              stroke="var(--color-text)"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        {chart.segments.map((seg) => (
          <p
            key={seg.key}
            aria-hidden="true"
            data-label={seg.key}
            style={labelStyle(seg)}
            onPointerEnter={() => setActive(seg.key)}
            onPointerLeave={() => setActive(null)}
            className={cn(
              "absolute text-small whitespace-nowrap text-text-muted",
              seg.labelBox.align === "right" && "text-right",
            )}
          >
            <span className={cn("block", active === seg.key && "font-bold text-text")}>
              {seg.label}
            </span>
            <span className="block text-body font-bold text-text tabular-nums">{seg.display}</span>
          </p>
        ))}

        <p
          aria-hidden="true"
          data-center
          style={{ left: px(cx), top: py(cy) }}
          className="absolute -translate-1/2 text-center text-body font-bold"
        >
          {copy.center.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>

        <span
          ref={origin}
          aria-hidden="true"
          style={{ left: px(cx + adOuter), top: py(cy) }}
          className="absolute size-0"
        />
      </div>

      <div ref={figures} aria-hidden="true" className="relative w-(--why-figure-width) shrink-0">
        <div
          data-ad-text
          style={{ bottom: `calc(${100 - Number.parseFloat(py(cy))}% + var(--spacing) * 3)` }}
          className="absolute inset-x-0"
        >
          <p className="text-(length:--text-figure) leading-(--text-figure--line-height) font-bold tracking-(--text-figure--letter-spacing) tabular-nums">
            <span data-count>{chart.ad.display}</span>
            {chart.ad.unit}
          </p>
          <p className="text-small text-text-muted">{copy.ad}</p>
        </div>
        <div
          data-you
          style={{ top: `calc(${py(cy)} + var(--spacing) * 5.5)` }}
          className="absolute inset-x-0"
        >
          <p className="text-(length:--text-figure) leading-(--text-figure--line-height) font-bold tracking-(--text-figure--letter-spacing) tabular-nums">
            {chart.price}
          </p>
          <p className="text-small text-text-muted">{copy.you}</p>
        </div>
      </div>
    </div>
  );
}
