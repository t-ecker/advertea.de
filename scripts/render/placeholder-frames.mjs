#!/usr/bin/env node
/**
 * Erzeugt Platzhalter-Frames, solange es keine echten Renders gibt (docs/flasche.md):
 * graue Flaschen-Silhouette mit Frame-Nummer, transparenter Hintergrund.
 * Echte Frames ersetzen später nur die Dateien (npm run frames:convert).
 *
 * Echte Renders (REAL) und echte Standbilder (stageStill "flavor") werden nie überschrieben.
 *
 * Nutzung:  npm run frames:placeholder              # Standbilder der Platzhalter-Sorten
 *           npm run frames:placeholder -- --all     # alle Platzhalter-Sequenzen (lokal, gitignored)
 *           npm run frames:placeholder -- turn-back # bestimmte Sequenzen
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";
import { flavors } from "../../src/content/flavors.ts";
import {
  ASPECT,
  BOTTLE_DIR,
  TIERS,
  WEBP,
  frameName,
  pool,
  resetDir,
  writeManifest,
} from "./shared.mjs";

/** Frame-Anzahl pro Sequenz (Richtwerte aus docs/flasche.md) */
const SEQUENCES = {
  "intro-place": 54,
  "hero-rise": 60,
  "turn-back": 75,
  ...Object.fromEntries(flavors.map((f) => [`flavor-${f.slug}`, 36])),
};

// Platzhalter-Farben (nur für generierte Testbilder, nicht Teil des Designs)
const GLASS = "#9a968f";
const LABEL = "#c9c5bd";
const AD = "#6f6b64";
const INK = "#2b2925";

const W = 400;
const H = Math.round(W / ASPECT);

/**
 * Silhouette als SVG in 400 × 500. `turn` 0–1 = Drehung (Etikett → Rückseite),
 * `zoom` 0–1 = Kamerafahrt auf das Siegel.
 */
function bottleSvg({
  label,
  frame,
  total,
  turn = 0,
  zoom = 0,
  adFront = false,
  bottleX = 0,
  bottleY = 0,
  handY = null,
  handX = 0,
}) {
  const cx = W / 2;
  const bodyW = 150;
  // Band verschiebt sich mit der Drehung, damit man die Bewegung sieht
  const bandOffset = Math.sin(turn * Math.PI) * bodyW * 0.45;
  const bandColor = adFront || turn > 0.5 ? AD : LABEL;
  const bandText = adFront || turn > 0.5 ? "WERBUNG" : "ETIKETT";
  const scale = 1 + zoom * 1.6;
  const origin = `${cx} ${H * 0.6}`;
  const counter = total ? `${String(frame + 1).padStart(3, "0")} / ${total}` : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><clipPath id="body"><rect x="${cx - bodyW / 2}" y="150" width="${bodyW}" height="300" rx="34"/></clipPath></defs>
  <g transform="translate(${bottleX},${bottleY}) translate(${origin.replace(" ", ",")}) scale(${scale}) translate(${-cx},${-H * 0.6})">
    <ellipse cx="${cx}" cy="462" rx="${bodyW * 0.55}" ry="12" fill="${INK}" fill-opacity="0.18"/>
    <rect x="${cx - 22}" y="40" width="44" height="26" rx="6" fill="${INK}" fill-opacity="0.75"/>
    <path d="M${cx - 20} 66 L${cx + 20} 66 L${cx + 22} 110 Q${cx + bodyW / 2} 128 ${cx + bodyW / 2} 175 L${cx - bodyW / 2} 175 Q${cx - bodyW / 2} 128 ${cx - 22} 110 Z" fill="${GLASS}"/>
    <rect x="${cx - bodyW / 2}" y="150" width="${bodyW}" height="300" rx="34" fill="${GLASS}"/>
    <g clip-path="url(#body)">
      <rect x="${cx - bodyW / 2 + bandOffset}" y="230" width="${bodyW}" height="130" fill="${bandColor}"/>
      <text x="${cx + bandOffset}" y="302" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="${INK}">${bandText}</text>
      <circle cx="${cx + bandOffset + 44}" cy="335" r="12" fill="${INK}" fill-opacity="0.5"/>
    </g>
  </g>
 ${handY === null ? "" : handSvg(cx + handX, handY)}
  <text x="${cx}" y="${H - 14}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="13" fill="${INK}">${label} ${counter}</text>
</svg>`;
}

/**
 * Grobe Hand-Silhouette, die die Flasche hält. Der Arm zeigt in Richtung 4 Uhr
 * (30° unter der Waagerechten nach rechts), die Finger greifen von dort um die Flasche.
 */
function handSvg(x, y) {
  const fingers = [-48, -24, 0, 24]
    .map(
      (dx) =>
        `<rect x="${x + dx - 2}" y="${y - 70}" width="22" height="80" rx="11" fill="${INK}" fill-opacity="0.55"/>`,
    )
    .join("");
  const arm = `<rect x="${x - 60}" y="${y}" width="120" height="${H * 1.5}" rx="40" fill="${INK}" fill-opacity="0.55"/>`;
  // Arm zeigt ohne Drehung nach unten (6 Uhr). -60° dreht ihn auf 4 Uhr.
  return `<g transform="rotate(-60 ${x} ${y})">${fingers}${arm}</g>`;
}

const easeOut = (t) => 1 - (1 - t) ** 3;

function frameParams(id, frame, total) {
  const t = total > 1 ? frame / (total - 1) : 0;
  if (id === "intro-place") {
    // Hand kommt aus Richtung 4 Uhr (rechts unten), stellt die Flasche ab und zieht sich
    // in dieselbe Richtung zurück. 0–65 %: bringen, 65–100 %: zurückziehen.
    const dir = { x: Math.cos(Math.PI / 6), y: Math.sin(Math.PI / 6) };
    const distance = H * 1.1;
    const place = 1 - easeOut(Math.min(t / 0.65, 1));
    const leave = easeOut(Math.max((t - 0.65) / 0.35, 0));
    const bottleX = dir.x * distance * place;
    const bottleY = dir.y * distance * place;
    return {
      bottleX,
      bottleY,
      handX: bottleX + dir.x * distance * leave,
      handY: 360 + bottleY + dir.y * distance * leave,
    };
  }
  return { turn: Math.sin(t * Math.PI) * 0.45 }; // flavor-*: Halbdrehung hin und zurück
}

const render = (svg, width, file) =>
  sharp(Buffer.from(svg), { density: (72 * width) / W })
    .resize({ width })
    .webp(WEBP)
    .toFile(file);

async function writeSequence(id, total) {
  const outDir = path.join(BOTTLE_DIR, id);
  await resetDir(outDir);
  const counts = {};
  for (const width of TIERS) {
    const tierDir = path.join(outDir, String(width));
    await mkdir(tierDir, { recursive: true });
    const frames = Array.from({ length: total }, (_, i) => i);
    await pool(frames, os.availableParallelism(), (frame) =>
      render(
        bottleSvg({ label: id, frame, total, ...frameParams(id, frame, total) }),
        width,
        path.join(tierDir, frameName(frame)),
      ),
    );
    counts[width] = total;
  }
  await writeManifest(outDir, counts);
  console.log(`✓ ${id}: ${total} Frames × ${TIERS.join(", ")} px`);
}

/** Sequenzen, die schon echt gerendert sind (docs/render-auftrag-zitrone.md) */
const REAL = new Set(["hero-rise", "turn-front", "turn-back"]);

async function writeStills() {
  const outDir = path.join(BOTTLE_DIR, "stills");
  await mkdir(outDir, { recursive: true });
  const width = Math.max(...TIERS);
  const placeholders = flavors.filter((flavor) => flavor.stageStill !== "flavor");
  for (const { slug } of placeholders) {
    await render(
      bottleSvg({ label: `front-${slug}`, frame: 0, total: 0 }),
      width,
      path.join(outDir, `front-${slug}.webp`),
    );
    await render(
      bottleSvg({ label: `ad-${slug}`, frame: 0, total: 0, adFront: true }),
      width,
      path.join(outDir, `ad-${slug}.webp`),
    );
  }
  console.log(`✓ stills: ${placeholders.length * 2} Bilder`);
}

/**
 * Intro mit dem echten Standbild der Flasche statt der Silhouette. Gleiches Bildformat wie das
 * Standbild, letztes Frame = Standbild. Nur die Hand ist Platzhalter.
 */
async function writeIntro(id, total) {
  const stillFile = path.join(BOTTLE_DIR, "stills", `front-${flavors[0].slug}.webp`);
  const still = await sharp(stillFile).png().toBuffer();
  const meta = await sharp(still).metadata();
  const href = `data:image/png;base64,${still.toString("base64")}`;
  // Koordinaten in 400er-Breite, Höhe nach Seitenverhältnis des Standbilds
  const w = 400;
  const h = (w * meta.height) / meta.width;
  // Griffpunkt der Hand am unteren Flaschenkörper (rechts unten), relativ zum Standbild
  const grip = { x: w * 0.57, y: h * 0.72 };
  const dir = { x: Math.cos(Math.PI / 6), y: Math.sin(Math.PI / 6) };
  const distance = h * 1.1;

  const outDir = path.join(BOTTLE_DIR, id);
  await resetDir(outDir);
  const counts = {};
  for (const width of TIERS) {
    const tierDir = path.join(outDir, String(width));
    await mkdir(tierDir, { recursive: true });
    const frames = Array.from({ length: total }, (_, i) => i);
    await pool(frames, os.availableParallelism(), (frame) => {
      const t = total > 1 ? frame / (total - 1) : 0;
      const place = 1 - easeOut(Math.min(t / 0.65, 1));
      const leave = easeOut(Math.max((t - 0.65) / 0.35, 0));
      const bx = dir.x * distance * place;
      const by = dir.y * distance * place;
      const hand =
        leave >= 1
          ? ""
          : handSvg(grip.x + bx + dir.x * distance * leave, grip.y + by + dir.y * distance * leave);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <image x="${bx}" y="${by}" width="${w}" height="${h}" href="${href}" xlink:href="${href}"/>
  ${hand}
</svg>`;
      return sharp(Buffer.from(svg), { density: (72 * width) / w })
        .resize({ width })
        .webp(WEBP)
        .toFile(path.join(tierDir, frameName(frame)));
    });
    counts[width] = total;
  }
  await writeManifest(outDir, counts);
  console.log(`✓ ${id}: ${total} Frames × ${TIERS.join(", ")} px (mit echtem Standbild)`);
}

/**
 * Hero → Sektion 2: Die liegende Hero-Flasche richtet sich auf. Quadratisches Bild (1920 × 1920
 * Einheiten): erstes Frame = hero-liegend.png, letztes Frame = Standbild front (mittig, links und
 * rechts 240 Einheiten Rand), Flasche in gleichem Maßstab und gleicher Mitte. Platzhalter: das
 * liegende Bild wird nur gedreht (keine Flüssigkeit), am Ende Überblendung aufs Standbild.
 */
async function writeHeroRise(id, total) {
  const toHref = async (file) =>
    `data:image/png;base64,${(await sharp(file).png().toBuffer()).toString("base64")}`;
  const lying = await toHref(path.join(BOTTLE_DIR, "stills", "hero-liegend.png"));
  const still = await toHref(path.join(BOTTLE_DIR, "stills", `front-${flavors[0].slug}.webp`));
  const S = 1920;
  // Flasche im Standbild: Länge 1458, Mitte (720, 975) im 1440er Bild → (960, 975) im Quadrat
  const center = { x: 960, y: 975 };
  const length = 1458;
  const thickness = (length * 804) / 2400;
  const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

  const outDir = path.join(BOTTLE_DIR, id);
  await resetDir(outDir);
  const counts = {};
  for (const width of TIERS) {
    const tierDir = path.join(outDir, String(width));
    await mkdir(tierDir, { recursive: true });
    const frames = Array.from({ length: total }, (_, i) => i);
    await pool(frames, os.availableParallelism(), (frame) => {
      const t = total > 1 ? frame / (total - 1) : 0;
      const angle = -90 * easeInOut(Math.min(t / 0.85, 1));
      const fade = Math.max((t - 0.8) / 0.2, 0);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
  <g transform="rotate(${angle} ${center.x} ${center.y})" opacity="${1 - fade}">
    <image x="${center.x - length / 2}" y="${center.y - thickness / 2}" width="${length}" height="${thickness}" href="${lying}" xlink:href="${lying}"/>
  </g>
  <image x="240" y="0" width="1440" height="1920" opacity="${fade}" href="${still}" xlink:href="${still}"/>
</svg>`;
      return sharp(Buffer.from(svg), { density: (72 * width) / S })
        .resize({ width })
        .webp(WEBP)
        .toFile(path.join(tierDir, frameName(frame)));
    });
    counts[width] = total;
  }
  await writeManifest(outDir, counts);
  console.log(`✓ ${id}: ${total} Frames × ${TIERS.join(", ")} px (quadratisch, aus Hero-Bild)`);
}

/**
 * turn-back (Sorten → Nachhaltigkeit), Platzhalter aus den beiden Standbildern (1440 × 1920):
 * 1. Das Etikett dreht sich um die Flaschenachse: Jede Bildspalte des Flaschenkörpers wird als
 *    Zylinder zurückgerechnet. Die Vorderseite (front-*) läuft zur Seite weg, die Rückseite kommt
 *    aus dem Render (back-*, auf die Größe von front zurückgerechnet) nach.
 * 2. Gleichzeitig kippt und zoomt die Flasche in die Lage des Renders.
 * 3. Am Ende Überblendung in das exakte Standbild: letztes Frame = stills/back-<sorte>.webp.
 * Das echte Render ersetzt nur die Frames.
 */
async function writeTurnBack(id, total) {
  const slug = flavors[0].slug;
  const load = async (name) => {
    const { data, info } = await sharp(path.join(BOTTLE_DIR, "stills", name))
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    // vormultipliziert, damit Kanten beim Interpolieren nicht dunkel werden
    const px = new Float32Array(data.length);
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3] / 255;
      px[i] = data[i] * a;
      px[i + 1] = data[i + 1] * a;
      px[i + 2] = data[i + 2] * a;
      px[i + 3] = data[i + 3];
    }
    return { px, w: info.width, h: info.height };
  };
  const front = await load(`front-${slug}.webp`);
  const back = await load(`back-${slug}.webp`);
  const { w: W, h: H } = front;

  // Gemessen an den Standbildern: Flaschenkörper in front (Achse x 719,5, Radius 235,5,
  // zylindrisch von y 510 bis 1650). In back ist die Flasche 2,055-mal so groß, um 6° gekippt,
  // das Körperende (Achse) liegt bei (772, 1490).
  const AXIS = 719.5;
  const R = 235.5;
  const BODY = { top: 510, bottom: 1650 };
  // Nur das Etikett dreht (Glas und Tee darüber und darunter sehen von allen Seiten gleich aus)
  const LABEL = { top: 690, bottom: 1595 };
  // Rückseite oberhalb der Nährwerte ist im Render nicht zu sehen: Etikettgelb mit Zylinderschatten
  const FILL = [245, 208, 32];
  const Z = 970 / 472;
  const TILT = (-6 * Math.PI) / 180;
  const CF = { x: AXIS, y: BODY.bottom };
  const CB = { x: 772, y: 1490 };

  const sample = (img, x, y, out) => {
    // bilinear, außerhalb transparent
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    out[0] = out[1] = out[2] = out[3] = 0;
    for (let j = 0; j < 2; j++) {
      const yy = y0 + j;
      if (yy < 0 || yy >= img.h) continue;
      const wy = j ? fy : 1 - fy;
      for (let i = 0; i < 2; i++) {
        const xx = x0 + i;
        if (xx < 0 || xx >= img.w) continue;
        const wgt = (i ? fx : 1 - fx) * wy;
        const k = (yy * img.w + xx) * 4;
        out[0] += img.px[k] * wgt;
        out[1] += img.px[k + 1] * wgt;
        out[2] += img.px[k + 2] * wgt;
        out[3] += img.px[k + 3] * wgt;
      }
    }
  };
  // Punkt im front-Bild → Punkt im back-Bild (Zoom, Kippung, Versatz)
  const cosT = Math.cos(TILT);
  const sinT = Math.sin(TILT);
  const toBack = (x, y, out) => {
    const dx = (x - CF.x) * Z;
    const dy = (y - CF.y) * Z;
    out[0] = CB.x + dx * cosT - dy * sinT;
    out[1] = CB.y + dx * sinT + dy * cosT;
  };

  const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  const phase = (t, a, b) => easeInOut(Math.min(Math.max((t - a) / (b - a), 0), 1));
  const smooth = (a, b, t) => {
    const u = Math.min(Math.max((t - a) / (b - a), 0), 1);
    return u * u * (3 - 2 * u);
  };

  const outDir = path.join(BOTTLE_DIR, id);
  await resetDir(outDir);
  for (const width of TIERS) await mkdir(path.join(outDir, String(width)), { recursive: true });

  const a = new Float32Array(4);
  const b = new Float32Array(4);
  const pb = new Float32Array(2);
  for (let frame = 0; frame < total; frame++) {
    const t = total > 1 ? frame / (total - 1) : 0;
    const theta = Math.PI * phase(t, 0, 0.6); // Drehung des Etiketts
    const s = phase(t, 0.35, 1); // Kippen und Zoomen in die Endlage
    const fade = smooth(0.85, 1, t); // Überblendung ins exakte Standbild
    const z = 1 + (Z - 1) * s;
    const ang = TILT * s;
    const cx = CF.x + (CB.x - CF.x) * s;
    const cy = CF.y + (CB.y - CF.y) * s;
    const cosA = Math.cos(-ang);
    const sinA = Math.sin(-ang);
    const out = Buffer.alloc(W * H * 4);

    for (let qy = 0; qy < H; qy++) {
      for (let qx = 0; qx < W; qx++) {
        // Ausgabepunkt → Punkt im front-Bild (inverse Kippung und Zoom um die Mitte)
        const dx = (qx - cx) / z;
        const dy = (qy - cy) / z;
        const x = CF.x + dx * cosA - dy * sinA;
        const y = CF.y + dx * sinA + dy * cosA;

        const u = (x - AXIS) / R;
        if (theta > 0 && y >= LABEL.top && y <= LABEL.bottom && u > -1 && u < 1) {
          // Zylinder: sichtbarer Winkel φ, Materialwinkel ψ = φ − θ
          const phi = Math.asin(u);
          let psi = phi - theta;
          if (psi < -Math.PI) psi += 2 * Math.PI;
          // Material am Rand des Ausgangsbilds (Glanzkanten, Glas) nicht in die Mitte ziehen
          let edge;
          if (Math.cos(psi) >= 0) {
            sample(front, AXIS + R * Math.sin(psi), y, a);
            edge = Math.abs(psi);
          } else {
            const turned = psi > 0 ? psi - Math.PI : psi + Math.PI;
            toBack(AXIS + R * Math.sin(turned), y, pb);
            sample(back, pb[0], pb[1], a);
            edge = Math.abs(turned);
          }
          // wo der Render nichts zeigt und an den Rändern: Etikettgelb, zum Rand hin dunkler
          const keep = (a[3] / 255) * (1 - smooth(1.15, 1.45, edge));
          const shade = 0.72 + 0.28 * Math.cos(phi);
          for (let c = 0; c < 3; c++)
            a[c] = a[c] * keep + (FILL[c] * shade * (1 - keep) * 255) / 255;
          a[3] = a[3] * keep + 255 * (1 - keep);
        } else {
          sample(front, x, y, a);
        }
        if (fade > 0) {
          sample(back, qx, qy, b);
          for (let c = 0; c < 4; c++) a[c] = a[c] * (1 - fade) + b[c] * fade;
        }
        const k = (qy * W + qx) * 4;
        const alpha = a[3];
        const inv = alpha > 0 ? 255 / alpha : 0;
        out[k] = Math.min(255, a[0] * inv);
        out[k + 1] = Math.min(255, a[1] * inv);
        out[k + 2] = Math.min(255, a[2] * inv);
        out[k + 3] = Math.min(255, alpha);
      }
    }
    const raw = sharp(out, { raw: { width: W, height: H, channels: 4 } });
    for (const width of TIERS) {
      await raw
        .clone()
        .resize({ width })
        .webp(WEBP)
        .toFile(path.join(outDir, String(width), frameName(frame)));
    }
  }
  await writeManifest(outDir, Object.fromEntries(TIERS.map((width) => [width, total])));
  console.log(`✓ ${id}: ${total} Frames × ${TIERS.join(", ")} px (Etikett dreht, Zoom in back)`);
}

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes("--all");
  const requested = args.filter((a) => !a.startsWith("--"));
  const ids = all ? Object.keys(SEQUENCES) : requested.length > 0 ? requested : [];

  for (const id of ids) {
    if (REAL.has(id)) {
      console.log(`– ${id}: echter Render vorhanden, übersprungen`);
      continue;
    }
    const total = SEQUENCES[id];
    if (!total) {
      console.error(`Unbekannte Sequenz: ${id}. Bekannt: ${Object.keys(SEQUENCES).join(", ")}`);
      process.exit(1);
    }
    if (id === "intro-place") await writeIntro(id, total);
    else if (id === "hero-rise") await writeHeroRise(id, total);
    else if (id === "turn-back") await writeTurnBack(id, total);
    else await writeSequence(id, total);
  }
  if (all || requested.length === 0) await writeStills();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
