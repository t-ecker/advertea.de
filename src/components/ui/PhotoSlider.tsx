"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { ImageSlot } from "@/content/images";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { readDurationToken, readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { TiltCard } from "./TiltCard";
import { Photo } from "./Photo";

type PhotoSliderProps = {
  images: readonly ImageSlot[];
  sizes: string;
  className?: string;
};

/**
 * Mehrere Fotos an einer Stelle, eins sichtbar. Wechselt endlos von selbst (--slider-interval),
 * pausiert bei Maus oder Fokus darauf. Weiter auch mit Klick aufs Foto, über die Punkte oder per
 * Wisch (Touch). Überblendung nur über opacity in --dur-base.
 * Seitenverhältnis vom ersten Foto. Reduced Motion: kein Autoplay, Wechsel ohne Überblendung.
 */
export function PhotoSlider({ images, sizes, className }: PhotoSliderProps) {
  const labels = ui.slider;
  const [active, setActive] = useState(0);
  // Pause, solange Maus oder Fokus auf dem Slider liegt
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const start = useRef<number | null>(null);
  const total = images.length;
  const go = (index: number) => setActive((index + total) % total);

  // Endlos weiter im Takt von --slider-interval. Nach jedem Wechsel (auch von Hand) beginnt der
  // Takt neu. Kein Autoplay bei Reduced Motion, im Hintergrund-Tab oder mit nur einem Foto
  useEffect(() => {
    if (total < 2 || paused || reduced) return;
    const timer = window.setTimeout(
      () => {
        if (!document.hidden) setActive((current) => (current + 1) % total);
      },
      readDurationToken("--slider-interval", 5) * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, reduced, total]);

  const onPointerDown = (event: PointerEvent) => {
    start.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (start.current === null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    if (Math.abs(distance) < readNumberToken("--swipe-distance", 40)) return;
    go(active + (distance < 0 ? 1 : -1));
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.group}
      className={cn("relative", className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* clip-path zusätzlich zu overflow-hidden: Beim Überblenden bekommt das Foto eine eigene
          Ebene, dann ignorieren manche Browser die Rundung, und das Foto wäre eckig */}
      <TiltCard className="relative overflow-hidden rounded-lg bg-photo-placeholder [clip-path:inset(0_round_var(--radius-lg))]">
        <button
          type="button"
          onClick={() => go(active + 1)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          aria-label={labels.next}
          className="relative block w-full cursor-pointer touch-pan-y"
          style={{ aspectRatio: images[0]?.ratio }}
        >
          {images.map((image, i) => (
            <div
              key={image.alt}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 transition-opacity duration-(--dur-base) ease-out motion-reduce:transition-none",
                i === active ? "opacity-100" : "opacity-0",
              )}
            >
              <Photo image={image} fill sizes={sizes} />
            </div>
          ))}
        </button>
      </TiltCard>
      {total > 1 && (
        /* Punkte unter dem Foto, ohne Platz zu nehmen: Text daneben richtet sich am Foto aus */
        <div className="absolute inset-x-0 top-full flex justify-center gap-1 pt-2">
          {images.map((image, i) => (
            <button
              key={image.alt}
              type="button"
              onClick={() => go(i)}
              aria-label={labels.slide(i + 1, total)}
              aria-current={i === active}
              className="group grid size-11 place-items-center"
            >
              <span
                className={cn(
                  "size-2 rounded-full transition-[scale,opacity] duration-(--dur-fast) ease-out",
                  i === active ? "scale-125 bg-text" : "bg-text opacity-30 group-hover:opacity-60",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
