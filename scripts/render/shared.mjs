import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const BOTTLE_DIR = path.join(ROOT, "public/bottle");

/** Breiten pro Sequenz (docs/flasche.md) */
export const TIERS = [768, 1440];
/** Seitenverhältnis aller Frames und Standbilder (Breite : Höhe) */
export const ASPECT = 4 / 5;
/** WebP-Qualität (docs/flasche.md: ca. 80) */
export const WEBP = { quality: 80, alphaQuality: 90, effort: 5 };

export const frameName = (index) => `f_${String(index + 1).padStart(3, "0")}.webp`;

export async function resetDir(dir) {
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
}

export async function writeManifest(sequenceDir, counts, tierList = TIERS) {
  const tiers = Object.fromEntries(tierList.map((w) => [String(w), { count: counts[w] }]));
  await writeFile(path.join(sequenceDir, "manifest.json"), `${JSON.stringify({ tiers })}\n`);
}

/** Führt fn für alle Elemente mit begrenzter Parallelität aus. */
export async function pool(items, limit, fn) {
  const queue = [...items.entries()];
  const workers = Array.from({ length: limit }, async () => {
    while (queue.length > 0) {
      const next = queue.shift();
      if (next) await fn(next[1], next[0]);
    }
  });
  await Promise.all(workers);
}
