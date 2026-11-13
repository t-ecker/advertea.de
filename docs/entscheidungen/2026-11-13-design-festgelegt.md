# Design festgelegt: Startseite ist der Standard

- Datum: 2026-11-13
- Branch: feat/footer-spiel
- Betrifft: `docs/design.md`, `DESIGN.md`, `.impeccable/design.json`, `CLAUDE.md`, Theme-Schalter (entfernt)

## Entscheidung

Das Design der Startseite ist das offizielle Design (Phase 3, Leitbild „Das ehrliche Etikett“). Unterseiten bauen nur aus den Tokens in `tokens.css`, den Komponenten in `src/components/ui/` und den Bausteinen in `docs/design.md`. Theme-Schalter (`src/lib/theme.ts`, `src/styles/themes/`) und der Befehl `/design-variante` sind entfernt.

## Grund

Das Team ist mit der verfeinerten Startseite zufrieden. Phase 2 (mehrere Richtungen als Themes vergleichen) wurde deshalb übersprungen. `docs/design.md` beschreibt die Regeln für das Team, `DESIGN.md` mit `.impeccable/design.json` dieselbe Welt für Impeccable, damit dessen Befehle nicht vom festgelegten Design abweichen.
