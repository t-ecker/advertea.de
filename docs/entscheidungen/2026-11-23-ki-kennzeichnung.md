# KI-Kennzeichnung (EU AI Act Art. 50)

- Datum: 2026-11-23
- Branch: feat/abgabe-polish
- Betrifft: `src/components/ui/AiBadge.tsx`, `src/components/ui/Photo.tsx`, `src/content/images.ts`, `src/content/ui.ts`, `src/content/legal.ts`, `src/components/layout/SiteFooter.tsx`, Token `--ai-detail-width`

## Entscheidung

- **Fotos** (alle mit ChatGPT erzeugt): Feld `ai: "generated"` in `images.ts`. `Photo` zeigt dann unten rechts einen kleinen Chip „KI-Bild“ (`text-micro`, dunkel, halbtransparent), beim Hover erscheint darüber „Unsere Idee, mit KI umgesetzt (ChatGPT)“. Das sind die zwei Ebenen aus dem Code of Practice. Der Alt-Text beginnt mit „KI-generiert:“. Weil `InstaPost` und `PhotoSlider` `Photo` nutzen, sind die Instagram-Posts und Slider mit drin.
- **Flaschen-Renders und Etikett** (Claude per MCP in einer Render-Software, Etikett per KI): kein Badge an der Flasche. Im Footer jeder Seite steht ein allgemeiner Hinweis („Unsere Ideen, mit KI umgesetzt …“) mit Link auf `/impressum#ki`. Dort steht genau, was womit entstanden ist.
- **Video Nachhaltigkeit**: echtes Stock-Video, keine Kennzeichnung.
- Gegner im Mini-Game: Sie sind als `ai` markiert, haben aber kein Badge, weil das Spiel sie im Canvas zeichnet. Sie fallen unter den Footer-Hinweis und das Impressum.
- Ton: sachlich und klein. „KI“ steht immer im Chip. Hover, Footer und Impressum zeigen, dass die Ideen vom Team kommen und die KI sie umgesetzt hat. Token `--text-micro` nur für Kennzeichnungen auf Bildern.
- Erste Fassung („Kein Foto. KI.“, oben links, `text-small`) war auf kleinen Bildern zu groß.

## Grund

Fotorealistische Menschen und Orte wirken echt und sind damit Deepfakes im Sinne von Art. 3 Nr. 60. Sie müssen beim ersten Kontakt sichtbar gekennzeichnet sein (Art. 50 Abs. 4). Ein Produkt-Render eines erfundenen Produkts zeigt keine realen Personen oder Orte. Hier reichen der allgemeine Hinweis und die Details im Impressum, und die Inszenierung der Flasche bleibt frei.
