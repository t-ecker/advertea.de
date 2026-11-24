"use client";

import { useEffect, useRef } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import type { AdFormat } from "@/content/advertisers";
import { cn } from "@/lib/cn";
import { bottleAlt } from "@/content/images";

/**
 * Werbefläche im Render ad-* (2160 × 2880), gemessen in Prozent des zugeschnittenen Rahmens von
 * BottleStill (BOX 32,6–67,4 % breit, 11,7–90,2 % hoch). Obere Anzeige = halbe Fläche,
 * beide Anzeigen = ganze Fläche. Bei einem neuen Render neu messen.
 */
const AREA = {
  half: { left: 12.76, width: 74.77, top: 32.99, height: 23.44 },
  full: { left: 12.76, width: 74.77, top: 32.99, height: 48.45 },
} as const;
/** Anteil des Flaschendurchmessers, den die Fläche einnimmt: bestimmt die Krümmung */
const ARC = 0.81;

/** Motiv auf die gekrümmte Fläche zeichnen: Spalten nach asin verteilt (Zylinder von vorn) */
function drawWarped(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  const max = Math.asin(ARC);
  for (let x = 0; x < w; x++) {
    const t = (-1 + (2 * (x + 0.5)) / w) * ARC;
    const u = (Math.asin(t) / max + 1) / 2;
    const sx = Math.min(img.naturalWidth - 1, Math.floor(u * img.naturalWidth));
    ctx.drawImage(img, sx, 0, 1, img.naturalHeight, x, 0, 1, h);
  }
}

type MotifBottleProps = {
  format: AdFormat;
  /** Geprüftes Motiv (Object-URL) oder null: dann gestrichelter Rahmen mit Maßen */
  motifUrl: string | null;
  alt: string;
  emptyLabel: string;
  className?: string;
};

/**
 * Rückseite der Flasche mit dem Motiv in der Werbefläche. Halbe Fläche ersetzt die obere Anzeige,
 * ganze Fläche beide. Das Motiv wird per Canvas leicht um die Flasche gebogen, darüber liegt ein
 * Licht- und Schattenverlauf (--motif-shade). Ohne Motiv zeigt die Fläche einen Rahmen mit Maßen.
 */
export function MotifBottle({ format, motifUrl, alt, emptyLabel, className }: MotifBottleProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const area = AREA[format.id];

  useEffect(() => {
    const el = canvas.current;
    if (!el || !motifUrl) return;
    const img = new Image();
    img.src = motifUrl;
    let cancelled = false;
    void img.decode().then(() => {
      if (cancelled) return;
      el.width = format.px.width;
      el.height = format.px.height;
      drawWarped(el, img);
    });
    return () => {
      cancelled = true;
    };
  }, [motifUrl, format]);

  return (
    <div className={cn("relative w-fit", className)}>
      <BottleStill
        kind="ad"
        slug="gruentee-zitrone"
        alt={bottleAlt.motif}
        sizes="(min-width: 48rem) 40rem, 90vw"
        // Desktop: größtes Element beim Laden (LCP), deshalb sofort laden
        eager
        className="h-full"
      />
      <div
        className="absolute overflow-hidden rounded-(--motif-radius)"
        style={{
          left: `${area.left}%`,
          width: `${area.width}%`,
          top: `${area.top}%`,
          height: `${area.height}%`,
        }}
      >
        {motifUrl ? (
          <>
            <canvas
              key={motifUrl}
              ref={canvas}
              role="img"
              aria-label={alt}
              className="size-full motion-safe:animate-rise"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-(image:--motif-shade)" />
          </>
        ) : (
          <span className="grid size-full place-items-center border-2 border-dashed border-text/40 bg-surface/85 p-2 text-center text-small font-medium text-text-muted">
            {emptyLabel}
          </span>
        )}
      </div>
    </div>
  );
}
