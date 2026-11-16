# Product

<!-- impeccable:product-schema 1 -->

Kurzfassung von `docs/marke.md` und `docs/aufbau.md`. Bei Widersprüchen gelten diese beiden Dateien.

## Platform

web

## Users

- **Primär: Lena, Käuferin.** 23, Studentin in Stuttgart, ca. 900 € im Monat. Will gutes Gewissen ohne Verzicht, gesünder trinken und Geld sparen. Nervt: Bio ist zu teuer, Greenwashing, Einwegplastik. Werbung stört sie nicht, solange sie ehrlich ist. Sie kommt meist mobil (Instagram, YouTube, Pinterest).
- **Sekundär: Jonas, Werbekunde.** 34, Head of Marketing bei einem nachhaltigen Mode-Startup in Berlin. Will eine junge, nachhaltige Zielgruppe offline erreichen und den ROI belegen. Nervt: teure Social Ads, Streuverluste, schwer messbare Offline-Werbung. Hat einen eigenen Bereich unter `/werbekunden`.

## Product Purpose

Advertea ist ein Bio-Cold-Brew-Tee von GreenSip in recycelbaren 330-ml-Glasflaschen, Fairtrade. Firmen buchen eine Werbefläche auf der Flasche, das Geld senkt den Preis auf unter 1 €. Die Website erklärt dieses Modell, verkauft den Tee (Shop als Demo) und gewinnt Werbekunden (Buchungstool als Demo).

Kontext: Semesterprojekt (HHN, Online Marketing). Die Seite läuft ca. 2 Monate auf advertea.de. Ziel ist Awwwards-Niveau.

## Positioning

Werbung zahlt den Preisunterschied zwischen Bio und billig. Niemand muss zwischen Preis und Nachhaltigkeit wählen. Jede Flasche zeigt, wie viel die Werbung spart. Werbung ist hier etwas Positives, nie etwas, wofür man sich entschuldigt.

## Operating Context

- Käufer finden den Tee online, im Supermarkt, im Bio-Markt und im Café. Die Website führt zum Shop und zu Partner-Stores.
- Werbekunden prüfen Formate, Reichweite und Preise und stellen eine Anfrage über das Buchungstool.

## Capabilities and Constraints

- Routen und Inhalte: `docs/aufbau.md`.
- Shop, Checkout, Buchungstool und Kampagnen-Check sind Demos. Sie enden vor dem Abschluss mit einem Hinweis auf das Hochschulprojekt. Nichts wird gesendet oder gespeichert außer im localStorage des Besuchers. Kein Backend, kein Tracking, keine Analytics.
- Die Flasche besteht aus vorgerenderten Bildern (`docs/flasche.md`), kein Echtzeit-3D, keine 360°-Drehung per Drag.
- UI-Sprache Deutsch. Ansprache Du, im Werbekunden-Bereich noch offen.
- Offen (siehe `docs/aufbau.md` → Offene Punkte): Sortenliste, Preise mit und ohne Werbung, Werbeformate und Preise, Partner-Stores, Disclaimer-Wortlaut, Texte.

## Brand Commitments

- Name „Advertea“, Logo-Schriftzug „ADVERTEA“.
- Headline aus dem Mockup: „Werbung zahlt mit. Du trinkst.“
- Ton Käufer: locker, mit Humor, frech, nie belehrend. Keine Öko-Kitsch- oder Verzichts-Rhetorik, keine Greenwashing-Floskeln.
- Ton Werbekunden: sachlich, knapp, selbstbewusst, Zahlen statt Buzzwords.
- Werte: Zugänglichkeit, Nachhaltigkeit (Bio, Fairtrade, Glas, klimaneutral bis 2030), Transparenz, glaubwürdige Werbung, Chancengleichheit.
- Ausgeschlossene Werbekunden: alles, was den Werten widerspricht, zum Beispiel Fast Fashion, Alkohol, Tabak, Glücksspiel, Waffen. Nur Beispiele nennen, nie eine vollständige Liste (`src/content/excluded.ts`).

## Evidence on Hand

Noch keine echten Belege: keine Produktfotos, keine Renders, keine echten Partner, Zahlen, Kunden oder Zitate. Spätere Arbeit darf nichts davon erfinden. Beispieldaten (z. B. Partner-Stores) müssen auf der Seite als Beispiel gekennzeichnet sein. Die Flasche zeigt bis zu den Renders Platzhalter-Frames.

## Product Principles

1. Das Werbemodell ist der Kern und wird selbstbewusst erzählt, nicht versteckt.
2. Nachhaltigkeit wird gezeigt, nicht behauptet.
3. Ehrlich bleiben: keine erfundenen Zahlen, Demos sind als Demos erkennbar.
4. Zwei Zielgruppen, eine Marke: Käufer verspielt, Werbekunden ruhig und faktenbasiert.

## Accessibility & Inclusion

Ziel ist WCAG 2.2 AA. Jede Animation hat eine `prefers-reduced-motion`-Variante. Jede Seite funktioniert ab 375 px Breite.
