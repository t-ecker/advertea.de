"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { cn } from "@/lib/cn";
import { ui } from "@/content/ui";
import { drawContain, observeCanvasSize } from "./draw";
import type { FrameSequence } from "./useFrameSequence";

export type SequenceCanvasHandle = {
  /** Fortschritt 0–1 setzen, ohne React neu zu rendern (für GSAP onUpdate) */
  setProgress: (progress: number) => void;
};

type SequenceCanvasProps = {
  sequence: FrameSequence;
  /** Startfortschritt bzw. gesteuerter Fortschritt, wenn kein Handle genutzt wird */
  progress?: number;
  ref?: Ref<SequenceCanvasHandle>;
  className?: string;
};

/**
 * Zeichnet das passende Frame einer Sequenz ins Canvas (object-fit: contain),
 * angepasst an devicePixelRatio. Zeichnet nur, wenn sich Frame oder Größe ändern.
 */
export function SequenceCanvas({ sequence, progress = 0, ref, className }: SequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress);
  const lastDrawn = useRef<{ img: HTMLImageElement | null; w: number; h: number }>({
    img: null,
    w: 0,
    h: 0,
  });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const img = sequence.frameAt(progressRef.current);
    const { width, height } = canvas;
    const last = lastDrawn.current;
    if (img === last.img && width === last.w && height === last.h) return;

    ctx.clearRect(0, 0, width, height);
    if (img) drawContain(ctx, img);
    lastDrawn.current = { img, w: width, h: height };
  }, [sequence]);

  useImperativeHandle(
    ref,
    () => ({
      setProgress: (next: number) => {
        progressRef.current = next;
        draw();
      },
    }),
    [draw],
  );

  // Gesteuerter Fortschritt per Prop
  useEffect(() => {
    progressRef.current = progress;
    draw();
  }, [progress, draw]);

  // Neu zeichnen, sobald weitere Frames geladen sind
  useEffect(() => sequence.subscribe(draw), [sequence, draw]);

  // Canvas-Auflösung an Größe und Pixeldichte anpassen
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
