#!/usr/bin/env node
/**
 * Leitet Standbilder aus den Roh-Renders ab (docs/render-auftrag-zitrone.md):
 *  - stills/ad-…      = letztes hero-rise-Frame (2880²) auf 1920² verkleinert, mittig auf 1440 × 1920 zugeschnitten
 *  - stills-hd/ad-…   = dasselbe Frame ohne Verkleinern, 2160 × 2880 (die Bühne zeigt ad- bis 1,4-fach)
 *  - turn-front/0001  = Kopie von ad-…
 *  - stills/flavor-…  = Kopie des letzten turn-front-Frames
 *  - public/bottle/stills/hero-liegend.png = renders/hero-liegend-raw.png, Alpha-Umriss + 15 px, 2400 px breit
 */
import { copyFile, readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ROOT, BOTTLE_DIR } from "./shared.mjs";

const R = path.join(ROOT, "renders");
const motion = JSON.parse(await readFile(path.join(R, "motion.json"), "utf8"));
const pad = (n) => String(n).padStart(4, "0");
const nRise = motion.n["hero-rise"];
const nTurn = motion.n["turn-front"];
const ad = path.join(R, "stills/ad-gruentee-zitrone.png");
await mkdir(path.dirname(ad), { recursive: true });

const resized = await sharp(path.join(R, "hero-rise", `${pad(nRise)}.png`))
  .resize(1920, 1920, { kernel: "lanczos3" })
  .png()
  .toBuffer();
await sharp(resized).extract({ left: 240, top: 0, width: 1440, height: 1920 }).png().toFile(ad);
await mkdir(path.join(R, "stills-hd"), { recursive: true });
await sharp(path.join(R, "hero-rise", `${pad(nRise)}.png`))
  .extract({ left: 360, top: 0, width: 2160, height: 2880 })
  .png()
  .toFile(path.join(R, "stills-hd/ad-gruentee-zitrone.png"));
await copyFile(ad, path.join(R, "turn-front", "0001.png"));
await copyFile(
  path.join(R, "turn-front", `${pad(nTurn)}.png`),
  path.join(R, "stills/flavor-gruentee-zitrone.png"),
);
console.log("✓ ad, turn-front/0001, flavor");

const raw = path.join(R, "hero-liegend-raw.png");
const { data, info } = await sharp(raw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let x0 = info.width,
  y0 = info.height,
  x1 = -1,
  y1 = -1;
for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    if (data[(y * info.width + x) * 4 + 3] > 0) {
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
}
const P = 15;
const left = x0 - P,
  top = y0 - P,
  right = x1 + P,
  bottom = y1 + P;
const ext = {
  left: Math.max(0, -left),
  top: Math.max(0, -top),
  right: Math.max(0, right - (info.width - 1)),
  bottom: Math.max(0, bottom - (info.height - 1)),
  background: { r: 0, g: 0, b: 0, alpha: 0 },
};
const cropped = await sharp(raw)
  .extend(ext)
  .extract({
    left: left + ext.left,
    top: top + ext.top,
    width: right - left + 1,
    height: bottom - top + 1,
  })
  .png()
  .toBuffer();
const out = path.join(BOTTLE_DIR, "stills/hero-liegend.png");
const res = await sharp(cropped)
  .resize({ width: 2400, kernel: "lanczos3" })
  .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
  .toFile(out);
console.log(
  `✓ hero-liegend.png ${res.width} × ${res.height} (Umriss roh ${x1 - x0 + 1} × ${y1 - y0 + 1}, Rohbild ${info.width} × ${info.height})`,
);
