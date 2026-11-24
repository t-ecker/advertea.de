"use client";

import { useId, useRef, useState, type CSSProperties, type RefObject } from "react";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SpinStill } from "@/components/ui/SpinStill";
import { flavors } from "@/content/flavors";
import { home } from "@/content/home";
import { priceChart as chart, type PriceSegment } from "@/content/priceChart";
import { cn } from "@/lib/cn";

const { chart: copy } = home.whyAds;
const { cx, cy, inner, outer, adOuter, view } = chart;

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
  /** Punkt an der Außenkante der gelben Fläche (3 Uhr): Start der Linie zur Klammer */
  origin: RefObject<HTMLSpanElement | null>;
  /** Spalte mit 43 % und 0,99 €: An ihrer rechten Kante knickt die Linie nach unten */
  figures: RefObject<HTMLDivElement | null>;
};

/**
 * Donut „Preis ohne Werbung“ mit direkter Beschriftung, gelb gestreifter Werbefläche (43 %) und
 * rechts den Zahlen. Steht ohne Animation fertig da (die Aufbau-Animation wirkte im Ablauf der
 * Sektion unruhig, entfernt am 16.11.2026). Linie und Klammer (WhyAdsBracket)
 * stehen ebenfalls fertig da.
 */
export function WhyAdsChart({ origin, figures }: WhyAdsChartProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<PriceSegment["key"] | null>(null);
  const patternId = `why-stripes-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const dim = (key: PriceSegment["key"]) => active !== null && active !== key;

  return (
    // Mobil: Donut über die volle Breite (Labels bleiben im Bild), die gelbe Fläche ist im
    // Diagramm beschriftet (43 %). Darunter links groß nur 0,99 €, rechts daneben schräg die Werbeseite der Flasche (wie die Klammer auf Desktop).
    // Sie ragt nach unten neben „Klingt zu gut?“ und den Button (WhyAds). Tablet (md): Donut oben, 43 % und 0,99 € nebeneinander darunter. Ab lg: Zahlen-Spalte rechts, Labels ragen links über die Textkante
    <div ref={root} className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-5">
      <div
        className="relative mx-auto aspect-(--why-chart-ratio) w-(--why-chart-width-mobile) max-w-(--why-chart-width) shrink-0 lg:mx-0 lg:ml-10 lg:w-(--why-chart-width) min-[90rem]:ml-[calc(var(--why-chart-width)*var(--why-chart-shift))]"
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
          {/* Mobil: Linie zur Beschriftung der gelben Fläche */}
          <path
            d={chart.ad.leader}
            fill="none"
            stroke="var(--color-text)"
            strokeWidth="1.2"
            className="md:hidden"
          />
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

        {/* Mobil: Beschriftung der gelben Fläche. Hebt sich leicht ab: dunkle Schrift, Zahl größer
            und gelb unterstrichen wie die Fläche */}
        <p
          aria-hidden="true"
          style={{
            right: `${(((view.x + view.width - chart.ad.labelBox.x) / view.width) * 100).toFixed(3)}%`,
            top: py(chart.ad.labelBox.y),
          }}
          className="absolute text-right text-small font-medium whitespace-nowrap text-text md:hidden"
        >
          <span className="block">{copy.adLabel}</span>
          <span className="block text-h3 font-bold tabular-nums underline decoration-(--color-chart-ad) decoration-[0.2em] underline-offset-[0.12em]">
            {chart.ad.display}
            {chart.ad.unit}
          </span>
        </p>

        <p
          aria-hidden="true"
          data-center
          style={{ left: px(cx), top: py(cy) }}
          className="absolute -translate-1/2 text-center text-body font-bold"
        >
          {copy.center.map((line) => (
            <span key={line} className="block">
              {line}{" "}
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

      <div
        ref={figures}
        aria-hidden="true"
        className="relative flex flex-col gap-6 pt-(--why-ad-text-offset) pr-(--why-ad-bottle-space) md:grid md:grid-cols-2 md:gap-x-gutter md:pt-0 md:pr-0 lg:block lg:w-(--why-figure-width) lg:shrink-0"
      >
        <ScrollDrift side={1} className="pointer-events-none absolute inset-0 md:hidden">
          <div className="absolute top-0 right-(--why-ad-bottle-right) h-(--why-ad-bottle-height) rotate-(--why-ad-bottle-tilt)">
            <SpinStill
              kind="ad"
              slug={flavors[0]?.slug ?? ""}
              sizes="120vw"
              className="h-full drop-shadow-md"
              // Dreht sich beim Hereinscrollen zur Werbefläche hin (Anfang von turn-front)
              sequence="turn-front"
              anchor="start"
              range={0.2}
              direction="in"
              start="top bottom"
              end="center center"
            />
          </div>
        </ScrollDrift>
        <div
          data-ad-text
          style={{ bottom: `calc(${100 - Number.parseFloat(py(cy))}% + var(--spacing) * 3)` }}
          className="max-md:hidden lg:absolute lg:inset-x-0"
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
          className="lg:absolute lg:inset-x-0"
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
