# Navigation ohne Menü, Footer für die übrigen Seiten

- Datum: 2026-11-11
- Branch: feat/startseite
- Betrifft: `src/components/layout/SiteNav.tsx`, `src/components/layout/SiteFooter.tsx`, `src/app/layout.tsx`, `src/content/ui.ts`, `src/sections/home/Hero.tsx`

## Entscheidung

- Ersetzt die Navigation aus `docs/aufbau.md` (Pille mit „Menü“ und Bottom-Sheet) und die Navigation aus `2026-11-11-hero-e7-und-navigation.md`.
- Drei Punkte: „Werben“, „Über uns“, „Shop“ (hervorgehoben). Kein Menü und kein Menü-Sheet, auch mobil nicht. Ein einziges `<nav>`: mobil schwebende Pille unten mittig, ab `md` oben rechts am Seitenrand (`--spacing-gutter`).
- Warenkorb-Button nur ab 1 Artikel im DOM, Logo nur auf Unterseiten (`usePathname`).
- Alles, was nicht in der Navigation steht, verlinkt der Footer.
- Die Hero-Flasche endet rechts am Seitenrand (`ml-auto mr-gutter`), damit sie mit der Navigation fluchtet. Ihre Breite bleibt `--hero-bottle-span`.

## Grund

Mit drei Zielen braucht es kein Menü. Ein Sheet für wenige Links wäre ein Umweg. Der Footer hält Pflichtseiten erreichbar, ohne die Navigation zu füllen.
