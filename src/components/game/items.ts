import { stillUrl } from "@/components/bottle/sequences";
import { images, type ImageSlot } from "@/content/images";
import { readToken } from "@/lib/tokens";

/**
 * Fallende Dinge im Mini-Game. Advertea-Flaschen sind die echten Renders (Standbild front-*),
 * die Gegner (Limo, Energy-Drink, Eis-Latte: zu süß oder zu teuer) sind Fotos aus images.ts.
 * Solange ein Foto fehlt, zeichnet das Spiel den Gegner als schattierten Vektor.
 * Alles wird einmal hochaufgelöst in ein Canvas vorgezeichnet (bake), danach nur drawImage.
 */
export type BadKind = "soda" | "energy" | "latte";

/** Größe im Spielfeld (Spielfeld-Pixel). Flasche im Seitenverhältnis des Renders */
const BOTTLE_HEIGHT = 26;
/** Alpha-Umriss der Flasche in den Standbildern (1440 × 1920, docs/render-auftrag-zitrone.md) */
const BOTTLE_CROP = { x: 484, y: 246, w: 472, h: 1459 };
export const BOTTLE_SIZE = {
  w: (BOTTLE_HEIGHT * BOTTLE_CROP.w) / BOTTLE_CROP.h,
  h: BOTTLE_HEIGHT,
};
export const BAD_SIZE: Record<BadKind, { w: number; h: number }> = {
  soda: { w: 9.5, h: 25 },
  energy: { w: 7.5, h: 19 },
  latte: { w: 10, h: 18 },
};

/** Im Spiel werden alle Dinge mit diesem Faktor gezeichnet (Trefferfläche ebenso) */
export const ITEM_SCALE = 0.72;

/** Vorzeichnen in dieser Auflösung (Bildpunkte pro Spielfeld-Pixel), reicht für Retina */
const BAKE_DENSITY = 12;

function canvasFor(size: { w: number; h: number }) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(size.w * BAKE_DENSITY);
  canvas.height = Math.ceil(size.h * BAKE_DENSITY);
  const ctx = canvas.getContext("2d");
  ctx?.scale(BAKE_DENSITY, BAKE_DENSITY);
  return { canvas, ctx };
}

/** Echte Flasche: Standbild laden, auf die Flasche zuschneiden und verkleinern */
export async function bakeBottle(slug: string): Promise<HTMLCanvasElement | null> {
  const img = new Image();
  img.src = stillUrl("front", slug);
  try {
    await img.decode();
  } catch {
    return null;
  }
  const { canvas, ctx } = canvasFor(BOTTLE_SIZE);
  if (!ctx) return null;
  ctx.imageSmoothingQuality = "high";
  const { x, y, w, h } = BOTTLE_CROP;
  ctx.drawImage(img, x, y, w, h, 0, 0, BOTTLE_SIZE.w, BOTTLE_SIZE.h);
  return canvas;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Zylinder-Schattierung: dunkle Ränder, heller Streifen links (wirkt rund) */
function shadeCylinder(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const ink = readToken("--game-ink");
  const shine = readToken("--game-shine");
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.22;
  ctx.fillRect(x, y, w * 0.12, h);
  ctx.fillRect(x + w * 0.8, y, w * 0.2, h);
  ctx.globalAlpha = 0.1;
  ctx.fillRect(x + w * 0.62, y, w * 0.18, h);
  ctx.fillStyle = shine;
  ctx.globalAlpha = 0.55;
  ctx.fillRect(x + w * 0.18, y, w * 0.1, h);
  ctx.restore();
}

/** Limo in der PET-Flasche: farbige Limo, Deckel, Etikett */
function bakeSoda(): HTMLCanvasElement {
  const { w, h } = BAD_SIZE.soda;
  const { canvas, ctx } = canvasFor(BAD_SIZE.soda);
  if (!ctx) return canvas;
  const cx = w / 2;
  ctx.fillStyle = readToken("--game-soda-cap");
  roundRect(ctx, cx - 1.7, 0, 3.4, 2.6, 0.5);
  ctx.fill();
  ctx.fillStyle = readToken("--game-soda");
  ctx.beginPath();
  ctx.moveTo(cx - 1.4, 2.6);
  ctx.lineTo(cx + 1.4, 2.6);
  ctx.lineTo(cx + 1.4, 4);
  ctx.quadraticCurveTo(w, 5.5, w, 8.5);
  ctx.lineTo(w, h - 1);
  ctx.quadraticCurveTo(w, h, w - 1, h);
  ctx.lineTo(1, h);
  ctx.quadraticCurveTo(0, h, 0, h - 1);
  ctx.lineTo(0, 8.5);
  ctx.quadraticCurveTo(0, 5.5, cx - 1.4, 4);
  ctx.closePath();
  ctx.fill();
  // Luft im Hals (Flasche nicht ganz voll)
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = readToken("--game-glass");
  ctx.fillRect(0, 2.6, w, 3.2);
  ctx.restore();
  ctx.fillStyle = readToken("--game-soda-label");
  ctx.fillRect(0, 11.5, w, 6.5);
  ctx.fillStyle = readToken("--game-shine");
  ctx.fillRect(1.2, 14, w - 2.4, 1.4);
  shadeCylinder(ctx, 0, 2.6, w, h - 2.6);
  return canvas;
}

/** Schlanke Energy-Drink-Dose: neongrün mit dunklem Blitz */
function bakeEnergy(): HTMLCanvasElement {
  const { w, h } = BAD_SIZE.energy;
  const { canvas, ctx } = canvasFor(BAD_SIZE.energy);
  if (!ctx) return canvas;
  ctx.fillStyle = readToken("--game-energy");
  roundRect(ctx, 0, 1, w, h - 2, 0.5);
  ctx.fill();
  ctx.fillStyle = readToken("--game-energy-dark");
  ctx.beginPath();
  ctx.moveTo(w * 0.62, 4);
  ctx.lineTo(w * 0.22, h * 0.55);
  ctx.lineTo(w * 0.5, h * 0.55);
  ctx.lineTo(w * 0.36, h - 3.5);
  ctx.lineTo(w * 0.8, h * 0.42);
  ctx.lineTo(w * 0.52, h * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = readToken("--game-can-top");
  roundRect(ctx, 0.5, 0, w - 1, 1.6, 0.7);
  ctx.fill();
  roundRect(ctx, 0.5, h - 1.6, w - 1, 1.6, 0.7);
  ctx.fill();
  shadeCylinder(ctx, 0, 0, w, h);
  return canvas;
}

/** Eis-Latte im durchsichtigen Becher mit Sahnehaube und Strohhalm */
function bakeLatte(): HTMLCanvasElement {
  const { w, h } = BAD_SIZE.latte;
  const { canvas, ctx } = canvasFor(BAD_SIZE.latte);
  if (!ctx) return canvas;
  const top = 6;
  const inset = 1.8;
  // Strohhalm
  ctx.fillStyle = readToken("--game-straw");
  ctx.save();
  ctx.translate(w * 0.62, 0);
  ctx.rotate(0.18);
  ctx.fillRect(0, 0, 1, 6);
  ctx.restore();
  // Sahnehaube
  ctx.fillStyle = readToken("--game-cream");
  ctx.beginPath();
  ctx.ellipse(w / 2, top, w / 2 - 0.3, 3, 0, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(w / 2, top - 2.4, w / 4, 2, 0, Math.PI, 0);
  ctx.fill();
  // Becher mit Kaffee (unten dunkler, oben Milch)
  ctx.fillStyle = readToken("--game-latte");
  ctx.beginPath();
  ctx.moveTo(0.3, top);
  ctx.lineTo(w - 0.3, top);
  ctx.lineTo(w - inset, h);
  ctx.lineTo(inset, h);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = readToken("--game-latte-dark");
  ctx.fillRect(0, top + (h - top) * 0.45, w, h);
  ctx.fillStyle = readToken("--game-cream");
  ctx.fillRect(0, top, w, 1.2);
  ctx.restore();
  shadeCylinder(ctx, 0, top, w, h - top);
  // Rand des Bechers
  ctx.fillStyle = readToken("--game-glass");
  roundRect(ctx, 0, top - 0.4, w, 0.9, 0.4);
  ctx.fill();
  return canvas;
}

const PHOTOS: Record<BadKind, ImageSlot> = {
  soda: images.gameSoda,
  energy: images.gameEnergy,
  latte: images.gameLatte,
};

/** Foto eines Gegners laden und auf seine Größe bringen (contain, unten bündig) */
async function bakePhoto(kind: BadKind): Promise<HTMLCanvasElement | null> {
  const { src } = PHOTOS[kind];
  if (!src) return null;
  const img = new Image();
  img.src = src;
  try {
    await img.decode();
  } catch {
    return null;
  }
  const size = BAD_SIZE[kind];
  const { canvas, ctx } = canvasFor(size);
  if (!ctx) return null;
  ctx.imageSmoothingQuality = "high";
  const k = Math.min(size.w / img.naturalWidth, size.h / img.naturalHeight);
  const dw = img.naturalWidth * k;
  const dh = img.naturalHeight * k;
  ctx.drawImage(img, (size.w - dw) / 2, size.h - dh, dw, dh);
  return canvas;
}

/** Gegner sofort als Vektor, Fotos ersetzen sie, sobald sie geladen sind */
export function bakeBad(): Record<BadKind, HTMLCanvasElement> {
  const baked = { soda: bakeSoda(), energy: bakeEnergy(), latte: bakeLatte() };
  for (const kind of Object.keys(baked) as BadKind[]) {
    void bakePhoto(kind).then((photo) => {
      if (photo) baked[kind] = photo;
    });
  }
  return baked;
}
