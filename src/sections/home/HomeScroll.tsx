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
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { mixPose, poses, type Pose } from "./poses";

gsap.registerPlugin(ScrollTrigger);

const FRONT = stillUrl("front", flavors[0]?.slug ?? "");
const AD = stillUrl("ad", flavors[0]?.slug ?? "");
const FLAVOR_STILLS = flavors.map((flavor) => stillUrl("front", flavor.slug));
const STILLS = [FRONT, AD, ...FLAVOR_STILLS];
const DESKTOP = "(min-width: 48rem)";
/** Ohne Intro-Frames nach dieser Zeit direkt das Standbild zeigen */
const INTRO_TIMEOUT_MS = 1200;
/** Scrollgeschwindigkeit (px/s), bei der die Flasche voll in den Schwung kippt */
const LEAN_VELOCITY = 2500;

type IntroState = "pending" | "playing" | "done";

/**
 * Bühne und Scroll-Choreografie der Startseite (docs/aufbau.md, docs/flasche.md).
 * Desktop: Flasche rechts fixiert. Mobil: Flasche klebt oben, Text scrollt darüber und die
 * Flasche tritt zurück. Beim Laden stellt eine Hand die Flasche in den Hero (intro-place).
 * Reduced Motion: kein Intro, Standbilder mit kurzer Überblendung.
 */
export function HomeScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const stageBox = useRef<HTMLDivElement>(null);
  const poseBox = useRef<HTMLDivElement>(null);
  const leanBox = useRef<HTMLDivElement>(null);
  const floatBox = useRef<HTMLDivElement>(null);
  const stage = useRef<BottleStageHandle>(null);
  const intro = useRef<IntroState>("pending");
  const renderRef = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [loadRest, setLoadRest] = useState(false);

  const introSeq = useFrameSequence("intro-place", { enabled: !reduced });
  const turnAd = useFrameSequence("turn-ad", { stillOnly: reduced });
  const nutrition = useFrameSequence("turn-nutrition", { enabled: loadRest, stillOnly: reduced });
  const seal = useFrameSequence("zoom-seal", { enabled: loadRest, stillOnly: reduced });
  const sequences = useMemo(
    () => ({
      "intro-place": introSeq,
      "turn-ad": turnAd,
      "turn-nutrition": nutrition,
      "zoom-seal": seal,
    }),
    [introSeq, turnAd, nutrition, seal],
  );

  // Scroll-Choreografie
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const scene = (name: string) => el.querySelector<HTMLElement>(`[data-scene="${name}"]`);
    const why = scene("why");
    const flavorScene = scene("flavors");
    const coldBrew = scene("cold-brew");
    const sustainability = scene("sustainability");
    const track = el.querySelector<HTMLElement>("[data-flavor-track]");
    const poseEl = poseBox.current;
    const leanEl = leanBox.current;
    const floatEl = floatBox.current;
    if (!why || !flavorScene || !coldBrew || !sustainability || !track) return;
    if (!poseEl || !leanEl || !floatEl) return;

    const show = (a: StageSource, b?: StageSource, mix?: number) => stage.current?.show(a, b, mix);
    const mm = gsap.matchMedia();

    mm.add({ desktop: DESKTOP, mobile: `not all and ${DESKTOP}` }, (context) => {
      const desktop = Boolean(context.conditions?.desktop);
      const arrive = desktop ? "top top" : "top 45%";
      const heroTilt = readNumberToken("--stage-hero-tilt", 0);
      const heroShift = desktop ? 0 : readNumberToken("--stage-hero-shift-mobile", 0);
      const triggers: ScrollTrigger[] = [];

      const P = poses(desktop, heroTilt, heroShift);
      const applyPose = (pose: Pose) =>
        gsap.set(poseEl, {
          xPercent: pose.x,
          yPercent: pose.y,
          scale: pose.scale,
          rotation: pose.rotation,
          opacity: pose.opacity,
        });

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

      const cleanup = () => {
        gsap.set([track, poseEl, leanEl, floatEl], { clearProps: "transform,opacity" });
        stageBox.current?.removeAttribute("data-receded");
        triggers.forEach((trigger) => trigger.kill());
      };

      if (reduced) {
        intro.current = "done";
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
          [coldBrew, { sequence: "turn-nutrition", progress: 1 }],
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
        applyPose({ ...P.why, x: 0, scale: 1 });
        show({ still: FRONT });
        renderRef.current = () => {};
        return cleanup;
      }

      const lastIndex = Math.max(FLAVOR_STILLS.length - 1, 0);
      const flavorEase = easeFromToken("--ease-out");
      const flavorDuration = readDurationToken("--dur-flavor", 0.65);
      // Angezeigte Sorten-Position (Kommazahl) und Ziel (ganze Sorte)
      const flavor = { pos: 0, target: 0 };
      let flavorTween: gsap.core.Tween | null = null;

      const segment = (trigger: HTMLElement, start: string, end: string) => {
        const st = ScrollTrigger.create({ trigger, start, end, onUpdate: render });
        triggers.push(st);
        return st;
      };

      const toAd = segment(why, "top bottom", arrive);
      const backFromAd = segment(flavorScene, "top bottom", "top top");
      const flavorRun = segment(flavorScene, "top top", desktop ? "bottom bottom" : "bottom top");
      const toNutrition = segment(coldBrew, "top bottom", arrive);
      const toSeal = segment(sustainability, "top bottom", arrive);
      // Sektion 5 hält 50 dvh an. In der zweiten Hälfte verlässt die Flasche die Bühne, vor dem FAQ.
      const exit = segment(sustainability, "top -25%", "top -50%");

      const placeTrack = () => {
        if (!desktop) return;
        const parent = track.parentElement;
        const distance = parent ? Math.max(track.scrollWidth - parent.clientWidth, 0) : 0;
        gsap.set(track, { x: lastIndex > 0 ? -(flavor.pos / lastIndex) * distance : 0 });
      };

      const showFlavor = () => {
        const index = Math.min(Math.floor(flavor.pos), lastIndex);
        const a = FLAVOR_STILLS[index] ?? FRONT;
        const b = FLAVOR_STILLS[index + 1] ?? a;
        show({ still: a }, { still: b }, flavor.pos - index);
      };

      // Desktop: Scroll wählt die Sorte, der Wechsel selbst ist ein kurzer, gezielter Sprung
      const goToFlavor = (target: number) => {
        if (target === flavor.target) return;
        flavor.target = target;
        flavorTween?.kill();
        flavorTween = gsap.to(flavor, {
          pos: target,
          duration: flavorDuration,
          ease: flavorEase,
          onUpdate: () => {
            placeTrack();
            if (inFlavors()) showFlavor();
          },
        });
      };

      const inFlavors = () =>
        toNutrition.progress === 0 && (flavorRun.progress > 0 || backFromAd.progress >= 1);

      function render() {
        if (exit.progress > 0) {
          applyPose(mixPose(P.sustainability, P.exit, exit.progress));
        } else if (toSeal.progress > 0) {
          applyPose(mixPose(P.coldBrew, P.sustainability, toSeal.progress));
        } else if (toNutrition.progress > 0) {
          applyPose(mixPose(P.flavors, P.coldBrew, toNutrition.progress));
        } else if (backFromAd.progress > 0) {
          applyPose(mixPose(P.why, P.flavors, backFromAd.progress));
        } else {
          applyPose(mixPose(P.hero, P.why, toAd.progress));
        }

        if (toSeal.progress > 0) {
          show({ sequence: "zoom-seal", progress: toSeal.progress });
        } else if (toNutrition.progress > 0) {
          show({ sequence: "turn-nutrition", progress: toNutrition.progress });
        } else if (inFlavors()) {
          if (desktop) goToFlavor(Math.round(flavorRun.progress * lastIndex));
          showFlavor();
        } else if (backFromAd.progress > 0) {
          show({ sequence: "turn-ad", progress: 1 - backFromAd.progress });
        } else if (toAd.progress > 0) {
          intro.current = "done";
          setLoadRest(true);
          show({ sequence: "turn-ad", progress: toAd.progress });
        } else if (intro.current === "done") {
          show({ still: FRONT });
        }
        // Sonst läuft gerade das Intro und zeichnet selbst
      }

      // Schwung: Flasche lehnt sich in die Scrollrichtung und federt zurück
      const leanMax = readNumberToken("--stage-lean-max", 0);
      const leanTo = gsap.quickTo(leanEl, "rotation", {
        duration: readDurationToken("--dur-slow", 0.9),
        ease: easeFromToken("--ease-out"),
      });
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const v = Math.max(Math.min(self.getVelocity() / LEAN_VELOCITY, 1), -1);
            leanTo(v * leanMax);
          },
        }),
      );
      const settle = () => leanTo(0);
      ScrollTrigger.addEventListener("scrollEnd", settle);

      // Schweben im Stand
      const floatTween = gsap.to(floatEl, {
        yPercent: -readNumberToken("--stage-float-y", 0),
        rotation: readNumberToken("--stage-float-rotation", 0),
        duration: readDurationToken("--dur-float", 3.2),
        ease: easeFromToken("--ease-float"),
        yoyo: true,
        repeat: -1,
      });

      const onSwipe = () => {
        const max = track.scrollWidth - track.clientWidth;
        flavor.pos = max > 0 ? (track.scrollLeft / max) * lastIndex : 0;
        render();
      };
      if (!desktop) track.addEventListener("scroll", onSwipe, { passive: true });

      // Mitten auf der Seite geladen: kein Intro
      if (window.scrollY > 0) intro.current = "done";
      renderRef.current = render;
      render();

      return () => {
        track.removeEventListener("scroll", onSwipe);
        ScrollTrigger.removeEventListener("scrollEnd", settle);
        flavorTween?.kill();
        floatTween.kill();
        cleanup();
      };
    });

    return () => {
      mm.revert();
      renderRef.current = () => {};
    };
  }, [reduced]);

  // Intro: Hand stellt die Flasche in den Hero. Zeitgesteuert, einmal pro Seitenaufruf.
  useEffect(() => {
    if (reduced) {
      intro.current = "done";
      return;
    }
    if (intro.current !== "pending") return;

    if (!introSeq.ready) {
      const timeout = window.setTimeout(() => {
        if (intro.current !== "pending") return;
        intro.current = "done";
        renderRef.current();
      }, INTRO_TIMEOUT_MS);
      return () => window.clearTimeout(timeout);
    }

    intro.current = "playing";
    const progress = { value: 0 };
    const tween = gsap.to(progress, {
      value: 1,
      duration: readDurationToken("--dur-intro", 1.8),
      ease: "none",
      onUpdate: () => {
        if (intro.current !== "playing") return;
        stage.current?.show({ sequence: "intro-place", progress: progress.value });
      },
      onComplete: () => {
        if (intro.current === "playing") intro.current = "done";
        renderRef.current();
      },
    });
    return () => {
      tween.kill();
      // Effekt läuft erneut (z. B. Strict Mode): Intro darf neu starten
      if (intro.current === "playing") intro.current = "pending";
    };
  }, [reduced, introSeq.ready]);

  return (
    <div ref={root} className="relative isolate">
      <div
        ref={stageBox}
        className="pointer-events-none sticky top-0 z-10 -mb-[45dvh] h-[45dvh] origin-top transition-[scale,opacity] duration-(--dur-base) ease-out data-receded:scale-(--stage-recede-scale) data-receded:opacity-(--stage-recede-opacity) md:-mb-[100dvh] md:ml-[50%] md:h-dvh md:w-1/2 md:p-gutter"
      >
        <div ref={poseBox} className="size-full">
          <div ref={leanBox} className="size-full">
            <div ref={floatBox} className="size-full">
              <BottleStage
                ref={stage}
                sequences={sequences}
                stills={STILLS}
                fallbackStill={FRONT}
              />
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
