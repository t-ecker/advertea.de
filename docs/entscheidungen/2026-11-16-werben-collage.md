# Werbekunden: Collage, Ablauf wie die Werte, ohne Kennzahlen

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/sections/advertisers/Reach.tsx`, `src/sections/advertisers/Process.tsx`, `src/app/werbekunden/page.tsx`, `src/content/advertisers.ts`, `src/content/images.ts`

## Entscheidung

- „Das Modell in vier Zahlen“ unter dem Seitenkopf entfällt (`Figures.tsx` gelöscht).
- „Jede Flasche ist ein Kontakt“: statt eines Fotos eine Collage aus fünf Bildern, alle zeigen die Rückseite mit den Anzeigen in verschiedenen Momenten und auf verschiedenen Sorten. Desktop: links groß über zwei Reihen, rechts zwei, darunter ein Quadrat und ein breites Bild. Mobil: groß, zwei Quadrate, zwei volle Breiten. Neue Slots `adCollage*`.
- „In vier Schritten auf die Flasche“ aufgebaut wie „Fünf Dinge, die für uns gelten“ (Über uns): Headline links (bleibt stehen), Schritte rechts als große Titel mit Nummer.
- Abschluss nur Headline und Button, ohne Text.

## Grund

Die Seite soll zeigen, wie die Werbefläche im Alltag wirkt, statt sie mit Kennzahlen zu erklären.
