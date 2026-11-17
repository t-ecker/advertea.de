# Fotos mit Personen: höhere Qualität

- Datum: 2026-11-17
- Branch: feat/warenkorb-button
- Betrifft: `public/images/**` (17 Fotos), `next.config.ts`, `src/components/ui/Photo.tsx`

## Entscheidung

- Fotos werden zweimal komprimiert: einmal beim Export nach `public/images`, dann noch mal von `next/image` (AVIF/WebP). Beide Male verlustbehaftet, deshalb wirkten Gesichter weich.
- Export ab jetzt aus dem Original (PNG/WebP aus ChatGPT, ~1448 px) mit `cwebp -q 92 -m 6 -sharp_yuv -metadata none`, nicht kleiner als das Original. Zuschnitt nur aufs Seitenverhältnis aus `src/content/images.ts`.
- `next/image` rechnet Fotos (`Photo.tsx`) mit Qualität 90 statt 75 (`images.qualities: [75, 90]` in `next.config.ts`). Flaschen bleiben bei 75.

## Grund

Die Originale haben nur ~1448 × 1086 px, mehr Auflösung gibt es nicht. Umso wichtiger, auf dem Weg nichts mehr zu verlieren. Die Dateien werden etwa doppelt so groß (200–400 KB statt 100–200 KB), `next/image` liefert trotzdem je Bildschirm passende, kleinere Varianten.
