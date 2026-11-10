# Themes (Phase 2)

Eine Datei pro Designrichtung: `<richtung>.css`. Sie überschreibt nur Tokens aus `../tokens.css`:

```css
:root[data-theme="<richtung>"] {
  --color-bg: …;
  --font-display: …;
}
```

Danach die Datei in `src/app/globals.css` importieren und den Namen in `src/lib/theme.ts` eintragen.
Umschalten in Previews und lokal per `?theme=<richtung>`. In Produktion ist der Schalter aus.
