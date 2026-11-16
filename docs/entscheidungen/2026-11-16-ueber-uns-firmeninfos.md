# Über uns bekommt Firmeninfos statt Gruppenfoto

- Datum: 2026-11-16
- Branch: design/unterseiten-motion
- Betrifft: `src/content/about.ts`, `src/content/images.ts`, `src/sections/about/AboutSections.tsx`, `src/app/ueber-uns/page.tsx`, `src/components/ui/FactList.tsx`

## Entscheidung

- Neue Sektion „Gemacht in Heilbronn“ nach den Werten: Firmensitz-Foto mit Fakten (Sitz Weipertstraße 47, 74076 Heilbronn, Bildungscampus; gegründet 2023, neu ausgerichtet im Oktober 2026; über 40 Städte und mehr als 600 Partnerläden, ohne Trennlinien). „Wie es angefangen hat“ mit dem Foto vom Etiketten-Tisch ist wieder entfallen (überlud die Seite mit Bild und Farbe, keine neuen Infos).
- Gründer ohne Namen: „vier Studierende“. Keine Porträts, kein Gruppenfoto (passt zu `2026-11-16-wirkt-wie-echte-firma.md`).
- Adresse: Weipertstraße 47 ist die Navi-Adresse des Bildungscampus laut hs-heilbronn.de (Besucheradresse dort ohne Straße).
- Die Zahlen sollen ein etabliertes, verbreitetes Produkt zeigen (auch Kiosk und Café), keine Neugründung.
- Seitenkopf und „Warum wir das machen“ bekommen eigene Bilder zu Vision und Mission (`aboutHeader`, `aboutMission`, noch Platzhalter).
- `FactList` kann einspaltig (`columns={1}`) für schmale Spalten.

## Grund

Firmensitz und Etiketten-Tisch erzählen, wer hinter Advertea steht, nicht warum. Neben Vision und Mission wirkten sie fehl am Platz.
