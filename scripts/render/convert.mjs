#!/usr/bin/env node
/**
 * Wandelt Roh-Renders (PNG mit Alpha) in WebP um und schreibt die manifest.json.
 * Siehe docs/flasche.md.
 *
 * Eingabe:  renders/<sequenz>/*.png    (Frames, nach Name sortiert)
 *           renders/stills/*.png       (z. B. front-gruentee-zitrone.png)
 * Ausgabe:  public/bottle/<sequenz>/{768,1440}/f_001.webp … + manifest.json
 *           public/bottle/stills/<name>.webp (1440 px breit)
 *
 * Nutzung:  npm run frames:convert                 # alle Ordner in renders/
 *           npm run frames:convert -- turn-front   # nur bestimmte Sequenzen
 */
import { readdir } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";
import {
  BOTTLE_DIR,
  ROOT,
  TIERS,
  WEBP,
  frameName,
  pool,
  resetDir,
  writeManifest,
} from "./shared.mjs";

const RENDERS_DIR = path.join(ROOT, "renders");
/**
 * Zusätzliche Stufen pro Sequenz. hero-rise wird in 2880² gerendert, braucht aber höchstens 1920
 * (Pixeldichte für Sequenzen bei 1,5 gedeckelt, sequences.ts). 2880 kostet zu viel Speicher.
 */
const EXTRA_TIERS = { "hero-rise": [1920] };
const STILL_WIDTH = Math.max(...TIERS);
const collator = new Intl.Collator("en", { numeric: true });

async function listPngs(dir) {
  const files = await readdir(dir);
  return files.filter((f) => f.toLowerCase().endsWith(".png")).sort(collator.compare);
}

async function convertSequence(id) {
  const srcDir = path.join(RENDERS_DIR, id);
  const outDir = path.join(BOTTLE_DIR, id);
  const pngs = await listPngs(srcDir);
  if (pngs.length === 0) {
    console.warn(`⚠ ${id}: keine PNGs in ${path.relative(ROOT, srcDir)}`);
    return;
  }

  await resetDir(outDir);
  const counts = {};
  const tiers = [...TIERS, ...(EXTRA_TIERS[id] ?? [])];
  for (const width of tiers) {
    const tierDir = path.join(outDir, String(width));
    await resetDir(tierDir);
    await pool(pngs, os.availableParallelism(), (file, index) =>
      sharp(path.join(srcDir, file))
        .resize({ width, withoutEnlargement: true })
        .webp(WEBP)
        .toFile(path.join(tierDir, frameName(index))),
    );
    counts[width] = pngs.length;
  }
  await writeManifest(outDir, counts, tiers);
  console.log(`✓ ${id}: ${pngs.length} Frames × ${tiers.join(", ")} px`);
}

async function convertStills() {
  const srcDir = path.join(RENDERS_DIR, "stills");
  const outDir = path.join(BOTTLE_DIR, "stills");
  const pngs = await listPngs(srcDir);
  await pool(pngs, os.availableParallelism(), (file) =>
    sharp(path.join(srcDir, file))
      .resize({ width: STILL_WIDTH, withoutEnlargement: true })
      .webp(WEBP)
      .toFile(path.join(outDir, file.replace(/\.png$/i, ".webp"))),
  );
  // Hochaufgelöste Fassungen (renders/stills-hd) ersetzen das Standbild in voller Größe
  const hdDir = path.join(RENDERS_DIR, "stills-hd");
  const hd = await listPngs(hdDir).catch(() => []);
  await pool(hd, os.availableParallelism(), (file) =>
    sharp(path.join(hdDir, file))
      .webp(WEBP)
      .toFile(path.join(outDir, file.replace(/\.png$/i, ".webp"))),
  );
  console.log(`✓ stills: ${pngs.length} Bilder, davon ${hd.length} hochaufgelöst`);
}

async function main() {
  let ids = process.argv.slice(2);
  if (ids.length === 0) {
    const entries = await readdir(RENDERS_DIR, { withFileTypes: true }).catch(() => []);
    // Hilfsordner des Render-Agenten sind keine Sequenzen (stills-hd läuft mit stills)
    const skip = new Set(["stills-hd", "step0", "test"]);
    ids = entries.filter((e) => e.isDirectory() && !skip.has(e.name)).map((e) => e.name);
  }
  if (ids.length === 0) {
    console.error(
      `Keine Renders gefunden. Lege PNGs unter ${path.relative(ROOT, RENDERS_DIR)}/<sequenz>/ ab.`,
    );
    process.exit(1);
  }
  for (const id of ids) {
    if (id === "stills") await convertStills();
    else await convertSequence(id);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
