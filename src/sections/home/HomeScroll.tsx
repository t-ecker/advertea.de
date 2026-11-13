"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { setScrollInputFilter, useLenis } from "@/components/providers/SmoothScroll";
import {
  BottleStage,
  stillUrl,
  useFrameSequence,
  type BottleStageHandle,
  type StageSource,
} from "@/components/bottle";
import { frameProgress, TURN_BACK_ANGLES } from "@/components/bottle/timing";
import { setCursorColor } from "@/components/ui/Cursor";
import { flavors } from "@/content/flavors";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { easeFromToken } from "@/lib/ease";
import { readDurationToken, readNumberToken } from "@/lib/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FLAVOR_EVENT } from "./FlavorShape";
import { mixPose, poses, type Pose } from "./poses";

gsap.registerPlugin(ScrollTrigger);

const FRONT = stillUrl("front", flavors[0]?.slug ?? "");
const AD = stillUrl("ad", flavors[0]?.slug ?? "");
// Standbilder 1440 × 1920. Im Standbild back-* liegt der Glasboden bei Zeile 1578
const STILL_SIZE = { width: 1440, height: 1920 };
const BACK_BASE = 1705;
// Rückseite nah (Nachhaltigkeit): letztes Bild von turn-back
const BACK = stillUrl("back", flavors.at(-1)?.slug ?? "");
// Sorten-Sektion: Render mit der Sortenfarbe im Glas (letztes Bild von turn-front), sonst Front
// Sorten ohne Render zeigen ein Platzhalter-Frontbild (npm run frames:placeholder)
const FLAVOR_STILLS = flavors.map((flavor) =>
  stillUrl(flavor.stageStill === "flavor" ? "flavor" : "front", flavor.slug),
);
const STILLS = [FRONT, AD, BACK, ...FLAVOR_STILLS];
const FLIGHT_STILLS = [FRONT];
const DESKTOP = "(min-width: 48rem)";
/** Ohne Intro-Frames nach dieser Zeit direkt das Standbild zeigen */
const INTRO_TIMEOUT_MS = 1200;
/**
 * Geometrie der Sequenz hero-rise (quadratisch, in 1920 Einheiten, gerendert in 2880):
 * liegende Flasche in Frame 1, gemessen am Alpha-Umriss. Das letzte Frame ist ad-* mittig im
 * Quadrat (links und rechts 240 Rand). Bei einem neuen Render neu messen.
 */
const RISE = { size: 1920, length: 1457.3, center: { x: 949.3, y: 959 } };
/** hero-liegend.png: Anteil der Flaschenlänge an der Bildbreite (2368 von 2400, Flasche mittig) */
const HERO_BOTTLE_SHARE = 2368 / 2400;
/**
 * Die Bühne wird per Pose hochskaliert: Canvas entsprechend höher auflösen. Pro Abschnitt nur so
 * hoch wie nötig, denn ist das Canvas feiner als der Bildschirm, verkleinert der Browser es beim
 * Zeichnen und es wird wieder weicher. Bis Sektion 3 reicht die größte Pose dort, ab der Drehung
 * zu Sektion 4 (Nahaufnahme) die von Sektion 4
 */
const STAGE_POSES = poses(true, 0, 0);
const STAGE_RESOLUTION = {
  normal: Math.max(STAGE_POSES.why.scale, STAGE_POSES.flavors.scale),
  close: STAGE_POSES.sustainability.scale,
};
/** Bühnen-Standbild: Seitenverhältnis Breite / Höhe */
const STILL_ASPECT = 1440 / 1920;
/** Bildbreiten für die Wahl der Frame-Größe in diesen Schritten runden (weniger Neuladen) */
const SIZE_STEP = 128;
/** Scrollgeschwindigkeit (px/s), bei der die Flasche voll in den Schwung kippt */
const LEAN_VELOCITY = 2500;

type IntroState = "pending" | "playing" | "done";

/**
 * Größte angezeigte Bildbreite in CSS-Pixeln, damit die Sequenzen die passende Größe laden statt
 * nach Fensterbreite (mobil ist die Flasche nur ca. 300 px breit).
 * stage: Standbild-Format in der Bühne bei der größten Pose. flight: Quadrat von hero-rise, am
 * Start (Hero-Bild) oder am Ziel. Neu gemessen bei Größenänderung, gerundet auf SIZE_STEP.
 */
function useDisplaySizes(
  root: RefObject<HTMLElement | null>,
  stageBox: RefObject<HTMLElement | null>,
) {
  const [sizes, setSizes] = useState<{ stage: number; flight: number } | null>(null);
  useEffect(() => {
    const measure = () => {
      const box = stageBox.current;
      const hero = root.current?.querySelector<HTMLElement>("[data-hero-image]");
      if (!box) return;
      const style = getComputedStyle(box);
      const w = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const h = box.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const P = poses(window.matchMedia(DESKTOP).matches, 0, 0);
      const maxScale = Math.max(...Object.values(P).map((pose) => pose.scale));
      const still = Math.min(w, h * STILL_ASPECT);
      const heroSquare = hero
        ? ((hero.offsetWidth * HERO_BOTTLE_SHARE) / RISE.length) * RISE.size
        : 0;
      const round = (px: number) => Math.ceil(px / SIZE_STEP) * SIZE_STEP;
      const next = {
        stage: round(still * maxScale),
        flight: round(Math.max(heroSquare, (still / STILL_ASPECT) * P.why.scale)),
      };
      setSizes((prev) =>
        prev && prev.stage === next.stage && prev.flight === next.flight ? prev : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (stageBox.current) observer.observe(stageBox.current);
    return () => observer.disconnect();
  }, [root, stageBox]);
  return sizes;
}

/**
 * Hand-Intro vorerst aus: Es legt die Bühnen-Flasche hin, im Hero liegt aber jetzt die eigene
 * Flasche (HeroBottle). Wieder an, wenn der Übergang Hero → Sektion 2 gebaut ist.
 */
const INTRO_ENABLED = false;

/** Intro nur beim echten Laden der Seite, nicht nach Navigation innerhalb der Seite */
let introPlayed = !INTRO_ENABLED;

/** Tasten, die scrollen würden */
const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

/**
 * Bühne und Scroll-Choreografie der Startseite (docs/aufbau.md, docs/flasche.md).
 * Desktop: Flasche rechts fixiert. Mobil: Flasche klebt oben, Text scrollt darüber und die
 * Flasche tritt zurück. Beim Laden stellt eine Hand die Flasche an ihre aktuelle Position
 * (intro-place), der Rest der Seite liegt so lange unter einem hellen Overlay.
 * Reduced Motion: kein Intro, Standbilder mit kurzer Überblendung.
 */
export function HomeScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const stageBox = useRef<HTMLDivElement>(null);
  const poseBox = useRef<HTMLDivElement>(null);
  const spinBox = useRef<HTMLDivElement>(null);
  const stage = useRef<BottleStageHandle>(null);
  const flightBox = useRef<HTMLDivElement>(null);
  const flightStage = useRef<BottleStageHandle>(null);
  const intro = useRef<IntroState>(introPlayed ? "done" : "pending");
  const [overlay, setOverlay] = useState(() => !introPlayed);
  const lenis = useLenis();
  const renderRef = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [loadRest, setLoadRest] = useState(false);
  const [closeUp, setCloseUp] = useState(false);
  /** Scrollposition, an der Sektion 2 steht (Ende des Flugs). Dort bremst ein langer Scroll ab */
  const whyStop = useRef<number | null>(null);
  const sizes = useDisplaySizes(root, stageBox);

  const introSeq = useFrameSequence("intro-place", { enabled: INTRO_ENABLED && !reduced });
  const heroRise = useFrameSequence("hero-rise", {
    enabled: !reduced && sizes !== null,
    displayWidth: sizes?.flight,
  });
  const flightSequences = useMemo(() => ({ "hero-rise": heroRise }), [heroRise]);
  const rest = {
    enabled: loadRest && sizes !== null,
    displayWidth: sizes?.stage,
    stillOnly: reduced,
  };
  const turnFront = useFrameSequence("turn-front", rest);
  const turnBack = useFrameSequence("turn-back", rest);
  const sequences = useMemo(
    () => ({
      "intro-place": introSeq,
      "turn-front": turnFront,
      "turn-back": turnBack,
    }),
    [introSeq, turnFront, turnBack],
  );

  // Scroll-Choreografie
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const scene = (name: string) => el.querySelector<HTMLElement>(`[data-scene="${name}"]`);
    const why = scene("why");
    const flavorScene = scene("flavors");
    const sustainability = scene("sustainability");
    const track = el.querySelector<HTMLElement>("[data-flavor-track]");
    const poseEl = poseBox.current;
    const spinEl = spinBox.current;
    const heroImage = el.querySelector<HTMLElement>("[data-hero-image]");
    const heroShadows = el.querySelector<HTMLElement>("[data-hero-shadows]");
    const heroLink = el.querySelector<HTMLElement>("[data-hero-bottle] a");
    const heroText = el.querySelector<HTMLElement>('[data-scene="hero"] h1');
    const flightEl = flightBox.current;
    if (!heroImage || !heroShadows || !heroLink || !heroText || !flightEl) return;
    if (!why || !flavorScene || !sustainability || !track) return;
    if (!poseEl || !spinEl) return;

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
        gsap.set([track, poseEl, spinEl, heroText, flightEl], {
          clearProps: "transform,opacity,visibility",
        });
        gsap.set([heroImage, heroShadows, heroLink], {
          clearProps: "opacity,visibility,pointerEvents",
        });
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
          [flavorScene, { still: FLAVOR_STILLS[0] ?? FRONT }],
          [sustainability, { still: BACK }],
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
        applyPose({ ...P.why, x: 0, scale: 1, opacity: 0 });
        // Im Hero liegt die eigene Flasche, die Bühne erscheint erst ab Sektion 2
        triggers.push(
          ScrollTrigger.create({
            trigger: why,
            start: "top center",
            end: "max",
            onEnter: () => gsap.set(poseEl, { opacity: 1 }),
            onLeaveBack: () => gsap.set(poseEl, { opacity: 0 }),
          }),
        );
        show({ still: FRONT });
        renderRef.current = () => {};
        return cleanup;
      }

      const lastIndex = Math.max(FLAVOR_STILLS.length - 1, 0);
      const flavorEase = easeFromToken("--ease-out");
      // target: gewählte Sorte, label: gezeigtes Etikett
      const flavor = { target: 0, label: 0 };
      let spin: gsap.core.Timeline | null = null;
      const shift = readNumberToken("--stage-flavor-shift", 0);
      // Flasche ist kurz nach dem Farbwechsel wieder an ihrem Platz, nur minimal versetzt
      const outDuration = readDurationToken("--dur-flavor-out", 0.22);
      const inDuration = readDurationToken("--dur-flavor-in", 0.26);
      const blurFactor = readNumberToken("--stage-motion-blur", 0);
      const easeIn = easeFromToken("--ease-in");

      const segment = (trigger: HTMLElement, start: string, end: string) => {
        const st = ScrollTrigger.create({ trigger, start, end, onUpdate: render });
        triggers.push(st);
        return st;
      };

      // Hero → Sektion 2: Die Hero-Flasche fliegt an ihren Platz, richtet sich auf und dreht dabei
      // zur Werbefläche (hero-rise, endet pixelgleich mit dem Standbild ad-*).
      // Desktop: Sektion 2 steht schon fest, wenn ihre Oberkante bei --why-stick liegt (WhyAds),
      // dort ist auch der Flug fertig
      const whyArrive = desktop ? `top ${readNumberToken("--why-stick", 0)}%` : arrive;
      const flight = segment(why, "top bottom", whyArrive);
      whyStop.current = desktop ? flight.end : null;
      // Sektion 2 → Sorten: Flasche dreht über die Rückseite zur Front, die Sortenfarbe steigt im
      // Glas auf (turn-front, endet pixelgleich mit dem Standbild flavor-*)
      const backFromAd = segment(flavorScene, "top bottom", "top top");
      const flavorRun = segment(flavorScene, "top top", desktop ? "bottom bottom" : "bottom top");
      // Sorten → Nachhaltigkeit: Flasche dreht zur Rückseite und zoomt auf das Etikett
      const toBack = segment(sustainability, "top bottom", arrive);

      // Desktop: Panels liegen übereinander. Das aktive zeigt seinen Text sofort,
      // seine Farbfläche blendet über die vorige (CSS in Flavors.tsx).
      const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-flavor]"));
      const setActive = (target: number) =>
        panels.forEach((panel, index) => panel.toggleAttribute("data-active", index === target));

      const showFlavor = () => show({ still: FLAVOR_STILLS[flavor.label] ?? FRONT });

      // Sortenwechsel: Flasche fährt rechts raus, wechselt dort das Etikett und kommt wieder rein.
      // Die Unschärfe folgt der Geschwindigkeit (Strecke pro Frame).
      let lastX = 0;
      const motionBlur = () => {
        const x = ((Number(gsap.getProperty(spinEl, "xPercent")) || 0) / 100) * spinEl.offsetWidth;
        stage.current?.setMotionBlur(Math.abs(x - lastX) * blurFactor);
        lastX = x;
      };
      const spinTo = (target: number) => {
        spin?.kill();
        spin = gsap
          .timeline({
            onUpdate: motionBlur,
            onComplete: () => stage.current?.setMotionBlur(0),
          })
          .to(spinEl, { xPercent: shift, duration: outDuration, ease: easeIn })
          .add(() => {
            flavor.label = target;
            updateCursor();
            if (inFlavors()) showFlavor();
          })
          .to(spinEl, { xPercent: 0, duration: inDuration, ease: flavorEase });
      };

      const chooseFlavor = (target: number) => {
        if (target === flavor.target) return;
        flavor.target = target;
        // Form in Sektion 3 blendet in Farbe und Charakter über (FlavorShape)
        window.dispatchEvent(new CustomEvent(FLAVOR_EVENT, { detail: target }));
        spinTo(target);
        if (desktop) setActive(target);
      };

      // Desktop: Sorte aus dem Scroll. Jede Sorte bekommt gleich viel Scrollstrecke
      // (--flavor-step), vorwärts wie rückwärts an derselben Stelle
      const flavorFromScroll = () =>
        Math.min(Math.max(Math.floor(flavorRun.progress * (lastIndex + 1)), 0), lastIndex);

      // Flug: Start = liegendes Hero-Bild (scrollt mit), Ziel = Bühnen-Flasche in Pose „why“.
      // Beide als Quadrat der Sequenz in Viewport-Pixeln, pro Frame neu gemessen.
      const recedeOpacity = readNumberToken("--hero-text-recede-opacity", 0.15);
      const recedeScale = readNumberToken("--hero-text-recede-scale", 0.96);
      // Gemessen nur beim Start und bei Refresh, nicht pro Frame (kein Layout-Lesen beim Scrollen).
      // Start in Dokument-Koordinaten (scrollt mit), Ziel im Viewport (Bühne klebt oben).
      type Box = { x: number; y: number; size: number };
      let from: Box = { x: 0, y: 0, size: 1 };
      let to: Box = { x: 0, y: 0, size: 1 };
      let flightBase = 1;
      const measureFlight = () => {
        const r = heroImage.getBoundingClientRect();
        const unit = (r.width * HERO_BOTTLE_SHARE) / RISE.length;
        from = {
          x: r.left + r.width / 2 - RISE.center.x * unit,
          y: r.top + window.scrollY + r.height / 2 - RISE.center.y * unit,
          size: RISE.size * unit,
        };
        const box = stageBox.current;
        const rect = box?.getBoundingClientRect();
        const style = box ? getComputedStyle(box) : null;
        const w = poseEl.offsetWidth;
        const h = poseEl.offsetHeight;
        const cx = (rect?.left ?? 0) + parseFloat(style?.paddingLeft ?? "0") + w / 2;
        const cy = parseFloat(style?.paddingTop ?? "0") + h / 2;
        // Das Standbild ist so hoch wie das Quadrat der Sequenz und liegt mittig darin
        const size = (Math.min(w, h * STILL_ASPECT) / STILL_ASPECT) * P.why.scale;
        to = {
          x: cx + (P.why.x / 100) * w - size / 2,
          y: cy + (P.why.y / 100) * h - size / 2,
          size,
        };
        // Feste Grundgröße fürs Canvas (Auflösung), skaliert wird per Transform
        flightBase = Math.max(from.size, to.size);
        gsap.set(flightEl, { width: flightBase, height: flightBase });
      };
      measureFlight();

      const renderFlight = () => {
        const p = flight.progress;
        const k = p * p * (3 - 2 * p);
        const flying = p > 0 && p < 1;
        if (flying) {
          const a = { ...from, y: from.y - window.scrollY };
          const b = to;
          const size = a.size + (b.size - a.size) * k;
          gsap.set(flightEl, {
            x: a.x + (b.x - a.x) * k,
            y: a.y + (b.y - a.y) * k,
            scale: size / flightBase,
            transformOrigin: "0 0",
            autoAlpha: 1,
          });
          flightStage.current?.show({ sequence: "hero-rise", progress: p });
        } else {
          gsap.set(flightEl, { autoAlpha: 0 });
        }
        gsap.set(heroImage, { autoAlpha: p > 0 ? 0 : 1 });
        gsap.set(heroShadows, { opacity: 1 - Math.min(p / 0.2, 1) });
        gsap.set(heroLink, { pointerEvents: p > 0 ? "none" : "auto" });
        gsap.set(heroText, {
          // Gegen Ende des Flugs verschwindet der Hero-Text ganz (Sektion 2 steht früher fest)
          opacity: (1 - (1 - recedeOpacity) * k) * (1 - Math.max(0, (p - 0.6) / 0.4)),
          scale: 1 - (1 - recedeScale) * k,
          transformOrigin: "0% 50%",
        });
      };

      const inFlavors = () =>
        toBack.progress === 0 && (flavorRun.progress > 0 || backFromAd.progress >= 1);

      // Bis Sektion 2 steht die Flasche still, danach schwebt sie (setSteady in render)
      let steady = false;
      let setSteady = (_next: boolean) => {};

      // Cursor-Farbe = Etikett, das die Flasche gerade zeigt: bis Sektion 3 Zitrone, dort die
      // gewählte Sorte, ab der Drehung zu Sektion 4 die letzte Sorte (turn-back)
      let cursorIndex = -1;
      function updateCursor() {
        const index = toBack.progress > 0 ? lastIndex : inFlavors() ? flavor.label : 0;
        if (index === cursorIndex) return;
        cursorIndex = index;
        const token = flavors[index]?.colorToken;
        if (token) setCursorColor(token);
      }

      function render() {
        updateCursor();
        // Bis Sektion 2 steht die Flasche still (kein Schweben, keine Neigung): Sie übernimmt am Ende
        // des Flugs pixelgleich, und Klammer und Linie aus WhyAds sitzen am Werbeblock
        setSteady(backFromAd.progress === 0);
        setCloseUp(toBack.progress > 0);
        if (toBack.progress > 0) {
          applyPose(mixPose(P.flavors, P.sustainability, toBack.progress));
        } else if (backFromAd.progress > 0) {
          applyPose(mixPose(P.why, P.flavors, backFromAd.progress));
        } else {
          // Bühnen-Flasche erst nach dem Flug sichtbar
          applyPose({ ...P.why, opacity: flight.progress >= 1 ? 1 : 0 });
        }
        renderFlight();

        // Ab dem Flug (oder beim Einstieg weiter unten, z. B. Neuladen) die übrigen Sequenzen laden
        if (flight.progress > 0) setLoadRest(true);

        // Während des Intros zeichnet das Intro selbst, die Pose gilt trotzdem
        if (intro.current !== "done") return;

        if (toBack.progress >= 1) {
          show({ still: BACK });
        } else if (toBack.progress > 0) {
          // Sobald das letzte Frame dran wäre: gleich das HD-Standbild (gleiche Pose). Sonst bleibt
          // die Flasche unscharf, bis der Scroll (Lenis läuft aus) den letzten Pixel erreicht
          const progress = frameProgress(TURN_BACK_ANGLES, toBack.progress);
          const lastFrame = 1 - 0.5 / (TURN_BACK_ANGLES.length - 1);
          show(progress >= lastFrame ? { still: BACK } : { sequence: "turn-back", progress });
        } else if (inFlavors()) {
          if (desktop) chooseFlavor(flavorFromScroll());
          showFlavor();
        } else if (backFromAd.progress > 0) {
          show({ sequence: "turn-front", progress: backFromAd.progress });
        } else if (flight.progress >= 1) {
          // Flug fertig: Standbild der Werbefläche (an ihm misst Sektion 2 die Klammer)
          show({ still: AD });
        } else {
          show({ still: FRONT });
        }
      }

      // Schwung und Schweben zeichnet die Bühne im Canvas (setWobble), nicht per CSS: So bleibt die
      // Flasche auch stark vergrößert (Sektion 4) scharf. Die Tweens laufen auf Hilfsobjekten
      const lean = { rotation: 0 };
      const float = { rotation: 0, y: 0 };
      const pushWobble = () =>
        stage.current?.setWobble(lean.rotation + float.rotation, float.y / 100);

      // Schwung: Flasche lehnt sich in die Scrollrichtung und federt zurück
      const leanMax = readNumberToken("--stage-lean-max", 0);
      const leanTo = gsap.quickTo(lean, "rotation", {
        duration: readDurationToken("--dur-slow", 0.9),
        ease: easeFromToken("--ease-out"),
        onUpdate: pushWobble,
      });
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (steady) return;
            const v = Math.max(Math.min(self.getVelocity() / LEAN_VELOCITY, 1), -1);
            leanTo(v * leanMax);
          },
        }),
      );
      const leanBack = () => leanTo(0);
      ScrollTrigger.addEventListener("scrollEnd", leanBack);

      // Schweben im Stand (y in Prozent der Bühnenhöhe)
      const floatTween = gsap.to(float, {
        y: -readNumberToken("--stage-float-y", 0),
        rotation: readNumberToken("--stage-float-rotation", 0),
        duration: readDurationToken("--dur-float", 3.2),
        ease: easeFromToken("--ease-float"),
        yoyo: true,
        repeat: -1,
        onUpdate: pushWobble,
      });
      setSteady = (next) => {
        if (next === steady) return;
        steady = next;
        if (next) {
          floatTween.pause();
          leanTo(0);
          gsap.to(float, {
            y: 0,
            rotation: 0,
            duration: readDurationToken("--dur-base", 0.4),
            ease: easeFromToken("--ease-out"),
            onUpdate: pushWobble,
          });
        } else {
          gsap.killTweensOf(float);
          floatTween.restart();
        }
      };

      const onSwipe = () => {
        const max = track.scrollWidth - track.clientWidth;
        chooseFlavor(Math.round(max > 0 ? (track.scrollLeft / max) * lastIndex : 0));
      };
      if (!desktop) track.addEventListener("scroll", onSwipe, { passive: true });

      if (desktop) setActive(flavor.target);
      // Desktop: Flasche in Sektion 4 so tief, dass der Glasboden (Standbild back-*, Zeile
      // BACK_BASE) mit der Unterkante des Texts links abschließt, bei jeder Fenstergröße
      const alignSustain = () => {
        const text = sustainability.querySelector<HTMLElement>("[data-sustain-text]");
        const box = stageBox.current;
        if (!desktop || !text || !box) return;
        const sticky = text.parentElement ?? text;
        const target =
          text.getBoundingClientRect().bottom -
          sticky.getBoundingClientRect().top +
          readNumberToken("--sustain-bottle-drop", 0) * window.innerHeight;
        const style = getComputedStyle(box);
        const pt = Number.parseFloat(style.paddingTop);
        const w =
          box.clientWidth -
          Number.parseFloat(style.paddingLeft) -
          Number.parseFloat(style.paddingRight);
        const h = box.clientHeight - pt - Number.parseFloat(style.paddingBottom);
        const k = Math.min(w / STILL_SIZE.width, h / STILL_SIZE.height);
        const base = (h - STILL_SIZE.height * k) / 2 + BACK_BASE * k;
        const scale = P.sustainability.scale;
        P.sustainability.y = ((target - pt - h / 2 - (base - h / 2) * scale) / h) * 100;
      };
      alignSustain();

      const onRefresh = () => {
        whyStop.current = desktop ? flight.end : null;
        measureFlight();
        alignSustain();
        render();
      };
      ScrollTrigger.addEventListener("refresh", onRefresh);
      renderRef.current = render;
      render();

      return () => {
        track.removeEventListener("scroll", onSwipe);
        ScrollTrigger.removeEventListener("scrollEnd", leanBack);
        ScrollTrigger.removeEventListener("refresh", onRefresh);
        spin?.kill();
        stage.current?.setMotionBlur(0);
        floatTween.kill();
        gsap.killTweensOf([lean, float]);
        stage.current?.setWobble(0, 0);
        cleanup();
      };
    });

    return () => {
      mm.revert();
      renderRef.current = () => {};
    };
  }, [reduced]);

  // Intro: Hand stellt die Flasche an ihre Position. Zeitgesteuert, einmal pro Seitenaufruf.
  useEffect(() => {
    if (reduced) {
      // Overlay ist per CSS (motion-reduce) ausgeblendet
      intro.current = "done";
      introPlayed = true;
      return;
    }
    if (intro.current !== "pending") return;

    const finish = () => {
      intro.current = "done";
      introPlayed = true;
      renderRef.current();
      setOverlay(false);
    };

    if (!introSeq.ready) {
      const timeout = window.setTimeout(() => {
        if (intro.current === "pending") finish();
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
      onComplete: finish,
    });
    return () => {
      tween.kill();
      // Effekt läuft erneut (z. B. Strict Mode): Intro darf neu starten
      if (intro.current === "playing") intro.current = "pending";
    };
  }, [reduced, introSeq.ready]);

  // Während des Intros nicht scrollen
  useEffect(() => {
    if (!overlay || reduced) return;
    lenis?.stop();
    const block = (event: Event) => {
      if (event instanceof KeyboardEvent && !SCROLL_KEYS.has(event.key)) return;
      event.preventDefault();
    };
    const options = { passive: false } as const;
    window.addEventListener("wheel", block, options);
    window.addEventListener("touchmove", block, options);
    window.addEventListener("keydown", block);
    return () => {
      lenis?.start();
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", block);
    };
  }, [overlay, reduced, lenis]);

  // Weicher Halt bei Sektion 2: Läuft ein Scroll (Mausrad, Trackpad) vorwärts über den Punkt, an
  // dem die Sektion steht, bremst Lenis genau dort ab. Der Rest dieser Geste (auch Trackpad-
  // Schwung) wird verworfen, erst eine neue Geste scrollt weiter. Kein zusätzlicher Scrollweg.
  // Hochscrollen geht jederzeit, Anker-Links und programmatisches Scrollen bleiben unberührt
  useEffect(() => {
    if (!lenis) return;
    const duration = readDurationToken("--dur-scroll-stop", 0.6);
    const gestureGap = readDurationToken("--scroll-stop-gap", 0.2) * 1000;
    const maxHold = readDurationToken("--scroll-stop-max", 0.9) * 1000;
    let lastInput = 0;
    let holding = false;
    let settling = false;
    let release = 0;
    let holdStart = 0;
    let lastDelta = 0;

    const endHold = () => {
      if (!settling) holding = false;
    };
    setScrollInputFilter((data) => {
      const now = performance.now();
      lastInput = now;
      const delta = Math.abs(data.deltaY);
      // Trackpad-Schwung klingt ab. Steigt der Ausschlag wieder deutlich, ist das eine neue Geste.
      // Spätestens nach --scroll-stop-max ist der Halt vorbei, sonst wirkt die Seite hängend
      const rising = !settling && delta >= 6 && delta > lastDelta * 1.5;
      lastDelta = delta;
      if (holding && data.deltaY > 0 && (rising || now - holdStart > maxHold)) {
        holding = false;
        window.clearTimeout(release);
      }
      if (holding && data.deltaY > 0) {
        // Geste läuft noch: verwerfen, erst nach einer Pause wieder frei
        data.event.preventDefault();
        window.clearTimeout(release);
        release = window.setTimeout(endHold, gestureGap);
        return false;
      }
      if (data.deltaY < 0) holding = false;
      return true;
    });

    const onScroll = () => {
      const stop = whyStop.current;
      if (stop === null || holding || performance.now() - lastInput > gestureGap) return;
      if (lenis.direction > 0 && lenis.animatedScroll < stop - 1 && lenis.targetScroll > stop + 1) {
        holding = true;
        settling = true;
        holdStart = performance.now();
        lenis.scrollTo(stop, {
          duration,
          easing: gsap.parseEase(easeFromToken("--ease-out")),
          onComplete: () => {
            settling = false;
            if (performance.now() - lastInput > gestureGap) holding = false;
          },
        });
        window.clearTimeout(release);
        release = window.setTimeout(endHold, gestureGap);
      }
    };
    const offScroll = lenis.on("scroll", onScroll);
    return () => {
      offScroll();
      window.clearTimeout(release);
      setScrollInputFilter(null);
    };
  }, [lenis]);

  return (
    <div ref={root} className="relative isolate overflow-x-clip">
      <div
        data-intro-overlay
        aria-hidden={!overlay}
        className={cn(
          "fixed inset-0 z-30 flex items-end justify-center bg-surface pb-12 transition-opacity duration-(--dur-slow) ease-out motion-reduce:hidden",
          overlay ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <p role="status" className="flex items-center gap-3 text-small text-text-muted">
          <svg
            viewBox="0 0 24 24"
            className="size-5 animate-spinner"
            aria-hidden="true"
            fill="none"
          >
            <circle cx="12" cy="12" r="9" className="stroke-border" strokeWidth="2" />
            <path d="M21 12a9 9 0 0 0-9-9" className="stroke-text" strokeWidth="2" />
          </svg>
          {overlay && ui.loader}
        </p>
      </div>
      <noscript>
        <style>{"[data-intro-overlay]{display:none}"}</style>
      </noscript>

      {/* Eigene Ebene so hoch wie die Sektionen 1–5: Die Bühne klebt darin und endet mit ihr */}
      <div
        data-intro={overlay ? "" : undefined}
        className="pointer-events-none absolute inset-0 z-10 data-intro:z-40"
      >
        <div
          ref={stageBox}
          data-stage-box
          className="sticky top-0 h-[45dvh] origin-top transition-[scale,opacity] duration-(--dur-base) ease-out data-receded:scale-(--stage-recede-scale) data-receded:opacity-(--stage-recede-opacity) md:ml-[50%] md:h-dvh md:w-1/2 md:p-gutter"
        >
          <div ref={poseBox} className="size-full">
            <div ref={spinBox} data-stage-spin className="size-full">
              <BottleStage
                ref={stage}
                sequences={sequences}
                stills={STILLS}
                fallbackStill={FRONT}
                resolution={closeUp ? STAGE_RESOLUTION.close : STAGE_RESOLUTION.normal}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Flug der Hero-Flasche zu Sektion 2 (hero-rise). Fest im Viewport, Lage per Transform */}
      <div
        ref={flightBox}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-10"
      >
        <BottleStage
          ref={flightStage}
          sequences={flightSequences}
          stills={FLIGHT_STILLS}
          fallbackStill={FRONT}
        />
      </div>
      {children}
    </div>
  );
}
