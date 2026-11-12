/**
 * Pixel-Sprites des Mini-Games als Zeichen-Raster: ein Zeichen = ein Pixel, "." = leer.
 * Die Farben kommen aus Tokens (--game-*), die Zuordnung steht in PALETTE.
 */
export type Sprite = readonly string[];

export const PALETTE = {
  k: "--game-ink",
  x: "--game-crate-dark",
  y: "--game-crate",
  s: "--game-skin",
  e: "--game-ink",
  f: "--game-hair",
  o: "--game-shirt",
  q: "--game-pants",
} as const satisfies Record<string, `--game-${string}`>;

export type PaletteKey = keyof typeof PALETTE;

/** Mehrweg-Kiste, die die Figur über dem Kopf hält */
export const CRATE: Sprite = [
  "yyyyyyyyyyyyyyyy",
  "yxxyyxxyyxxyyxxy",
  "yyyyyyyyyyyyyyyy",
  "yxxxxxxxxxxxxxxy",
  "yyyyyyyyyyyyyyyy",
];

/** Figur mit erhobenen Armen (unter der Kiste), zwei Schrittbilder */
const BODY: Sprite = [
  "..s..........s..",
  "..s...ffff...s..",
  "..s..ffffff..s..",
  "..s..fssssf..s..",
  "..s..sesses..s..",
  "..s..ssssss..s..",
  "..so..ssss..os..",
  "..oooooooooooo..",
  "...oooooooooo...",
  "....oooooooo....",
  "....oooooooo....",
  "....qqqqqqqq....",
];

export const RUNNER: readonly Sprite[] = [
  [...BODY, "....qqq..qqq....", "....qqq..qqq....", "....qqq..qqq....", "...kkkk..kkkk..."],
  [...BODY, "....qqq..qqq....", "...qqq....qqq...", "..qqq......qqq..", "..kkk......kkk.."],
];

/** Breite eines Sprites in Pixeln */
export const spriteWidth = (sprite: Sprite) => sprite[0]?.length ?? 0;
