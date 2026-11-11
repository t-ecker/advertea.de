# Startseite: mobiles Layout, Platzhalter, Texte

- Datum: 2026-11-10
- Branch: feat/startseite
- Betrifft: Startseite, `src/content/`, `public/bottle/`

## Entscheidung

- **Mobil:** Die Flasche klebt oben (ca. 45 % der Höhe), der Text scrollt darüber. Überlappt Text die Flasche, tritt sie zurück (kleiner, blasser). Vorbild: Slight Twist mobil.
- **Sorten:** vorerst Platzhalter-Sorten (`src/content/flavors.ts`).
- **Platzhalter-Frames:** Nur `turn-ad` liegt im Repo. `turn-nutrition` und `zoom-seal` werden lokal erzeugt (`npm run frames:placeholder -- --all`) und nicht committet. Fehlt eine Sequenz (z. B. im Vercel-Preview), zeigt die Flasche das passende Standbild.
- **Texte:** Claude Code schreibt Entwürfe im Ton aus `docs/marke.md`, keine leeren Platzhalter. Nur belegte Fakten, keine erfundenen Zahlen. Das Team ändert sie später in `src/content/`.
- **Arbeitsweise:** Die Startseite baut eine Person (t-ecker), keine Aufteilung.

## Grund

Der Vorschlag aus `docs/aufbau.md` ist bestätigt und um das Zurücktreten der Flasche ergänzt, weil Text über der Flasche sonst schlecht lesbar ist. Platzhalter-Sequenzen bleiben aus dem Repo, um es klein zu halten.
