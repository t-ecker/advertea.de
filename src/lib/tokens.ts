/** Liest einen Token aus tokens.css zur Laufzeit. Auf dem Server leer, dann gilt der Fallback. */
export function readToken(name: `--${string}`): string {
  if (typeof document === "undefined") return "";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Zahl-Token, z. B. --scroll-lerp. */
export function readNumberToken(name: `--${string}`, fallback: number): number {
  const value = Number.parseFloat(readToken(name));
  return Number.isFinite(value) ? value : fallback;
}

/** Dauer-Token in Sekunden (für GSAP), z. B. --dur-slow: 900ms → 0.9. */
export function readDurationToken(name: `--${string}`, fallback: number): number {
  const raw = readToken(name);
  const value = Number.parseFloat(raw);
  if (!Number.isFinite(value)) return fallback;
  return raw.endsWith("ms") ? value / 1000 : value;
}

/** Easing-Token als Bézier-Array (für Motion/GSAP), z. B. --ease-out → [0.22, 1, 0.36, 1]. */
export function readEaseToken(
  name: `--${string}`,
  fallback: [number, number, number, number],
): [number, number, number, number] {
  const values = readToken(name)
    .match(/-?[\d.]+/g)
    ?.map(Number);
  return values?.length === 4 && values.every(Number.isFinite)
    ? [values[0]!, values[1]!, values[2]!, values[3]!]
    : fallback;
}
