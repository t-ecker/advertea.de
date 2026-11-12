/**
 * Posen der Flasche pro Sektion (Choreografie, kein Design-Token).
 * x/y in Prozent der Bühnengröße, scale als Faktor, rotation in Grad.
 * Die Hero-Neigung kommt aus --stage-hero-tilt, der mobile Versatz aus --stage-hero-shift-mobile.
 */
export type Pose = { x: number; y: number; scale: number; rotation: number; opacity: number };

export const POSE_KEYS = ["hero", "why", "flavors", "sustainability"] as const;
export type PoseKey = (typeof POSE_KEYS)[number];

export function poses(desktop: boolean, heroTilt: number, heroShift: number) {
  return {
    // Im Hero liegt die eigene Flasche (HeroBottle). Die Bühnen-Flasche blendet erst zu
    // Sektion 2 ein, bis der Scroll-Übergang gebaut ist.
    hero: { x: heroShift, y: 0, scale: 1, rotation: heroTilt, opacity: 0 },
    // Desktop: groß und rechts, Werbefläche fast in Bildschirmhöhe (Vorlage Sektion 2)
    why: { x: desktop ? 8 : 0, y: 0, scale: desktop ? 1.4 : 1.06, rotation: 0, opacity: 1 },
    // Desktop: etwas kleiner und links von der Mitte, Platz für die Form hinter der Flasche
    flavors: {
      x: desktop ? -12 : 0,
      y: desktop ? 3 : 4,
      scale: desktop ? 0.86 : 1,
      rotation: 0,
      opacity: 1,
    },
    // Rückseite nah (Standbild back-*, Bio-Siegel vorne): groß, rechts, oben angeschnitten.
    // Der Render ist nicht gezoomt (Flasche so groß wie vorne), der Zoom kommt nur von hier.
    // Desktop: y rechnet HomeScroll so, dass der Glasboden mit dem Text links abschließt
    sustainability: {
      x: 0,
      y: desktop ? -1 : 0,
      scale: desktop ? 3 : 2.3,
      rotation: 0,
      opacity: 1,
    },
  } satisfies Record<PoseKey, Pose>;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  const k = smooth(Math.min(Math.max(t, 0), 1));
  const lerp = (from: number, to: number) => from + (to - from) * k;
  return {
    x: lerp(a.x, b.x),
    y: lerp(a.y, b.y),
    scale: lerp(a.scale, b.scale),
    rotation: lerp(a.rotation, b.rotation),
    opacity: lerp(a.opacity, b.opacity),
  };
}
