"use client";

import { useEffect, useRef } from "react";
import type { VideoSlot } from "@/content/images";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

type LoopVideoProps = {
  video: VideoSlot;
  className?: string;
};

/**
 * Stummes Video in Schleife als Bildfläche (füllt das Elternelement, object-cover). Lädt erst in
 * Bildschirmnähe und spielt nur, solange es sichtbar ist. Reduced Motion: nur das Standbild.
 * Dekorativ (aria-hidden): Der Inhalt steht im Text daneben.
 */
export function LoopVideo({ video, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "25% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={cn("size-full object-cover", className)}
    />
  );
}
