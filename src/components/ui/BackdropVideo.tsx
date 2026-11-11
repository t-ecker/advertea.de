"use client";

import { useEffect, useRef } from "react";
import type { VideoSlot } from "@/content/images";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/useReducedMotion";

type BackdropVideoProps = {
  video: VideoSlot;
  className?: string;
};

/**
 * Hintergrundvideo in Schwarz-Weiß, stark abgeblendet (--backdrop-opacity), füllt das
 * Elternelement. Lädt erst, wenn es in die Nähe des Bildschirms kommt, und spielt nur, solange es
 * sichtbar ist. Reduced Motion: kein Abspielen, nur das Standbild.
 * Ohne `src` zeigt es einen Platzhalter mit der Beschreibung.
 */
export function BackdropVideo({ video, className }: BackdropVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  if (!video.src) {
    return (
      <div className={cn("relative size-full", className)}>
        <div className="absolute inset-0 bg-photo-placeholder opacity-(--backdrop-opacity)" />
        <p className="absolute top-gutter left-gutter max-w-prose text-small text-text-muted md:top-auto md:bottom-gutter">
          <span className="font-medium text-text">{ui.videoPlaceholder}</span> {video.brief}
        </p>
      </div>
    );
  }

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
      className={cn("size-full object-cover opacity-(--backdrop-opacity) grayscale", className)}
    />
  );
}
