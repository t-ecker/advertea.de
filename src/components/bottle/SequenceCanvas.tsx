"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { cn } from "@/lib/cn";
import { ui } from "@/content/ui";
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
    if (img) {
      const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    }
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
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const box = entry.contentBoxSize[0];
      const cssW = box?.inlineSize ?? entry.contentRect.width;
      const cssH = box?.blockSize ?? entry.contentRect.height;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      draw();
    });
    observer.observe(canvas);
    return () => observer.disconnect();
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
