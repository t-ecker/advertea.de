# Nachtschicht 2026-11-15

## Ergebnis

- Fertig: `/shop/[sorte]`, `/shop`, `/warenkorb`, `/checkout`, `/werbekunden`, `/werbekunden/buchen`, `/warum-werbung`, `/ueber-uns`, `/impressum`, `/datenschutz`. Dazu der Text der 404-Seite.
- Nicht geschafft / unvollständig: nichts aus der Liste. Nicht gebaut wie vereinbart: Leitfaden, Referenzen, Kampagnen-Check. Wichtig: Ich habe **keine Seite im Browser gesehen** (keine Screenshots, kein Dev-Server). Alles ist gegen Code, gebautes HTML und gebautes CSS geprüft. Rechne beim ersten Durchklicken mit Feinschliff an Größen und Abständen, vor allem an den Stellen unter „Zuerst ansehen“.
- Lint/Build: grün
- Stand der Uhr: Die Schicht wurde einmal unterbrochen (Nutzungslimit) und um 03:05 fortgesetzt.

### Zuerst ansehen (hier ist das Risiko am größten)

1. **Produktseite, Bühne:** Sortenname als Riesenzeile hinter der Flasche. Die Schriftgröße folgt aus der Länge des längsten Worts und `--giant-char-width` (0,52, geschätzt). Läuft ein Name über oder wirkt zu klein: diesen einen Token ändern.
2. **Shop, Regal:** Preis-Zeile über den Flaschen, Überlappung `--shelf-overlap`, Flaschenhöhe `--bottle-shelf-height`.
3. **Warum Werbung, Rechnung:** hält an und baut sich per Scroll auf (`--price-story-scroll`). Prüfen, ob bei 375 px alles in eine Bildschirmhöhe passt.
4. **Flaschen-Zuschnitt:** `BottleStill` schneidet nach gemessenen Prozentwerten zu. Sitzt eine Flasche schief im Rahmen, stimmt `BOX` in `src/components/ui/BottleStill.tsx` nicht.

### Der Moment pro Seite

| Seite             | Moment                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Produktseite      | Sortenname als Riesenzeile hinter der klebenden Flasche, Zeilen schieben sich beim Scrollen auseinander; Sortenfarbe zieht ins Glas |
| Shop              | „0,99 €“ als Riesenzeile, davor steigen die drei Flaschen hinter der Regalkante auf; Cursor nimmt die Farbe der Flasche an          |
| Warenkorb         | Preis-Balken: was die Flaschen ohne Werbung kosten würden und was die Werbung übernimmt                                             |
| Werbekunden       | Kennzahlen vorne, Preis-Balken baut sich einmal auf, Flasche mit Werbefläche bleibt neben den Formaten stehen                       |
| Buchungstool      | Live-Vorschau des Motivs und Preis, der mitrechnet (bewusst ruhig)                                                                  |
| Warum Werbung     | Die Rechnung einer Flasche in drei Schritten, an den Scroll gekoppelt; ausgeschlossene Branchen streichen sich durch                |
| Über uns          | Vision als Leitsatz, dessen Wörter sich beim Scrollen mit Tinte füllen; Gruppenfoto                                                 |
| Checkout, Rechtl. | Typografie und Ruhe (Ausnahme laut Auftrag)                                                                                         |

## Hier hätte ich dich gefragt

### Was kostet die Flasche ohne Werbung?

- Seite/Datei: Produktseite, Warenkorb, Warum Werbung, Werbekunden / `src/content/pricing.ts`
- Frage: Die Entscheidung vom 11.11. nennt 2,19 € − 1,20 € = 0,99 €. `priceChart.ts` und `aufbau.md` nennen 43,1 % und 0,99 €. Das passt nicht zusammen. Was gilt?
- Meine Entscheidung: `priceChart.ts` gilt (neuer, in `aufbau.md` abgehakt). Daraus folgt 1,74 € ohne Werbung, 0,75 € zahlt die Werbung. Die Seiten zeigen „0,99 € statt 1,74 €“.
- Alternative: 2,19 € und 1,20 € wie auf dem Etikett im Render.
- Ändern: nur `src/content/priceChart.ts` (Anteil) bzw. `shelf` in `src/content/pricing.ts`. Alles andere rechnet sich neu.

### Werbeformate und Preise

- Seite/Datei: `/werbekunden`, `/werbekunden/buchen` / `src/content/advertisers.ts`
- Frage: Welche Formate gibt es, was kosten sie, ab welcher Auflage?
- Meine Entscheidung: zwei Formate, weil der Render zwei Anzeigen übereinander zeigt: „Halbe Fläche“ (0,38 € pro Flasche) und „Ganze Fläche“ (0,75 € pro Flasche, genau der Betrag, den die Werbung pro Flasche übernimmt). Auflage 5.000 bis 100.000, Laufzeit 4, 8 oder 12 Wochen. Auf der Seite steht „Beispielwerte für dieses Hochschulprojekt“.
- Alternative: Preis pro Kampagne oder pro 1.000 Flaschen, mehr Formate (Deckel, Kiste).
- Ändern: `adFormats`, `circulation`, `durations` in `src/content/advertisers.ts`.

### Motiv-Vorschau im Buchungstool

- Seite/Datei: `src/sections/booking/BookingTool.tsx`
- Frage: Vorschau auf dem Flaschen-Standbild oder ohne?
- Meine Entscheidung: flach, im Seitenverhältnis der Werbefläche, neben der Flasche. Ein Bild auf gewölbtes Glas zu montieren sieht ohne Sichtprüfung schnell falsch aus, und die Maße der Werbefläche sind offen.
- Alternative: Motiv per CSS auf den Werbeblock des Standbilds legen (Lage steht in `WhyAdsBracket.tsx`: 37,56 % bis 75,76 % der Bildhöhe).
- Ändern: Block „Vorschau“ im `<aside>` von `BookingTool.tsx`, Verhältnisse `--booking-motif-ratio-*` in `tokens.css`.

### Partner-Stores echt oder fiktiv?

- Seite/Datei: `/shop`, Produktseite / `src/content/stores.ts`
- Frage: Gibt es echte Läden?
- Meine Entscheidung: fiktiv. Zehn Läden mit erkennbar erfundenen Namen („Bio-Markt Musterhof“, „Musterstraße 1“), echten Städten und PLZ (damit die Suche etwas findet), jeder mit „Beispiel“ gekennzeichnet, dazu ein Hinweis unter der Liste.
- Alternative: nur ein Eintrag oder gar keine Liste, bis echte Läden feststehen.
- Ändern: `src/content/stores.ts`. Sobald kein Eintrag mehr `isExample: true` hat, verschwinden Badge und Hinweis von selbst.

### Team: Namen und Rollen

- Seite/Datei: `/ueber-uns` / `src/content/about.ts`
- Frage: Wer steht mit welchem Namen, welcher Rolle und welchem Foto auf der Seite?
- Meine Entscheidung: vier Plätze mit „Name folgt“ / „Rolle folgt“ und Fotoslots. Keine erfundenen Namen, auch deinen habe ich nicht eingetragen.
- Alternative: Team-Sektion weglassen, bis alles da ist.
- Ändern: `about.team.members` in `src/content/about.ts`.

### Impressum: Pflichtangaben und Disclaimer

- Seite/Datei: `/impressum`, `/datenschutz` / `src/content/legal.ts`
- Frage: Wer ist verantwortlich (Name, Anschrift, E-Mail)? Wie lautet der Disclaimer aus Folie 139?
- Meine Entscheidung: markierte Platzhalter. Sie stehen auf der Seite sichtbar hervorgehoben mit „TODO“ am Anfang. **So darf die Seite nicht live gehen.** Der restliche Text ist ein Entwurf nach dem, was die Seite wirklich tut, kein geprüfter Rechtstext.
- Alternative: keine.
- Ändern: `imprint.blocks`, `privacy.blocks` in `src/content/legal.ts`.

### Versand im Warenkorb und Checkout

- Seite/Datei: `src/content/shop.ts` (`cart.summary`, `checkout.steps.shipping`)
- Frage: Soll die Demo Versandkosten zeigen?
- Meine Entscheidung: nein. Im Warenkorb steht „Versand: entfällt in der Demo“, im Checkout bei den Versandarten „Demo“ statt eines Preises. Pfand (0,15 € pro Flasche, vom Etikett) rechne ich ein.
- Alternative: Beispiel-Versandkosten.
- Ändern: `shippingValue` und `steps.shipping.price`.

### Checkout: wie viele Schritte?

- Seite/Datei: `src/sections/checkout/CheckoutFlow.tsx`
- Frage: `aufbau.md` sagt nur „bis zur Zahlungsauswahl“.
- Meine Entscheidung: Adresse → Versand → Zahlungsart auf einer Seite. „Weiter zur Zahlung“ bricht ab und zeigt den Hinweis. Die Eingaben liegen nur im Zustand der Komponente (nicht einmal im localStorage).
- Alternative: eigene Route pro Schritt.
- Ändern: `CheckoutFlow.tsx`, Texte in `checkout` (`src/content/shop.ts`).

## Annahmen und Platzhalter (TODO)

Alle stehen mit `TODO` in `src/content/`:

- `pricing.ts`: Preis 0,99 € (wie `flavors.ts`, dort schon „TODO: Preis bestätigen“).
- `advertisers.ts`: Formate, Preise pro Flasche, Mindestauflage, Laufzeiten sind Beispielwerte. „Zwei Anzeigen pro Flasche“ und „QR-Code auf jeder Anzeige“ habe ich aus dem Render `ad-gruentee-zitrone` abgelesen; die Auswertung per QR-Code ist eine Annahme. Ansprache: Du.
- `advertisers.ts` → `reach.items`: Beschreibung der Zielgruppe („jung, urban, in Ausbildung oder Studium“) aus der Persona Lena abgeleitet, keine Reichweitenzahlen. Das Rechenbeispiel rechnet nur mit den Beispielpreisen.
- `stores.ts`: zehn fiktive Läden, alle `isExample: true`.
- `about.ts`: Team-Namen und Rollen fehlen. „Wir studieren an der Hochschule Heilbronn … im Fach Online Marketing“ stammt aus `CLAUDE.md`.
- `legal.ts`: Verantwortliche Person, Kontakt, Disclaimer Folie 139, Prüfung des Vertrags mit Vercel. Die Anschrift von Vercel (Covina, Kalifornien) habe ich aus dem Gedächtnis eingetragen: bitte gegen deren Website prüfen.
- `shop.ts` → `product.facts`: „Cold Brew: kalt aufgegossen“ stammt aus den Sortenbeschreibungen. Vollständige Zutatenlisten habe ich nicht erfunden; die Produktseite zeigt Beschreibung, Nährwerte und Pfand aus `flavors.ts` und dem Etikett.
- `shop.ts` → `checkout.steps.shipping.options`: „zwei bis drei Werktage“ und „Mehrweg-Karton“ sind Demo-Texte.
- `tokens.css`: `--booking-motif-ratio-half/-full` am Render geschätzt, bis die Maße der Werbefläche feststehen.
- Keine neue Farbe und keine neue Dependency.

## Benötigte Fotos (Slot, Format, Beschreibung)

**Stand 16.11.2026:** Alle Fotos sind eingesetzt außer `aboutHeader` und `aboutMission` (Über uns, Platzhalter). Kein Gruppenfoto und keine Porträts vom Team: Firmensitz (`aboutHeadquarters`) und Etiketten-Tisch (`aboutWorkbench`) stehen in der Sektion „Gemacht in Heilbronn“.

Alle Slots stehen in `src/content/images.ts` (ohne `src`, die Seite zeigt den Platzhalter mit der Beschreibung). Handy-Look, echter Alltag.

| Slot               | Format | Seite           | Beschreibung                                                                                                                    |
| ------------------ | ------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `productZitrone`   | 4:3    | Produkt Grüntee | Früher Morgen im Hörsaal, Studentin mit Laptop, offene Flasche Grüntee Zitrone auf dem Klapptisch, Fensterlicht                 |
| `productKamille`   | 4:3    | Produkt Kamille | Abend im WG-Zimmer, warme Lampe, junge Frau mit Decke und Buch, Flasche Kamille & Pfirsich auf dem Fensterbrett, gern mit Katze |
| `productMate`      | 4:3    | Produkt Mate    | Nachts am WG-Küchentisch, zwei Studierende mit Laptops und Karteikarten, zwei Flaschen Mate & Blutorange, Blitz                 |
| `advertisersDesk`  | 4:3    | Werbekunden     | Schreibtisch im Co-Working, Flasche mit der Rückseite (zwei Anzeigen, scharf lesbar) zur Kamera, eine Hand greift danach        |
| `aboutGroup`       | 4:3    | Über uns        | Alle vier Teammitglieder am Tisch mit Flaschen, Etiketten-Entwürfen und Laptops. Echtes Foto, kein KI-Bild                      |
| `aboutMember1`–`4` | 4:5    | Über uns        | Je ein Porträt am Campus (Backsteinwand, Mensa, Treppe, Seminarraum), mit Flasche. Echte Fotos                                  |

Außerdem fehlen Renders: Das Standbild der Werbefläche (`ad-*`) gibt es nur für Grüntee Zitrone. Werbekunden-Seiten und „Warum Werbung“ zeigen deshalb immer diese Flasche.

## Später zusammenführen (Startseite blieb unangetastet)

- Pfeil-Icon: Startseite und Footer haben das SVG inline, Unterseiten nutzen `ArrowIcon` aus `ui/Icons.tsx`.
- FAQ der Startseite (`Faq.tsx`) und `ui/Accordion.tsx` sind dasselbe Markup.
- Faktenliste in `Sustainability.tsx` und `ui/FactList.tsx`, Kennzahl-Klassen in `WhyAdsChart.tsx` und `figureClass` in `ui/Stat.tsx`.
- Streifenmuster der Werbefläche: `WhyAdsChart.tsx` und `ui/PriceBar.tsx` definieren es je einmal.
- `src/components/PagePlaceholder.tsx` nutzen nur noch Leitfaden und Referenzen.
- `site.defaultDescription` und der Instagram-Link der Startseite tragen noch ihr `TODO`.

## Stilinventar

Maßstab ist die Startseite (`src/sections/home/*`). Jede Unterseite ist gegen diese Liste gebaut.

- **Headlines:** `<Heading>` fett, eng, `text-balance`, zwei Block-Spans aus einem Array im Content (`heading: ["…", "…"]`, wie `home.ts`). Neu: `<Lines>` in `ui/Heading.tsx` rendert die Spans. Keine Schlusspunkte, keine Eyebrows, keine Kursive.
- **Riesenzeile:** eine pro Seite, wirkt als Bild (Vorbild `Community`, `FooterMark`). Neu: `--text-giant` (Preis im Shop, Sortenname hinter der Flasche) und `--text-statement` (Leitsatz, Wörter füllen sich per Scroll).
- **Reveals:** `y` + `opacity`, `easeFromToken("--ease-out")`, `--dur-slow`, `--stagger`, `scrollTrigger: { once: true }` in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` (Vorbild `FooterMark`). Neu: `ui/Reveal.tsx` (Kinder mit `data-reveal`). Seitenkopf steigt per CSS auf (`animate-rise`), damit ohne JS alles sichtbar ist.
- **Anhalten (sticky):** Sektion höher als der Bildschirm, Inhalt `sticky top-0 h-svh`, Höhe über Token (Vorbild `--why-hold`, `--community-scroll`). Genutzt in Warum Werbung (`--price-story-scroll`) und für die Flasche der Produktseite.
- **Scrub:** nur für große Übergänge (`scrub: true`, `ease: "none"`), nie für einfache Reveals (Vorbild `Community`).
- **Kennzahlen:** `--text-figure`, `font-bold tabular-nums`, Beschriftung `text-small text-text-muted` darunter (Vorbild `WhyAdsChart`). Neu: `ui/Stat.tsx`, `figureClass`.
- **Diagramme:** Graustufen `--color-chart-make/-trade/-tax`, Werbefläche gestreift in `--color-chart-ad` (Muster 9 / 3,6 / 45° wie `WhyAdsChart`), baut sich einmal auf. Neu: `ui/PriceBar.tsx` (Balken statt Ring), Zahlen aus `priceChart.ts` über `content/pricing.ts`.
- **Faktenliste:** `<dl>`, Punkte mit `border-t border-text pt-4`, Titel fett, Text klein gedämpft (Vorbild `Sustainability`). Neu: `ui/FactList.tsx`.
- **Linien statt Kästen:** Listen mit `border-t border-border` (Vorbild `Faq`, `SiteFooter`). Einzige Card: Kauf-Card (`bg-surface rounded-lg`).
- **Hauptaktion:** `<Button>` primary mit Pfeil (`ui/Icons.tsx` → `ArrowIcon`, gleicher Pfad wie auf der Startseite), eine pro Sektion. Nebenaktionen `secondary` oder Textlink (`underline decoration-1 underline-offset-4`, Hover per Deckkraft).
- **Akkordeon:** `<details name>` wie `Faq`. Neu: `ui/Accordion.tsx`.
- **Fotos:** `<Photo>` mit Slot aus `images.ts` (Verhältnis + Brief, Handy-Look), `rounded-lg`. Flasche als Standbild über `stillUrl`, neu `ui/BottleStill.tsx` (eng zugeschnitten).
- **Cursor-Farbe:** `Cursor.tsx` setzt sie schon nach Route (Produktseite = Sorte, sonst Zitrone). Im Shop-Regal zusätzlich `setCursorColor` beim Hover über eine Flasche.
- **Reduced Motion:** `gsap.matchMedia()`, `motion-safe:`/`motion-reduce:`, Motion mit `reducedMotion="user"`. Tokens schalten Dauer und Stagger selbst ab.
