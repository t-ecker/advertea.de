/** Liest einen Token aus tokens.css zur Laufzeit (nur im Browser). */
export function readToken(name: `--${string}`): string {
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
