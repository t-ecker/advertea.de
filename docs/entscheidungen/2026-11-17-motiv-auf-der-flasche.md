# Buchungstool: Motiv auf der Flasche, mit Prüfung

- Datum: 2026-11-17
- Branch: design/unterseiten-motion
- Betrifft: `src/sections/booking/BookingTool.tsx`, `src/components/booking/MotifBottle.tsx`, `src/lib/motifCheck.ts`, `src/content/advertisers.ts` (`adFormats[].mm/px`, Texte), `src/styles/tokens.css`

## Entscheidung

- Maße (Annahme, Etikettmaße offen): halbe Fläche 60 × 55 mm, mind. 710 × 650 px; ganze Fläche 60 × 115 mm, mind. 710 × 1360 px (300 dpi). Das Render passt dazu auf unter 3 %.
- Schritt „Motiv“ zeigt die Vorgabe vor dem Hochladen (Skizze, Maße, Pixel).
- Prüfung im Browser: Seitenverhältnis darf höchstens 3 % abweichen. Sonst kommt das Motiv nicht auf die Flasche, bis man „Mittig zuschneiden und ansehen“ wählt. Zu kleine Auflösung: nur Hinweis. Formatwechsel prüft neu, ein Zuschnitt gilt nur für sein Format.
- Vorschau: Motiv in der vermessenen Werbefläche des Renders `ad-gruentee-zitrone` (halb = obere Anzeige, ganz = beide), per Canvas um die Flasche gebogen (asin-Verteilung, Fläche = 81 % des Durchmessers), darüber Licht- und Schattenverlauf. Immer die Zitrone-Rückseite, weil es nur dieses Render gibt.
- Layout: Desktop Schritte links (6 Spalten), Flasche groß rechts und stehend, Zusammenfassung darunter ohne Linien. Mobil Flasche oben, nach passendem Motiv scrollt die Seite zu ihr.
- Nichts verlässt den Browser (Object-URLs, werden freigegeben).

## Grund

Werbekunden sollen sehen, wie ihr Motiv wirklich auf der Flasche wirkt, und vorher wissen, welches Format nötig ist.
