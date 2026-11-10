"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BottleStage,
  stillUrl,
  useFrameSequence,
  type BottleStageHandle,
  type StageSource,
} from "@/components/bottle";
import { flavors } from "@/content/flavors";
import { readDurationToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const FRONT = stillUrl("front", flavors[0]?.slug ?? "");
const AD = stillUrl("ad", flavors[0]?.slug ?? "");
const FLAVOR_STILLS = flavors.map((flavor) => stillUrl("front", flavor.slug));
const STILLS = [FRONT, AD, ...FLAVOR_STILLS];
const DESKTOP = "(min-width: 48rem)";

type HomeScrollProps = {
  /** Hintergrundbild hinter dem Hero (volle Breite) */
  backdrop: ReactNode;
  /** Sektionen 1–5 */
  children: ReactNode;
};

/**
 * Bühne und Scroll-Choreografie der Startseite (docs/aufbau.md, docs/flasche.md).
 * Desktop: Text links, Flasche rechts fixiert. Mobil: Flasche klebt oben, Text scrollt darüber,
 * die Flasche tritt dabei zurück. Reduced Motion: Standbilder mit kurzer Überblendung.
 */
export function HomeScroll({ backdrop, children }: HomeScrollProps) {
  const root = useRef<HTMLDivElement>(null);
  const stageBox = useRef<HTMLDivElement>(null);
  const stage = useRef<BottleStageHandle>(null);
  const reduced = useReducedMotion();
  const [loadRest, setLoadRest] = useState(false);

  const turnAd = useFrameSequence("turn-ad", { stillOnly: reduced });
  const nutrition = useFrameSequence("turn-nutrition", { enabled: loadRest, stillOnly: reduced });
  const seal = useFrameSequence("zoom-seal", { enabled: loadRest, stillOnly: reduced });
  const sequences = useMemo(
    () => ({ "turn-ad": turnAd, "turn-nutrition": nutrition, "zoom-seal": seal }),
    [turnAd, nutrition, seal],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const scene = (name: string) => el.querySelector<HTMLElement>(`[data-scene="${name}"]`);
    const why = scene("why");
    const flavorScene = scene("flavors");
    const ingredients = scene("ingredients");
    const sustainability = scene("sustainability");
    const track = el.querySelector<HTMLElement>("[data-flavor-track]");
    if (!why || !flavorScene || !ingredients || !sustainability || !track) return;

    const show = (a: StageSource, b?: StageSource, mix?: number) => stage.current?.show(a, b, mix);
    const mm = gsap.matchMedia();

    mm.add({ desktop: DESKTOP, mobile: `not all and ${DESKTOP}` }, (context) => {
      const desktop = Boolean(context.conditions?.desktop);
      // Mobil gilt eine Sektion als „angekommen“, wenn sie die Unterkante der Bühne erreicht
      const arrive = desktop ? "top top" : "top 45%";
      const triggers: ScrollTrigger[] = [];

      // Mobil: Flasche tritt zurück, solange Text darüber liegt
      if (!desktop) {
        let overlapping = 0;
        el.querySelectorAll<HTMLElement>("[data-overlap]").forEach((block) => {
          triggers.push(
            ScrollTrigger.create({
              trigger: block,
              start: "top 45%",
              end: "bottom top",
              onToggle: (self) => {
                overlapping += self.isActive ? 1 : -1;
                stageBox.current?.toggleAttribute("data-receded", overlapping > 0);
              },
            }),
          );
        });
      }

      if (reduced) {
        // Pro Sektion ein Standbild, kurz überblendet
        const duration = readDurationToken("--dur-reduced", 0.2);
        let current: StageSource = { still: FRONT };
        const fadeTo = (next: StageSource) => {
          const from = current;
          current = next;
          const mix = { value: 0 };
          gsap.to(mix, {
            value: 1,
            duration,
            ease: "none",
            onUpdate: () => show(from, next, mix.value),
          });
        };
        const scenes: [HTMLElement, StageSource][] = [
          [why, { still: AD }],
          [flavorScene, { still: FRONT }],
          [ingredients, { sequence: "turn-nutrition", progress: 1 }],
          [sustainability, { sequence: "zoom-seal", progress: 1 }],
        ];
        const states: StageSource[] = [{ still: FRONT }, ...scenes.map(([, source]) => source)];
        scenes.forEach(([trigger], index) => {
          triggers.push(
            ScrollTrigger.create({
              trigger,
              start: "top center",
              onEnter: () => {
                setLoadRest(true);
                fadeTo(states[index + 1] ?? { still: FRONT });
              },
              onLeaveBack: () => fadeTo(states[index] ?? { still: FRONT }),
            }),
          );
        });
        show({ still: FRONT });
        return () => triggers.forEach((trigger) => trigger.kill());
      }

      // Sorten: Position 0 … n-1 (Kommazahl), Desktop per Scroll, mobil per Wisch
      const lastIndex = Math.max(FLAVOR_STILLS.length - 1, 0);
      let flavorPos = 0;

      const segment = (trigger: HTMLElement, start: string, end: string) => {
        const st = ScrollTrigger.create({ trigger, start, end, onUpdate: render });
        triggers.push(st);
        return st;
      };

      const toAd = segment(why, "top bottom", arrive);
      const backFromAd = segment(flavorScene, "top bottom", arrive);
      const flavorRun = segment(flavorScene, arrive, desktop ? "bottom bottom" : "bottom 45%");
      const toNutrition = segment(ingredients, "top bottom", arrive);
      const toSeal = segment(sustainability, "top bottom", arrive);

      function render() {
        if (toSeal.progress > 0) {
          show({ sequence: "zoom-seal", progress: toSeal.progress });
        } else if (toNutrition.progress > 0) {
          show({ sequence: "turn-nutrition", progress: toNutrition.progress });
        } else if (flavorRun.progress > 0 || backFromAd.progress >= 1) {
          if (desktop) {
            flavorPos = flavorRun.progress * lastIndex;
            const parent = track?.parentElement;
            const distance = parent ? Math.max(track.scrollWidth - parent.clientWidth, 0) : 0;
            gsap.set(track, { x: -flavorRun.progress * distance });
          }
          const index = Math.min(Math.floor(flavorPos), lastIndex);
          const a = FLAVOR_STILLS[index] ?? FRONT;
          const b = FLAVOR_STILLS[index + 1] ?? a;
          show({ still: a }, { still: b }, flavorPos - index);
        } else if (backFromAd.progress > 0) {
          show({ sequence: "turn-ad", progress: 1 - backFromAd.progress });
        } else if (toAd.progress > 0) {
          setLoadRest(true);
          show({ sequence: "turn-ad", progress: toAd.progress });
        } else {
          show({ still: FRONT });
        }
      }

      const onSwipe = () => {
        const max = track.scrollWidth - track.clientWidth;
        flavorPos = max > 0 ? (track.scrollLeft / max) * lastIndex : 0;
        render();
      };
      if (!desktop) track.addEventListener("scroll", onSwipe, { passive: true });

      render();
      return () => {
        track.removeEventListener("scroll", onSwipe);
        gsap.set(track, { clearProps: "transform" });
        stageBox.current?.removeAttribute("data-receded");
        triggers.forEach((trigger) => trigger.kill());
      };
    });

    return () => mm.revert();
  }, [reduced]);

  return (
    <div ref={root} className="relative isolate grid grid-cols-1 md:grid-cols-2">
      <div className="absolute inset-x-0 top-0 -z-10 h-dvh">{backdrop}</div>

      <div
        ref={stageBox}
        className="pointer-events-none sticky top-0 z-0 h-[45dvh] origin-top self-start transition-[scale,opacity] duration-(--dur-base) ease-out data-receded:scale-(--stage-recede-scale) data-receded:opacity-(--stage-recede-opacity) md:z-20 md:col-start-2 md:row-start-1 md:h-dvh md:p-gutter"
      >
        <BottleStage ref={stage} sequences={sequences} stills={STILLS} fallbackStill={FRONT} />
      </div>

      <div className="relative z-10 md:col-span-2 md:col-start-1 md:row-start-1">{children}</div>
    </div>
  );
}
