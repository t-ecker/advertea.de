"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { canvasDensity, drawContain, observeCanvasSize } from "./draw";
import type { SequenceId } from "./sequences";
import type { FrameSequence } from "./useFrameSequence";

/** Was die Bühne zeigen kann: ein Standbild oder ein Frame einer Sequenz. */
export type StageSource = { still: string } | { sequence: SequenceId; progress: number };

export type BottleStageHandle = {
  /** Zeigt `a`, bei `mix` > 0 überblendet mit `b` (0 = nur a, 1 = nur b). */
  show: (a: StageSource, b?: StageSource, mix?: number) => void;
  /** Horizontale Bewegungsunschärfe in CSS-Pixeln (0 = aus) */
  setMotionBlur: (px: number) => void;
  /**
   * Schweben und Neigen, im Canvas gezeichnet statt per CSS: rotation in Grad um die Mitte,
   * y als Anteil der Höhe. Per CSS würde der Browser das (stark vergrößerte) Canvas drehen und
   * dabei weichzeichnen, hier wird die Flasche jedes Mal neu aus dem Bild gezeichnet
   */
  setWobble: (rotation: number, y: number) => void;
};

type BottleStageProps = {
  ref?: Ref<BottleStageHandle>;
  sequences: Partial<Record<SequenceId, FrameSequence>>;
  /** Standbilder, die vorgeladen werden */
  stills: readonly string[];
  /** Ersatzbild, wenn eine Sequenz (noch) fehlt */
  fallbackStill: string;
  /** Größter CSS-Scale, mit dem das Canvas gezeigt wird: so viel höher auflösen (Standard 1) */
  resolution?: number;
  className?: string;
};

type Img = HTMLImageElement;

/**
 * Ein einziges Canvas für die Flasche auf der Startseite.
 * Zeichnet Standbilder und Sequenz-Frames, auch überblendet. Zeichnet nur bei Änderungen.
 */
export function BottleStage({
  ref,
  sequences,
  stills,
  fallbackStill,
  resolution = 1,
  className,
}: BottleStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillImages = useRef(new Map<string, Img>());
  const state = useRef<{ a: StageSource; b?: StageSource; mix: number }>({
    a: { still: fallbackStill },
    mix: 0,
  });
  const blur = useRef(0);
  const wobble = useRef({ rotation: 0, y: 0 });
  const last = useRef({
    rotation: 0,
    y: 0,
    a: null as Img | null,
    b: null as Img | null,
    mix: -1,
    blur: 0,
    w: 0,
    h: 0,
  });

  const resolve = useCallback(
    (source: StageSource | undefined): Img | null => {
      if (!source) return null;
      if ("still" in source) return stillImages.current.get(source.still) ?? null;
      const frame = sequences[source.sequence]?.frameAt(source.progress) ?? null;
      return frame ?? stillImages.current.get(fallbackStill) ?? null;
    },
    [sequences, fallbackStill],
  );

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { a, b, mix } = state.current;
    const imgA = resolve(a);
    const imgB = mix > 0 ? resolve(b) : null;
    const prev = last.current;
    if (
      imgA === prev.a &&
      imgB === prev.b &&
      mix === prev.mix &&
      blur.current === prev.blur &&
      wobble.current.rotation === prev.rotation &&
      wobble.current.y === prev.y &&
      canvas.width === prev.w &&
      canvas.height === prev.h
    ) {
      return;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = "high";
    const { rotation, y } = wobble.current;
    if (rotation !== 0 || y !== 0) {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      ctx.translate(cx, cy + y * canvas.height);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-cx, -cy);
    }
    const blurPx = blur.current * canvasDensity(resolution);
    // Überblenden ohne Einbruch der Deckkraft: b blendet in der ersten Hälfte unter a ein,
    // a in der zweiten Hälfte über b aus
    if (imgB) drawContain(ctx, imgB, Math.min(mix * 2, 1), blurPx);
    if (imgA) drawContain(ctx, imgA, imgB ? Math.min((1 - mix) * 2, 1) : 1, blurPx);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    last.current = {
      rotation,
      y,
      a: imgA,
      b: imgB,
      mix,
      blur: blur.current,
      w: canvas.width,
      h: canvas.height,
    };
  }, [resolve, resolution]);

  useImperativeHandle(
    ref,
    () => ({
      show: (a, b, mix = 0) => {
        state.current = { a, b, mix: Math.min(Math.max(mix, 0), 1) };
        draw();
      },
      setWobble: (rotation, y) => {
        wobble.current = { rotation, y };
        draw();
      },
      setMotionBlur: (px) => {
        blur.current = Math.max(0, Math.round(px));
        draw();
      },
    }),
    [draw],
  );

  // Standbilder vorladen
  useEffect(() => {
    let cancelled = false;
    for (const url of new Set([fallbackStill, ...stills])) {
      if (stillImages.current.has(url)) continue;
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      img
        .decode()
        .then(() => {
          if (cancelled) return;
          stillImages.current.set(url, img);
          draw();
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [stills, fallbackStill, draw]);

  // Neu zeichnen, wenn Frames nachladen
  useEffect(() => {
    const unsubscribers = Object.values(sequences).map((sequence) => sequence?.subscribe(draw));
    draw();
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe?.());
  }, [sequences, draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    return canvas ? observeCanvasSize(canvas, draw, resolution) : undefined;
  }, [draw, resolution]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ui.bottle.sequenceLabel}
      className={cn("block size-full", className)}
    />
  );
}
