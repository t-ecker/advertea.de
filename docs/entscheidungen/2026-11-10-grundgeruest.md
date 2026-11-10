# Grundgerüst

- Datum: 2026-11-10
- Branch: feat/grundgeruest
- Betrifft: package.json, src/styles/tokens.css, src/lib/theme.ts, src/components/providers/SmoothScroll.tsx, src/components/bottle/, scripts/render/

## Entscheidung

- **TypeScript 6 statt 7:** typescript-eslint (in eslint-config-next) bricht mit TS 7 ab. Wechsel auf TS 7, sobald typescript-eslint es unterstützt.
- **Nur Tokens nutzbar:** `tokens.css` setzt die Tailwind-Standardwerte (`--color-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--ease-*`, `--font-*`, `--container-*`) auf `initial`. Klassen wie `bg-red-500` gibt es nicht. Utilities heißen wie die Tokens: `bg-bg`, `text-text-muted`, `text-display`, `py-section`, `px-gutter`, `gap-stack`, `max-w-content`. Dauern: `duration-(--dur-fast)`. Zahlenwerte für JS (GSAP, Lenis) über `readDurationToken` / `readNumberToken` aus `src/lib/tokens.ts`.
- **Reduced Motion in Tokens:** Unter `prefers-reduced-motion` werden `--dur-base` und `--dur-slow` zu `--dur-reduced` (200 ms), `--stagger` zu 0 und `--press-scale` zu 1.
- **Theme-Schalter:** Inline-Skript im `<head>` liest `?theme=<name>`, merkt es in `sessionStorage` und setzt `data-theme` am `<html>`. Nur gültige Namen aus `src/lib/theme.ts`. Aktiv, wenn `VERCEL_ENV !== "production"`. `?theme=default` setzt zurück.
- **Lenis + ScrollTrigger:** Lenis läuft im `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`), `lenis.on("scroll", ScrollTrigger.update)`. Touch nativ, bei Reduced Motion kein Lenis. `useLenis()` liefert die Instanz.
- **Flaschen-Player:** `useFrameSequence(id, { enabled, displayWidth, stillOnly })` + `<SequenceCanvas ref>`. Für Scroll-Animationen `ref.current.setProgress(p)` im GSAP-`onUpdate` aufrufen, nicht per React-State (sonst Re-Render pro Frame). Bei Reduced Motion `stillOnly: true` (lädt nur das letzte Frame).
- **Platzhalter-Frames:** Nur `turn-ad` (90 Frames) und die Standbilder liegen im Repo. Andere Sequenzen lokal per `npm run frames:placeholder -- --all` (gitignored). Platzhalter-Sorten `sorte-2` und `sorte-3` in `src/content/flavors.ts` (`isPlaceholder: true`).

## Grund

Phase 2 soll Richtungen nur über Tokens austauschen können. Das klappt nur, wenn im Code keine Tailwind-Standardwerte nutzbar sind.
