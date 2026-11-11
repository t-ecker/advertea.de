/**
 * Metaball-Feld mit Marching Squares (Logik aus dem Prototyp sorten-form.html).
 * Koordinaten in Formeinheiten, Rasterschritt step. Die Fläche ist rundum MARGIN größer als
 * die 700 × 860 des Prototyps, damit die Form an tiefen Bahnen nicht abgeschnitten wird.
 * Alle Puffer werden einmal angelegt und pro Frame überschrieben.
 */

/** Rand um die Prototyp-Fläche (Formeinheiten) */
export const MARGIN = 120;
export const SHAPE = {
  width: 700 + MARGIN * 2,
  height: 860 + MARGIN * 2,
  step: 5,
  cx: 350 + MARGIN,
  cy: 440 + MARGIN,
} as const;

const GW = Math.floor(SHAPE.width / SHAPE.step) + 1;
const GH = Math.floor(SHAPE.height / SHAPE.step) + 1;
/** Feldwerte vor dem Schnitt kappen, damit der Schnitt überall durchgeht */
const CAP = 2.2;
const THRESHOLD = 1;

export type Ball = { x: number; y: number; r: number };
export type CutPoint = { x: number; y: number; charge: number; radius: number };

export function createField() {
  return new Float32Array(GW * GH);
}

/** Feld aus Bällen (Summe r² / d²), gekappt bei CAP */
export function fillField(field: Float32Array, balls: readonly Ball[], count: number) {
  const { step } = SHAPE;
  for (let j = 0; j < GH; j++) {
    const y = j * step;
    for (let i = 0; i < GW; i++) {
      const x = i * step;
      let f = 0;
      for (let k = 0; k < count; k++) {
        const b = balls[k]!;
        const dx = x - b.x;
        const dy = y - b.y;
        f += (b.r * b.r) / (dx * dx + dy * dy + 1);
      }
      field[j * GW + i] = f > CAP ? CAP : f;
    }
  }
}

/** Tiefe eines Schnitts bei Ladung 1 (Feld innen ist bei CAP gekappt, Schwelle 1) */
const CUT_DEPTH = 2.7;
/** Reichweite des Kerns relativ zum Radius: bei Ladung 1 ist die Rinne ca. 2 × radius breit */
const CUT_REACH = 1.75;
const cutBuffer = new Float32Array(GW * GH);

/**
 * Schnitt: Jeder Punkt der Cursorspur gräbt mit einem weichen, begrenzten Kern (1 − d²/R²)²
 * eine Mulde ins Feld. Pro Rasterpunkt zählt die tiefste Mulde (Maximum, nicht Summe): So wird
 * die Spur eine glatte Rinne, unabhängig davon, wie dicht die Punkte liegen.
 */
export function cutField(field: Float32Array, cuts: readonly CutPoint[], count: number) {
  const { step } = SHAPE;
  let any = false;
  for (let k = 0; k < count; k++) {
    const p = cuts[k]!;
    if (p.charge <= 0) continue;
    if (!any) {
      cutBuffer.fill(0);
      any = true;
    }
    const reach = p.radius * CUT_REACH;
    const reach2 = reach * reach;
    const depth = p.charge * CUT_DEPTH;
    const i0 = Math.max(0, Math.floor((p.x - reach) / step));
    const i1 = Math.min(GW - 1, Math.ceil((p.x + reach) / step));
    const j0 = Math.max(0, Math.floor((p.y - reach) / step));
    const j1 = Math.min(GH - 1, Math.ceil((p.y + reach) / step));
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const dx = i * step - p.x;
        const dy = j * step - p.y;
        const q = 1 - (dx * dx + dy * dy) / reach2;
        if (q <= 0) continue;
        const v = depth * q * q;
        const at = j * GW + i;
        if (v > cutBuffer[at]!) cutBuffer[at] = v;
      }
    }
  }
  if (!any) return;
  for (let i = 0; i < field.length; i++) field[i] = field[i]! - cutBuffer[i]!;
}

// Hilfen für traceField auf Modulebene, damit pro Frame keine Funktionen entstehen
let first = true;
function corner(ctx: CanvasRenderingContext2D, x: number, y: number) {
  if (first) ctx.moveTo(x, y);
  else ctx.lineTo(x, y);
  first = false;
}
function edge(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  v0: number,
  x1: number,
  y1: number,
  v1: number,
) {
  if (v0 >= THRESHOLD) corner(ctx, x0, y0);
  if (v0 >= THRESHOLD !== v1 >= THRESHOLD) {
    const u = (THRESHOLD - v0) / (v1 - v0);
    corner(ctx, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u);
  }
}

/**
 * Kontur als ein Pfad: volle Zellen als zusammenhängende Rechtecke pro Zeile, Randzellen als
 * Polygone mit interpolierten Schnittpunkten. Danach ctx.fill().
 */
export function traceField(ctx: CanvasRenderingContext2D, field: Float32Array) {
  const { step } = SHAPE;
  const T = THRESHOLD;
  ctx.beginPath();
  for (let j = 0; j < GH - 1; j++) {
    let run = -1;
    const y = j * step;
    for (let i = 0; i < GW - 1; i++) {
      const a = field[j * GW + i]!;
      const b = field[j * GW + i + 1]!;
      const c = field[(j + 1) * GW + i + 1]!;
      const d = field[(j + 1) * GW + i]!;
      const x = i * step;
      if (a >= T && b >= T && c >= T && d >= T) {
        if (run < 0) run = x;
        continue;
      }
      if (run >= 0) {
        ctx.rect(run, y, x - run + 0.6, step + 0.6);
        run = -1;
      }
      if (a < T && b < T && c < T && d < T) continue;
      // Randzelle: Ecken im Uhrzeigersinn, Schnittpunkte auf den Kanten interpolieren
      first = true;
      edge(ctx, x, y, a, x + step, y, b);
      edge(ctx, x + step, y, b, x + step, y + step, c);
      edge(ctx, x + step, y + step, c, x, y + step, d);
      edge(ctx, x, y + step, d, x, y, a);
      ctx.closePath();
    }
    if (run >= 0) ctx.rect(run, y, (GW - 1) * step - run, step + 0.6);
  }
  ctx.fill("nonzero");
}
