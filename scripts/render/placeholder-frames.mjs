#!/usr/bin/env node
/**
 * Erzeugt Platzhalter-Frames, solange es keine echten Renders gibt (docs/flasche.md):
 * graue Flaschen-Silhouette mit Frame-Nummer, transparenter Hintergrund.
 * Echte Frames ersetzen später nur die Dateien (npm run frames:convert).
 *
 * Nutzung:  npm run frames:placeholder              # turn-ad + Standbilder (liegen im Repo)
 *           npm run frames:placeholder -- --all     # alle Sequenzen (nur lokal, gitignored)
 *           npm run frames:placeholder -- zoom-seal # bestimmte Sequenzen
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
  "turn-ad": 90,
  "turn-nutrition": 75,
  "zoom-seal": 90,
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
  if (id === "turn-ad") return { turn: t };
  if (id === "turn-nutrition") return { turn: t * 0.5 };
  if (id === "zoom-seal") return { zoom: t };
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

async function writeStills() {
  const outDir = path.join(BOTTLE_DIR, "stills");
  await mkdir(outDir, { recursive: true });
  const width = Math.max(...TIERS);
  for (const { slug } of flavors) {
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
  console.log(`✓ stills: ${flavors.length * 2} Bilder`);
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

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes("--all");
  const requested = args.filter((a) => !a.startsWith("--"));
  const ids = all ? Object.keys(SEQUENCES) : requested.length > 0 ? requested : ["turn-ad"];

  for (const id of ids) {
    const total = SEQUENCES[id];
    if (!total) {
      console.error(`Unbekannte Sequenz: ${id}. Bekannt: ${Object.keys(SEQUENCES).join(", ")}`);
      process.exit(1);
    }
    if (id === "intro-place") await writeIntro(id, total);
    else if (id === "hero-rise") await writeHeroRise(id, total);
    else await writeSequence(id, total);
  }
  if (all || requested.length === 0) await writeStills();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
