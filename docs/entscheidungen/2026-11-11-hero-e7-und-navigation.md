# Hero „E7“ und Desktop-Navigation

- Datum: 2026-11-11
- Branch: feat/startseite
- Betrifft: `src/sections/home/Hero.tsx`, `HeroBottle.tsx`, `HomeScroll.tsx`, `poses.ts`, `src/components/layout/SiteNav.tsx`, `src/lib/cart.ts`, `src/lib/springs.ts`, `src/styles/tokens.css`

## Entscheidung

- Ersetzt den Anzeige-Hero. Keine Anzeigen echter oder erfundener Firmen auf der Seite.
- Hero: liegende Flasche als eigenes Bild (`public/bottle/stills/hero-liegend.png`, 2400 × 804, eng zugeschnitten, ohne Schatten). Sie reicht von `--hero-bottle-left` (18 %) über `--hero-bottle-span` (74 %). Zeile 1 ist genau so breit wie die Flasche: `FitText` (`src/components/ui/FitText.tsx`) misst sie und setzt `--fit-size`, Zeile 2 nutzt dieselbe Größe, linksbündig. Die h1 enthält beide Zeilen als echten Text, dazwischen ein leerer Platz in Flaschenhöhe, über dem die Flasche absolut liegt. Abstände `--hero-gap` (3vw). Schatten im Code: zwei weiche Ellipsen hinter dem Bild (`--hero-shadow-*`).
- Die Flasche ist der CTA (Link `/shop`). Cursor-Kreis nur bei `(hover: hover) and (pointer: fine)`, Feder aus `--spring-*` (bounce 0). Federwerte liest `readSprings()` aus den Tokens.
- Die Bühnen-Flasche (`HomeScroll`) ist im Hero unsichtbar (Pose `hero` mit opacity 0) und blendet zu Sektion 2 ein. Hand-Intro über `INTRO_ENABLED = false` aus, bis der Übergang Hero → Sektion 2 gebaut ist.
- Navigation global im Layout, `absolute` oben rechts (scrollt mit). Warenkorb-Store mit Zustand + persist (`skipHydration`, Rehydrieren im Client), damit Server-HTML und Client übereinstimmen.

## Grund

Die Flasche trägt Farbe und Marke, die Typografie bleibt schlicht und richtet sich an ihr aus. Ein Button würde mit der Flasche konkurrieren, deshalb ist sie selbst der Link.
