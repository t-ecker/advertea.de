"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  createContext,
  useContext,
  useState,
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
} from "react";
import { readSprings } from "@/lib/springs";
import { readNumberToken } from "@/lib/tokens";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/** Zeigerposition über der Karte, -0,5 bis 0,5, gefedert. Für Inhalte, die gegenläufig gleiten */
type TiltPointer = { x: MotionValue<number>; y: MotionValue<number> };
const TiltContext = createContext<TiltPointer | null>(null);

/**
 * Inhalt einer TiltCard, der gegenläufig zur Maus gleitet (Tiefe). Braucht Luft im Rahmen,
 * z. B. ein Parallax-Foto, das größer ist als sein Rahmen. Außerhalb einer TiltCard: steht still.
 */
export function TiltDepth({ children, className }: { children: ReactNode; className?: string }) {
  const pointer = useContext(TiltContext);
  const [depth] = useState(() => readNumberToken("--tilt-depth", 3));
  const fallback = useMotionValue(0);
  const x = useTransform(pointer?.x ?? fallback, (v) => `${-v * depth * 2}%`);
  const y = useTransform(pointer?.y ?? fallback, (v) => `${-v * depth * 2}%`);
  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

type TiltCardProps = Omit<
  ComponentProps<typeof motion.div>,
  "onPointerMove" | "onPointerLeave" | "onPointerEnter" | "children"
> & { children: ReactNode };

/**
 * Sammelkarten-Effekt für Fotos: Fährt die Maus über die Karte, kippt sie ein paar Grad zur Maus
 * hin, hebt sich leicht, und ein weicher Lichtfleck folgt dem Zeiger. Inhalte in <TiltDepth>
 * gleiten gegenläufig. Beim Verlassen federt alles zurück (ohne Nachschwingen, kein Schwung).
 * Nur Desktop mit Maus. Touch und Reduced Motion: keine Bewegung, die Karte ist ein normales div.
 * Animiert nur transform und opacity. Werte: --tilt-* in tokens.css.
 * Die Karte braucht overflow-hidden (Lichtfleck) und trägt Radius und Größe über className.
 */
export function TiltCard({ children, className, style, ...rest }: TiltCardProps) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const [config] = useState(() => ({
    ...readSprings(),
    max: readNumberToken("--tilt-max", 8),
    lift: readNumberToken("--tilt-lift", 1.02),
    glare: readNumberToken("--tilt-glare-opacity", 0.22),
    perspective: readNumberToken("--tilt-perspective", 900),
  }));

  const options = { visualDuration: config.ui, bounce: 0 };
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const active = useMotionValue(0);
  const x = useSpring(px, options);
  const y = useSpring(py, options);
  const on = useSpring(active, options);

  const rotateY = useTransform(x, (v) => v * config.max * 2);
  const rotateX = useTransform(y, (v) => -v * config.max * 2);
  const scale = useTransform(on, (v) => 1 + (config.lift - 1) * v);
  const glareOpacity = useTransform(on, (v) => v * config.glare);
  // Lichtfleck: großer weicher Kreis, der mit dem Zeiger wandert (nur transform)
  const glareX = useMotionTemplate`${useTransform(x, (v) => v * 100)}%`;
  const glareY = useMotionTemplate`${useTransform(y, (v) => v * 100)}%`;

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
    active.set(1);
  };
  const leave = () => {
    px.set(0);
    py.set(0);
    active.set(0);
  };

  return (
    <TiltContext.Provider value={enabled ? { x, y } : null}>
      <motion.div
        {...rest}
        className={className}
        onPointerMove={move}
        onPointerLeave={leave}
        style={
          enabled
            ? { ...style, rotateX, rotateY, scale, transformPerspective: config.perspective }
            : style
        }
      >
        {children}
        {enabled && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center mix-blend-soft-light"
            style={{ opacity: glareOpacity }}
          >
            <motion.span
              className="size-(--tilt-glare-size) shrink-0 rounded-full bg-on-photo blur-3xl"
              style={{ x: glareX, y: glareY }}
            />
          </motion.span>
        )}
      </motion.div>
    </TiltContext.Provider>
  );
}

/**
 * Sammelkarten-Effekt für freigestellte Flaschen: Statt zu kippen (das würde das flache Render
 * verraten) neigt sich die Flasche zur Maus hin, dreht sich leicht mit (rotateY), folgt ein paar
 * Prozent und hebt sich. Kein Lichtfleck, die Flasche hat keinen Rahmen.
 * Nur Desktop mit Maus, Touch und Reduced Motion: steht. Werte: --tilt-bottle-*.
 */
export function TiltBottle({
  children,
  className,
  origin = "50% 100%",
  strength = 1,
}: {
  children: ReactNode;
  className?: string;
  /** Drehpunkt: stehende Flasche am Boden (Standard), liegende in der Mitte */
  origin?: string;
  /** Faktor auf alle Werte, z. B. 0,5 für die große Flasche im Hero */
  strength?: number;
}) {
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const [config] = useState(() => ({
    ...readSprings(),
    lean: readNumberToken("--tilt-bottle-lean", 2) * strength,
    turn: readNumberToken("--tilt-bottle-turn", 4) * strength,
    follow: readNumberToken("--tilt-bottle-follow", 1) * strength,
    lift: 1 + (readNumberToken("--tilt-bottle-lift", 1.01) - 1) * strength,
    perspective: readNumberToken("--tilt-perspective", 900),
  }));

  const options = { visualDuration: config.ui, bounce: 0 };
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const active = useMotionValue(0);
  const x = useSpring(px, options);
  const y = useSpring(py, options);
  const on = useSpring(active, options);

  const rotate = useTransform(x, (v) => v * config.lean * 2);
  const rotateY = useTransform(x, (v) => v * config.turn * 2);
  const shiftX = useTransform(x, (v) => `${v * config.follow * 2}%`);
  const shiftY = useTransform(y, (v) => `${v * config.follow}%`);
  const scale = useTransform(on, (v) => 1 + (config.lift - 1) * v);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
    active.set(1);
  };
  const leave = () => {
    px.set(0);
    py.set(0);
    active.set(0);
  };

  return (
    <motion.div
      className={className}
      onPointerMove={move}
      onPointerLeave={leave}
      style={
        enabled
          ? {
              rotate,
              rotateY,
              x: shiftX,
              y: shiftY,
              scale,
              transformPerspective: config.perspective,
              transformOrigin: origin,
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
