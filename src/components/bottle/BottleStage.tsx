"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { drawContain, observeCanvasSize } from "./draw";
import type { SequenceId } from "./sequences";
import type { FrameSequence } from "./useFrameSequence";

/** Was die Bühne zeigen kann: ein Standbild oder ein Frame einer Sequenz. */
export type StageSource = { still: string } | { sequence: SequenceId; progress: number };

export type BottleStageHandle = {
  /** Zeigt `a`, bei `mix` > 0 überblendet mit `b` (0 = nur a, 1 = nur b). */
  show: (a: StageSource, b?: StageSource, mix?: number) => void;
  /** Horizontale Bewegungsunschärfe in CSS-Pixeln (0 = aus) */
  setMotionBlur: (px: number) => void;
};

type BottleStageProps = {
  ref?: Ref<BottleStageHandle>;
  sequences: Partial<Record<SequenceId, FrameSequence>>;
  /** Standbilder, die vorgeladen werden */
  stills: readonly string[];
  /** Ersatzbild, wenn eine Sequenz (noch) fehlt */
  fallbackStill: string;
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
  className,
}: BottleStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillImages = useRef(new Map<string, Img>());
  const state = useRef<{ a: StageSource; b?: StageSource; mix: number }>({
    a: { still: fallbackStill },
    mix: 0,
  });
  const blur = useRef(0);
  const last = useRef({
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
      canvas.width === prev.w &&
      canvas.height === prev.h
    ) {
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const blurPx = blur.current * Math.min(window.devicePixelRatio, 2);
    if (imgA) drawContain(ctx, imgA, imgB ? 1 - mix : 1, blurPx);
    if (imgB) drawContain(ctx, imgB, mix, blurPx);
    last.current = {
      a: imgA,
      b: imgB,
      mix,
      blur: blur.current,
      w: canvas.width,
      h: canvas.height,
    };
  }, [resolve]);

  useImperativeHandle(
    ref,
    () => ({
      show: (a, b, mix = 0) => {
        state.current = { a, b, mix: Math.min(Math.max(mix, 0), 1) };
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
    return canvas ? observeCanvasSize(canvas, draw) : undefined;
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ui.bottle.sequenceLabel}
      className={cn("block size-full", className)}
    />
  );
}
