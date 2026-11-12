"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getFlavor } from "@/content/flavors";
import { readDurationToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Nur mit Maus (nicht auf Touch) */
const POINTER = "(hover: hover) and (pointer: fine)";
const COLOR_EVENT = "advertea:cursor-color";

/** Setzt die Cursor-Farbe auf die Farbe einer Sorte (Token-Name) */
export function setCursorColor(token: `--${string}`) {
  document.documentElement.style.setProperty("--cursor-color", `var(${token})`);
  window.dispatchEvent(new Event(COLOR_EVENT));
}

/**
 * Kreis mit ganz kurzer, schmaler Spur, der der Maus folgt. Liegt hinter allen Inhalten (eigene
 * Ebene ganz unten) und ist nur auf dem freien Seitenhintergrund zu sehen: Schrift, Bilder,
 * Renders und die Sortenform in Sektion 3 liegen darüber. Der normale Mauszeiger bleibt.
 * Die Spur ist eine Linie durch die Mauspositionen der letzten --cursor-trail, zum Ende hin
 * schmaler, und verschwindet von selbst.
 * Farbe: das Etikett, das gerade zu sehen ist (Startseite: HomeScroll; Produktseite: ihre Sorte;
 * sonst Zitrone). Reduced Motion: keine Spur.
 */
export function Cursor() {
  const pointer = useMediaQuery(POINTER);
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);

  // Farbe außerhalb der Startseite: Produktseite in ihrer Sorte, sonst die erste Sorte
  useEffect(() => {
    if (pathname === "/") return;
    const slug = pathname.match(/^\/shop\/([^/]+)/)?.[1];
    setCursorColor(getFlavor(slug ?? "")?.colorToken ?? "--color-flavor-zitrone");
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const probe = probeRef.current;
    const ctx = canvas?.getContext("2d");
    if (!pointer || !canvas || !probe || !ctx) return;

    // Farbe und Größe aus dem Probe-Element (Tokens --cursor-color, --cursor-size)
    let color = "";
    let radius = 0;
    const readStyle = () => {
      color = getComputedStyle(probe).backgroundColor;
      radius = probe.offsetWidth / 2;
    };
    readStyle();
    const life = reduced ? 0 : readDurationToken("--cursor-trail", 0.14) * 1000;

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      readStyle();
      draw(performance.now());
    };

    const trail: { x: number; y: number; t: number }[] = [];
    const head = { x: 0, y: 0, visible: false };
    let raf = 0;

    function draw(now: number) {
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      if (!head.visible) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      // Alte Punkte fallen raus, die Spur wird zum Ende hin schmaler
      while (trail.length && now - (trail[0]?.t ?? now) > life) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        if (!a || !b) continue;
        const age = 1 - (now - b.t) / life;
        // Nur die Breite läuft aus (volle Farbe), so gibt es an den Stößen keine Perlen
        ctx.lineWidth = Math.max(age, 0) * radius * 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(head.x, head.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    const frame = (now: number) => {
      draw(now);
      raf = trail.length > 1 ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const now = performance.now();
      // Zwischenpositionen (mehrere pro Frame) machen die Linie glatt
      const events = event.getCoalescedEvents?.() ?? [event];
      if (life > 0) {
        for (const e of events.length ? events : [event]) {
          trail.push({ x: e.clientX, y: e.clientY, t: now });
        }
      }
      head.x = event.clientX;
      head.y = event.clientY;
      head.visible = true;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      head.visible = false;
      trail.length = 0;
      draw(performance.now());
    };
    const onColor = () => {
      readStyle();
      draw(performance.now());
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener(COLOR_EVENT, onColor);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(COLOR_EVENT, onColor);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [pointer, reduced]);

  if (!pointer) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="size-full" />
      {/* Liest Farbe und Größe aus den Tokens */}
      <span
        ref={probeRef}
        className="invisible absolute size-(--cursor-size) bg-(--cursor-color)"
      />
    </div>
  );
}
