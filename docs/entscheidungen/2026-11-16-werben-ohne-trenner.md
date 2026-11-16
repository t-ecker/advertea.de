# Werbekunden-Seite: kaum Trennlinien, keine Gesamtpreise

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/sections/advertisers/*`, `src/components/ui/Stat.tsx`, `src/components/ui/Accordion.tsx`, `src/sections/booking/BookingTool.tsx`, `src/content/advertisers.ts`

## Entscheidung

- Trennlinien nur noch bei „Zwei Formate, eine Rückseite“. Ohne Linien: Kennzahlen (`Stat`), Kostenaufteilung (Model), Reichweite (`FactList rules={false}`), Ablauf in vier Schritten, FAQ (`Accordion`). Abstand und Typografie gliedern statt Linien.
- Keine Gesamtpreise für Kampagnen öffentlich: Rechenbeispiel und „Kampagnenpreis“ im Buchungstool entfernt, ebenso „ab 5.000 Flaschen“. Preise pro Fläche und Flasche bleiben.
- Das Buchungstool endet mit „Anfrage senden“. Den Kampagnenpreis gibt es als Angebot.

## Grund

Die Seite wirkte durch die vielen Linien unruhig. Gesamtpreise legen sich zu früh fest, bei Werbekunden ist ein Angebot nach Anfrage üblich.
