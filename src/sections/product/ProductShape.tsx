"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Flavor } from "@/content/flavors";
import { cn } from "@/lib/cn";
import { createField, fillField, SHAPE, traceField, type Ball } from "@/lib/metaballs";
import { readNumberToken, readToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";

const CORE = 5;
const SATS = 8;
/** Kern der Form (Formeinheiten) im Verhältnis zur Flaschenhöhe: so hoch wie die Flasche */
const CORE_SPAN = 704;
/** Höhe der Form-Fläche in Flaschenhöhen */
const HEIGHT_PER_BOTTLE = SHAPE.height / CORE_SPAN;

/** Farbe aus einem Token (auch oklch) als RGB, über ein 1×1-Canvas */
function tokenRgb(name: `--${string}`): [number, number, number] {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!probe) return [0, 0, 0];
  probe.fillStyle = readToken(name) || "#000";
  probe.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

/**
 * Flüssige Sortenform hinter der Flasche der Produktseite: dieselbe Metaball-Logik wie in
 * Sektion 3 der Startseite (lib/metaballs), aber ruhig: Kern hinter der Flasche, Satelliten auf
 * Lissajous-Bahnen mit den Werten der Sorte (shape.sat, shape.speed). Kein Schnitt, keine Brocken,
 * kein Sortenwechsel; das bleibt der Startseite.
 * Größe: Kern so hoch wie die Flasche (--bottle-hero-height) mal --product-shape-scale.
 * Läuft nur, solange sie sichtbar ist. Reduced Motion: einmal statisch gezeichnet.
 * Canvas-Zeichnen ist eine Ausnahme von „nur transform und opacity“
 * (docs/entscheidungen/2026-11-11-sorten-form-canvas.md).
 */
export function ProductShape({ flavor, className }: { flavor: Flavor; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const bg = tokenRgb("--color-bg");
    const soften = readNumberToken("--flavor-shape-soften", 0);
    const fill = `rgb(${tokenRgb(flavor.colorToken)
      .map((c, i) => Math.round(c + ((bg[i] ?? c) - c) * soften))
      .join(",")})`;
    const field = createField();
    const core = Array.from({ length: CORE }, (_, i) => ({
      y: SHAPE.cy - 240 + i * 120,
      r: 112,
      ph: i * 1.3,
    }));
    const sats = Array.from({ length: SATS }, (_, i) => ({
      a: i * 0.785 + 0.3,
      rx: 190 + (i % 3) * 40,
      ry: 250 + (i % 4) * 30,
      fx: 0.31 + (i % 5) * 0.07,
      fy: 0.23 + (i % 3) * 0.09,
      ph: i * 1.7,
      r: flavor.shape.sat[i] ?? 0,
    }));
    const balls: Ball[] = Array.from({ length: CORE + SATS }, () => ({ x: 0, y: 0, r: 0 }));
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(canvas.width / SHAPE.width, 0, 0, canvas.height / SHAPE.height, 0, 0);
      render();
    };

    const render = () => {
      let n = 0;
      for (const c of core) {
        const b = balls[n++]!;
        b.x = SHAPE.cx + 6 * Math.sin(t * 0.7 + c.ph);
        b.y = c.y + 5 * Math.cos(t * 0.5 + c.ph);
        b.r = c.r;
      }
      for (const s of sats) {
        if (s.r < 1) continue;
        const b = balls[n++]!;
        b.x = SHAPE.cx + s.rx * Math.sin(s.ph * s.fx * 3 + s.a);
        b.y = SHAPE.cy + s.ry * Math.sin(s.ph * s.fy * 3 + 2 * s.a);
        b.r = s.r;
      }
      fillField(field, balls, n);
      ctx.clearRect(0, 0, SHAPE.width, SHAPE.height);
      ctx.fillStyle = fill;
      traceField(ctx, field);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (reduced) return () => observer.disconnect();

    let frame = 0;
    let last = 0;
    let visible = false;
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;
      for (const s of sats) s.ph += dt * flavor.shape.speed;
      render();
      frame = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      const next = entry?.isIntersecting ?? false;
      if (next === visible) return;
      visible = next;
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      observer.disconnect();
    };
  }, [flavor, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      style={
        {
          height: `calc(var(--bottle-hero-height) * ${HEIGHT_PER_BOTTLE} * var(--product-shape-scale))`,
          aspectRatio: `${SHAPE.width} / ${SHAPE.height}`,
        } as CSSProperties
      }
    />
  );
}
