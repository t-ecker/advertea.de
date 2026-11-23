"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import {
  SequenceCanvas,
  useFrameSequence,
  type SequenceCanvasHandle,
  type SequenceId,
} from "@/components/bottle";
import type { StillKind } from "@/components/bottle/sequences";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BOTTLE_RATIO, BottleStill, imageStyle } from "./BottleStill";

gsap.registerPlugin(ScrollTrigger);

export type SpinStillProps = {
  kind: StillKind;
  slug: string;
  sizes: string;
  eager?: boolean;
  className?: string;
  /** Sequenz, deren letztes (oder erstes, siehe anchor) Frame dem Standbild entspricht */
  sequence: SequenceId;
  /** Welches Ende der Sequenz das Standbild ist: end (Standard) oder start (z. B. ad-* in turn-front) */
  anchor?: "end" | "start";
  /** Anteil der Sequenz, der beim Scrollen rückwärts läuft (kleine Drehung, z. B. 0,25) */
  range: number;
  /**
   * out: startet am Standbild und dreht sich beim Scrollen weg (Hero).
   * in: dreht sich beim Hereinscrollen zum Standbild hin, am Ende der Strecke steht es (Bio).
   */
  direction?: "out" | "in";
  /** Scrollstrecke der Drehung (ScrollTrigger start/end, Element ist der Auslöser) */
  start?: string | number;
  end?: string;
};

/**
 * Nur mobil: Flaschen-Standbild, das sich beim Scrollen auf der Stelle ein Stück dreht. Spielt ein
 * Ende einer gerenderten Sequenz ab (dieses Frame = Standbild), direkt am Scroll (scrub).
 * Bis die Frames geladen sind und bei Reduced Motion oder ab md: das Standbild.
 * Zuschnitt wie BottleStill. Zeichnen ins Canvas ist die Ausnahme von „nur transform/opacity“
 * (wie die Bühne, docs/entscheidungen/2026-11-11-sorten-form-canvas.md).
 */
export function SpinStill({
  kind,
  slug,
  sizes,
  eager,
  className,
  sequence,
  range,
  direction = "out",
  anchor = "end",
  start = "top bottom",
  end = "bottom top",
}: SpinStillProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<SequenceCanvasHandle>(null);
  const mobile = useMediaQuery("(max-width: 47.99rem)");
  const reduced = useReducedMotion();
  const enabled = mobile && !reduced;
  const [width, setWidth] = useState<number | undefined>(undefined);

  // Bildbreite für die Wahl der Frame-Größe (das ganze Frame ist breiter als der Zuschnitt)
  useEffect(() => {
    const el = box.current;
    if (!el || !enabled) return;
    setWidth(Math.round((el.offsetWidth * 100) / Number.parseFloat(String(imageStyle.width))));
  }, [enabled]);

  const frames = useFrameSequence(sequence, {
    enabled: enabled && width !== undefined,
    displayWidth: width,
  });

  useEffect(() => {
    const el = box.current;
    if (!el || !enabled || !frames.ready) return;
    // Abstand vom Standbild (0 = Standbild, range = weiteste Drehung), dann aufs richtige Ende
    const away = (p: number) => (direction === "out" ? p * range : (1 - p) * range);
    const at = (p: number) => (anchor === "end" ? 1 - away(p) : away(p));
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      scrub: true,
      onUpdate: (self) => canvas.current?.setProgress(at(self.progress)),
    });
    canvas.current?.setProgress(at(st.progress));
    return () => st.kill();
  }, [enabled, frames.ready, range, direction, anchor, start, end]);

  const spinning = enabled && frames.ready;

  return (
    <div ref={box} className={cn("relative", className)} style={{ aspectRatio: BOTTLE_RATIO }}>
      <BottleStill
        kind={kind}
        slug={slug}
        alt=""
        sizes={sizes}
        eager={eager}
        className={cn("h-full", spinning && "invisible")}
      />
      {enabled && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute aspect-3/4" style={imageStyle}>
            <SequenceCanvas
              ref={canvas}
              sequence={frames}
              progress={1}
              className={cn(!spinning && "invisible")}
            />
          </div>
        </div>
      )}
    </div>
  );
}
