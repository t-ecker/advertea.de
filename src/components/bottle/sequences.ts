/** Sequenz-IDs der Startseite (siehe docs/flasche.md). */
export type SequenceId =
  "intro-place" | "hero-rise" | "turn-front" | "turn-back" | `flavor-${string}`;

/** Inhalt von public/bottle/<id>/manifest.json */
export type SequenceManifest = {
  tiers: Record<string, { count: number }>;
};

export const BOTTLE_BASE_PATH = "/bottle";

export function manifestUrl(id: SequenceId): string {
  return `${BOTTLE_BASE_PATH}/${id}/manifest.json`;
}

/** Frames sind 1-basiert: f_001.webp … */
export function frameUrl(id: SequenceId, tier: string, index: number): string {
  return `${BOTTLE_BASE_PATH}/${id}/${tier}/f_${String(index + 1).padStart(3, "0")}.webp`;
}

export type StillKind = "front" | "ad" | "back" | "flavor";

export function stillUrl(kind: StillKind, flavorSlug: string): string {
  return `${BOTTLE_BASE_PATH}/stills/${kind}-${flavorSlug}.webp`;
}

const MAX_SEQUENCE_DPR = 1.5;

/**
 * Kleinste Größe, die die benötigte Pixelbreite abdeckt, sonst die größte.
 * Pixeldichte wird bei 1,5 gedeckelt: Bei einer bewegten Flasche sieht man den Unterschied zu 2x
 * kaum, entpackte Frames brauchen aber Breite × Höhe × 4 Byte Speicher (120 Frames!).
 */
export function pickTier(manifest: SequenceManifest, cssWidth: number, dpr: number): string | null {
  const widths = Object.keys(manifest.tiers)
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  if (widths.length === 0) return null;
  const needed = cssWidth * Math.min(dpr, MAX_SEQUENCE_DPR);
  const tier = widths.find((w) => w >= needed) ?? widths[widths.length - 1];
  return String(tier);
}

/**
 * Ladereihenfolge grob nach fein: erst erstes und letztes Frame,
 * dann Stützstellen mit halbierter Schrittweite, bis alle Lücken gefüllt sind.
 */
export function coarseToFineOrder(count: number): number[] {
  if (count <= 0) return [];
  const order: number[] = [0];
  const seen = new Set(order);
  const push = (i: number) => {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  push(count - 1);
  let step = 2 ** Math.floor(Math.log2(Math.max(count - 1, 1)));
  while (step >= 1) {
    for (let i = 0; i < count; i += step) push(i);
    step /= 2;
  }
  return order;
}
