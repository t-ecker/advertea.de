"use client";

import { gsap } from "gsap";
import { useEffect, useRef, type RefObject } from "react";
import { BOTTLE_BOX } from "@/components/ui/BottleStill";
import type { Flavor } from "@/content/flavors";
import {
  SHAPE,
  createField,
  cutField,
  fillField,
  traceField,
  type Ball,
  type CutPoint,
} from "@/lib/metaballs";
import { readDurationToken, readNumberToken, readToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { poses } from "./poses";

/** Sortenwechsel aus HomeScroll (detail = Index der Sorte) */
export const FLAVOR_EVENT = "advertea:flavor";

const DESKTOP = "(min-width: 48rem)";

/**
 * Lage der Form zur Flasche (aus dem Prototyp): Das Standbild (1440 × 1920, Flasche mittig bei
 * x 720, Körper y 246–1705) steht mit FIT Formeinheiten pro Bildpixel im Kern der Form.
 * --flavor-shape-scale vergrößert die Form um die Flaschenmitte.
 */
const STILL = { width: 1440, height: 1920, cx: 720, cy: 975.5 };
const FIT = (0.6 * 700) / STILL.width;
/** Zuschnitt von BottleStill als Anteil der Standbildhöhe (Mobil: anchor) */
const BOX_TOP = BOTTLE_BOX.top / 100;
const BOX_BOTTOM = BOTTLE_BOX.bottom / 100;
const ANCHOR = { x: SHAPE.cx, y: SHAPE.cy - 440 + 158.24 + STILL.cy * FIT };

const CORE = 5;
const SATS = 8;
const DROPS = 6;
const CHUNKS = 8;
const CUTS = 180;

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
 * Flüssige Form in Sektion 3 (Metaballs, Logik aus dem Prototyp). Sie gehört zur Sektion und
 * scrollt mit ihr, die wandernde Flasche landet beim Hereinscrollen in ihrem Kern. Die Lage
 * rechnet sie aus der Bühne (data-stage-box) und der Pose „flavors“, also dort, wo die Flasche
 * steht, wenn die Sektion feststeht.
 * - Kern: fünf Bälle entlang der Flaschenachse halten die Fläche hinter der Flasche gefüllt.
 * - Satelliten: bis zu acht Bälle auf Lissajous-Bahnen, lösen sich ab und verschmelzen wieder.
 * - Schnitt (nur Maus): Die Cursorspur gräbt eine Rinne ins Feld. Breite nach Tempo, kurz
 *   offen, dann zieht sie sich beschleunigt zu (Oberflächenspannung), die ältesten Punkte
 *   zuerst. Nahe Satelliten werden quer weggestoßen und federn zurück, bei schnellen Schnitten
 *   spritzen Tropfen ab und werden wieder eingesaugt.
 * - Die Flasche neigt sich leicht zum Cursor (--flavor-lean-max, auf data-stage-spin).
 * Läuft nur, solange die Sektion sichtbar ist. Sortenwechsel per FLAVOR_EVENT.
 * Reduced Motion: einmal statisch gezeichnet. Touch: Form bewegt sich, kein Schnitt, keine Neigung.
 * Das Canvas-Zeichnen ist eine Ausnahme von „nur transform und opacity“
 * (docs/entscheidungen/2026-11-11-sorten-form-canvas.md).
 */
export function FlavorShape({
  flavors,
  anchor,
}: {
  flavors: readonly Flavor[];
  /**
   * Mobil (FlavorSlider): Element in Größe und Lage der stehenden Flasche (wie BottleStill
   * zugeschnitten). Ohne anchor richtet sich die Form an der Bühne aus (Desktop).
   */
  anchor?: RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sprayRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const spray = sprayRef.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    const sctx = spray?.getContext("2d");
    if (!canvas || !spray || !box || !ctx || !sctx) return;

    const fine = window.matchMedia("(pointer: fine)").matches && !reduced;
    const healTime = readDurationToken("--flavor-cut-heal", 1);
    const leanMax = readNumberToken("--flavor-lean-max", 9);
    const shapeScale = () => readNumberToken("--flavor-shape-scale", 1);
    const spin = document.querySelector<HTMLElement>("[data-stage-spin]");
    const setLean = (x: number, y: number) => {
      if (spin) gsap.set(spin, { x, y });
    };
    // Sortenfarbe leicht zum Seitenhintergrund gemischt, damit die Flasche nicht in der Form untergeht
    const bg = tokenRgb("--color-bg");
    const soften = readNumberToken("--flavor-shape-soften", 0);
    const colors = flavors.map((f) =>
      tokenRgb(f.colorToken).map((c, i) => Math.round(c + ((bg[i] ?? c) - c) * soften)),
    );
    const field = createField();

    // Zustand (einmal angelegt, pro Frame überschrieben)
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
      r: flavors[0]?.shape.sat[i] ?? 0,
      x: 0,
      y: 0,
      // Versatz durch Schnitte, federt zurück
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    }));
    const drops = Array.from({ length: DROPS }, () => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, age: 9 }));
    const cuts: (CutPoint & { age: number; peak: number })[] = Array.from({ length: CUTS }, () => ({
      x: 0,
      y: 0,
      charge: 0,
      radius: 0,
      age: 9,
      peak: 0,
    }));
    // Brocken: lösen sich ab und zu aus der Form und fliegen über die Sektion. Solange sie in
    // der Form-Fläche sind, gehören sie zum Feld (sichtbares Abreißen), danach als Kreis auf spray
    const chunks = Array.from({ length: CHUNKS }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      alive: false,
      popping: false,
    }));
    const chunkEvery = readDurationToken("--flavor-chunk-every", 2.4);
    let nextChunk = chunkEvery * 0.5;
    // Lage der Form-Fläche in der Sektion (px) und Größe der Sektion
    const place = { left: 0, top: 0, unit: 1, width: 0, height: 0, dpr: 1 };
    const balls: Ball[] = Array.from({ length: CORE + SATS + DROPS + CHUNKS }, () => ({
      x: 0,
      y: 0,
      r: 0,
    }));
    let cutHead = 0;

    let current = 0;
    const col = [...(colors[0] ?? [0, 0, 0])];
    let speed = flavors[0]?.shape.speed ?? 1;
    let sink = flavors[0]?.shape.sink ?? 0;
    let t = 0;
    const lean = { x: 0, y: 0 };
    const ptr = { x: 0, y: 0, in: false, lastX: 0, lastY: 0, lastT: 0, lastDrop: 0 };

    // Größe und Lage: Flasche in der Bühne (Standbild per contain, dann Pose „flavors“), relativ
    // zu dieser Ebene. Beide kleben oben, wenn die Sektion feststeht (mobil: Sektion oben)
    // Canvas-Auflösung nach place (Form-Fläche und Sektion)
    const sizeCanvases = () => {
      spray.width = Math.round(place.width * place.dpr);
      spray.height = Math.round(place.height * place.dpr);
      canvas.width = Math.round(SHAPE.width * place.unit * place.dpr);
      canvas.height = Math.round(SHAPE.height * place.unit * place.dpr);
      ctx.setTransform(canvas.width / SHAPE.width, 0, 0, canvas.height / SHAPE.height, 0, 0);
      if (!running) render();
    };

    const layout = () => {
      const own = box.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const target = anchor?.current;
      if (target) {
        // Zugeschnittene Flasche (BottleStill): Box = Standbild-Zeilen BOX_TOP bis BOX_BOTTOM
        const rect = target.getBoundingClientRect();
        const k = rect.height / (STILL.height * (BOX_BOTTOM - BOX_TOP));
        const bx = rect.left - own.left + rect.width / 2;
        const by = rect.top - own.top + (STILL.cy - STILL.height * BOX_TOP) * k;
        const unit = (k / FIT) * shapeScale();
        Object.assign(place, {
          left: bx - ANCHOR.x * unit,
          top: by - ANCHOR.y * unit,
          unit,
          width: own.width,
          height: own.height,
          dpr,
        });
        Object.assign(canvas.style, {
          left: `${place.left}px`,
          top: `${place.top}px`,
          width: `${SHAPE.width * unit}px`,
          height: `${SHAPE.height * unit}px`,
        });
        sizeCanvases();
        return;
      }
      const stage = document.querySelector<HTMLElement>("[data-stage-box]");
      if (!stage) return;
      const desktop = window.matchMedia(DESKTOP).matches;
      const pose = poses(desktop, 0, 0).flavors;
      const rect = stage.getBoundingClientRect();
      const style = getComputedStyle(stage);
      const pl = Number.parseFloat(style.paddingLeft);
      const pr = Number.parseFloat(style.paddingRight);
      const pt = Number.parseFloat(style.paddingTop);
      const pb = Number.parseFloat(style.paddingBottom);
      const w = rect.width - pl - pr;
      const h = stage.offsetHeight - pt - pb;
      const k = Math.min(w / STILL.width, h / STILL.height);
      const x0 = rect.left - own.left + pl;
      const y0 = pt;
      // Flaschenmitte nach Pose (xPercent/yPercent der Box, scale um die Box-Mitte)
      const cx = x0 + w / 2 + (pose.x / 100) * w;
      const cy = y0 + h / 2 + (pose.y / 100) * h;
      const bx = cx + ((w - STILL.width * k) / 2 + STILL.cx * k - w / 2) * pose.scale;
      const by = cy + ((h - STILL.height * k) / 2 + STILL.cy * k - h / 2) * pose.scale;
      const unit = ((k * pose.scale) / FIT) * shapeScale();
      const cw = SHAPE.width * unit;
      const ch = SHAPE.height * unit;
      Object.assign(place, {
        left: bx - ANCHOR.x * unit,
        top: by - ANCHOR.y * unit,
        unit,
        width: own.width,
        height: own.height,
        dpr,
      });
      Object.assign(canvas.style, {
        left: `${place.left}px`,
        top: `${place.top}px`,
        width: `${cw}px`,
        height: `${ch}px`,
      });
      sizeCanvases();
    };

    // Brocken gehört zum Feld, solange er ganz in der Form-Fläche liegt
    const inShape = (c: { x: number; y: number; r: number }) =>
      c.x > c.r + 8 && c.x < SHAPE.width - c.r - 8 && c.y > c.r + 8 && c.y < SHAPE.height - c.r - 8;

    const render = () => {
      let n = 0;
      for (const c of core) {
        const b = balls[n++]!;
        b.x = SHAPE.cx + 6 * Math.sin(t * 0.7 + c.ph);
        b.y = c.y + 5 * Math.cos(t * 0.5 + c.ph);
        b.r = c.r;
      }
      for (const s of sats) {
        s.x = SHAPE.cx + s.rx * Math.sin(s.ph * s.fx * 3 + s.a) + s.ox;
        s.y =
          SHAPE.cy +
          s.ry * Math.sin(s.ph * s.fy * 3 + 2 * s.a) +
          sink * (90 + 60 * Math.sin(s.ph * 0.5 + s.a)) +
          s.oy;
        if (s.r < 1) continue;
        const b = balls[n++]!;
        b.x = s.x;
        b.y = s.y;
        b.r = s.r;
      }
      for (const d of drops) {
        if (d.r < 1) continue;
        const b = balls[n++]!;
        b.x = d.x;
        b.y = d.y;
        b.r = d.r;
      }
      for (const c of chunks) {
        if (!c.alive || !inShape(c)) continue;
        const b = balls[n++]!;
        b.x = c.x;
        b.y = c.y;
        b.r = c.r;
      }
      fillField(field, balls, n);
      cutField(field, cuts, CUTS);
      const fill = `rgb(${col[0]! | 0},${col[1]! | 0},${col[2]! | 0})`;
      ctx.clearRect(0, 0, SHAPE.width, SHAPE.height);
      ctx.fillStyle = fill;
      traceField(ctx, field);

      // Brocken außerhalb der Form-Fläche: einzelne Metaballs sind Kreise mit Radius r
      sctx.setTransform(1, 0, 0, 1, 0, 0);
      sctx.clearRect(0, 0, spray.width, spray.height);
      sctx.setTransform(place.dpr, 0, 0, place.dpr, 0, 0);
      sctx.fillStyle = fill;
      sctx.beginPath();
      for (const c of chunks) {
        if (!c.alive || inShape(c)) continue;
        const px = place.left + c.x * place.unit;
        const py = place.top + c.y * place.unit;
        const pr = c.r * place.unit;
        sctx.moveTo(px + pr, py);
        sctx.arc(px, py, pr, 0, Math.PI * 2);
      }
      sctx.fill();
    };

    // Schnitt: Ladung über die Lebenszeit. Kurz voll offen, dann beschleunigt zu (1 − u²)
    const OPEN = 0.2;
    const chargeAt = (age: number, peak: number) => {
      const u = age / healTime;
      if (u >= 1) return 0;
      if (u < OPEN) return peak;
      const v = (u - OPEN) / (1 - OPEN);
      return peak * (1 - v * v);
    };

    const step = (dt: number) => {
      const f = flavors[current];
      if (!f) return;
      const target = colors[current] ?? col;
      const ease = 1 - Math.exp(-dt * 3.5);
      speed += (f.shape.speed - speed) * ease * 0.5;
      sink += (f.shape.sink - sink) * ease * 0.35;
      for (let i = 0; i < 3; i++) col[i]! += (target[i]! - col[i]!) * ease;
      t += dt;
      for (let i = 0; i < SATS; i++) {
        const s = sats[i]!;
        s.ph += dt * speed;
        s.r += ((f.shape.sat[i] ?? 0) - s.r) * ease * 0.4;
        // Feder zurück auf die Bahn (leicht unterdämpft: weich, kaum Nachschwingen)
        s.vx += (-70 * s.ox - 11 * s.vx) * dt;
        s.vy += (-70 * s.oy - 11 * s.vy) * dt;
        s.ox += s.vx * dt;
        s.oy += s.vy * dt;
      }
      for (const c of cuts) {
        if (c.age > healTime) continue;
        c.age += dt;
        c.charge = chargeAt(c.age, c.peak);
      }
      for (const d of drops) {
        if (d.r < 1) continue;
        d.age += dt;
        // Erst fliegen, dann zur Mitte zurückgesaugt, dabei kleiner
        const pull = d.age > 0.25 ? 6 : 0;
        d.vx += ((SHAPE.cx - d.x) * pull - d.vx * 3) * dt;
        d.vy += ((SHAPE.cy - d.y) * pull - d.vy * 3) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.r = Math.max(0, d.r - dt * 14);
      }
      // Brocken: ab und zu einer, startet am Rand des Kerns, löst sich langsam, wird schneller.
      // Erreicht er den Rand der Sektion, schrumpft er schnell und verschwindet
      nextChunk -= dt;
      if (nextChunk <= 0) {
        nextChunk = chunkEvery * (0.5 + Math.random());
        const c = chunks.find((chunk) => !chunk.alive);
        if (c) {
          const angle = Math.random() * Math.PI * 2;
          c.x = SHAPE.cx + Math.cos(angle) * 130;
          c.y = SHAPE.cy + Math.sin(angle) * 190;
          c.vx = Math.cos(angle) * 30;
          c.vy = Math.sin(angle) * 30;
          c.r = 10 + Math.random() * 8;
          c.alive = true;
          c.popping = false;
        }
      }
      for (const c of chunks) {
        if (!c.alive) continue;
        const v = Math.hypot(c.vx, c.vy) || 1;
        const boost = v < 300 ? 240 * dt : 0;
        c.vx += (c.vx / v) * boost;
        c.vy += (c.vy / v) * boost;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        const px = place.left + c.x * place.unit;
        const py = place.top + c.y * place.unit;
        const pr = c.r * place.unit;
        if (px - pr < 0 || py - pr < 0 || px + pr > place.width || py + pr > place.height) {
          c.popping = true;
        }
        if (c.popping) c.r -= dt * 90;
        if (c.r <= 0.5) c.alive = false;
      }

      // Neigung zum Cursor, weich nachgeführt
      const tx = ptr.in ? Math.max(-1, Math.min(1, (ptr.x - SHAPE.cx) / 400)) * leanMax : 0;
      const ty = ptr.in ? Math.max(-1, Math.min(1, (ptr.y - SHAPE.cy) / 500)) * leanMax * 0.66 : 0;
      const follow = 1 - Math.exp(-dt * 4);
      lean.x += (tx - lean.x) * follow;
      lean.y += (ty - lean.y) * follow;
      setLean(lean.x, lean.y);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * SHAPE.width;
      const y = ((event.clientY - rect.top) / rect.height) * SHAPE.height;
      ptr.in = x >= 0 && x <= SHAPE.width && y >= 0 && y <= SHAPE.height;
      ptr.x = x;
      ptr.y = y;
      const now = event.timeStamp / 1000;
      const mx = x - ptr.lastX;
      const my = y - ptr.lastY;
      const dist = Math.hypot(mx, my);
      if (!ptr.in || dist < 7) {
        if (!ptr.in) {
          ptr.lastX = x;
          ptr.lastY = y;
          ptr.lastT = now;
        }
        return;
      }
      const v = dist / Math.max(now - ptr.lastT, 1 / 120);
      const fromX = ptr.lastX;
      const fromY = ptr.lastY;
      ptr.lastX = x;
      ptr.lastY = y;
      ptr.lastT = now;

      // Breite nach Tempo: langsam ritzt, schnell reißt. Bei großen Sprüngen zwischen zwei
      // Mausereignissen Punkte auffüllen, damit die Schnittkante glatt bleibt
      const radius = Math.min(24, 11 + v * 0.012);
      const fill = Math.min(24, Math.ceil(dist / (radius * 0.35)));
      for (let k = 1; k <= fill; k++) {
        const cut = cuts[cutHead]!;
        cutHead = (cutHead + 1) % CUTS;
        cut.x = fromX + (mx * k) / fill;
        cut.y = fromY + (my * k) / fill;
        cut.radius = radius;
        cut.peak = 1;
        cut.age = 0;
        cut.charge = cut.peak;
      }

      // Querstoß: Satelliten nahe der Schnittlinie weichen zur Seite aus
      const nx = -my / dist;
      const ny = mx / dist;
      const push = Math.min(v * 0.3, 420);
      for (const s of sats) {
        if (s.r < 1) continue;
        const ddx = s.x - x;
        const ddy = s.y - y;
        const d = Math.hypot(ddx, ddy);
        if (d > 150) continue;
        const side = ddx * nx + ddy * ny >= 0 ? 1 : -1;
        const fall = 1 - d / 150;
        s.vx += nx * side * push * fall;
        s.vy += ny * side * push * fall;
      }

      // Schneller Schnitt durch die Form: ein Tropfen spritzt ab
      if (v > 1400 && now - ptr.lastDrop > 0.15 && Math.hypot(x - SHAPE.cx, y - SHAPE.cy) < 280) {
        const drop = drops.find((d) => d.r < 1);
        if (drop) {
          ptr.lastDrop = now;
          const side = Math.random() < 0.5 ? 1 : -1;
          drop.x = x + nx * side * 24;
          drop.y = y + ny * side * 24;
          drop.vx = nx * side * Math.min(v * 0.18, 320) + mx * 2;
          drop.vy = ny * side * Math.min(v * 0.18, 320) + my * 2;
          drop.r = 16 + Math.random() * 8;
          drop.age = 0;
        }
      }
    };
    const onLeave = () => {
      ptr.in = false;
    };

    let running = false;
    let frame = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      step(dt);
      render();
      frame = requestAnimationFrame(loop);
    };

    const setRunning = (next: boolean) => {
      if (reduced || next === running) return;
      running = next;
      if (next) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
        if (fine) {
          window.addEventListener("pointermove", onMove, { passive: true });
          document.documentElement.addEventListener("pointerleave", onLeave);
        }
      } else {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        ptr.in = false;
        lean.x = 0;
        lean.y = 0;
        setLean(0, 0);
      }
    };

    const onFlavor = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      const f = flavors[index];
      if (index === current || !f) return;
      current = index;
      if (!reduced) return;
      // Reduced Motion: sofort umstellen und einmal zeichnen
      col.splice(0, 3, ...(colors[index] ?? col));
      sats.forEach((s, i) => (s.r = f.shape.sat[i] ?? 0));
      sink = f.shape.sink;
      render();
    };
    window.addEventListener(FLAVOR_EVENT, onFlavor);

    // Nur laufen, solange die Sektion sichtbar ist
    const visible = new IntersectionObserver(([entry]) => setRunning(!!entry?.isIntersecting));
    visible.observe(box);
    const resized = new ResizeObserver(layout);
    resized.observe(box);
    window.addEventListener("resize", layout);
    layout();

    return () => {
      visible.disconnect();
      resized.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener(FLAVOR_EVENT, onFlavor);
      setRunning(false);
    };
  }, [flavors, reduced, anchor]);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute" />
      <canvas ref={sprayRef} aria-hidden="true" className="absolute inset-0 size-full" />
    </>
  );
}
