# Aufbau der Website

Quelle: Teamnotizen „Website“, Stand 10.11.2026. Hintergrund zu Marke und Zielgruppen in `docs/marke.md`. Bei Änderungen am Aufbau diese Datei anpassen und kurz in `docs/entscheidungen/` begründen.

**Status-Werte:** `offen` · `in Arbeit` · `Review` · `fertig`
**Owner:** Name der Person, die den Bereich gerade baut. Fremde Bereiche nicht anfassen.

## Seiten

| Route                 | Seite              | Zielgruppe  | Zweck                                               | Priorität | Owner   | Status    |
| --------------------- | ------------------ | ----------- | --------------------------------------------------- | --------- | ------- | --------- |
| `/`                   | Startseite         | beide       | Erster Eindruck, Konzept erklären, zum Shop führen  | fest      | t-ecker | in Arbeit |
| `/shop`               | Shop               | Käufer      | Übersicht aller Sorten, Partner-Stores              | fest      | t-ecker | Review    |
| `/shop/[sorte]`       | Produktseite       | Käufer      | Eine Sorte im Detail, Kauf-Card, Nährwerte          | fest      | t-ecker | Review    |
| `/warenkorb`          | Warenkorb          | Käufer      | Inhalt prüfen, Menge ändern                         | fest      | t-ecker | Review    |
| `/checkout`           | Checkout           | Käufer      | Bestellablauf als Demo, endet vor der Zahlung       | fest      | t-ecker | Review    |
| `/warum-werbung`      | Warum Werbung      | Käufer      | Erklärt, wie Werbung den Preis senkt                | fest      | t-ecker | Review    |
| `/probieren`          | Probierpaket       | Käufer      | Landing Page der Instagram-Kampagne, ohne Suchindex | fest      | t-ecker | Review    |
| `/werbekunden`        | Werbekunden: Infos | Werbekunden | Werbeformate, Reichweite, Preise                    | fest      | t-ecker | Review    |
| `/werbekunden/buchen` | Kampagne buchen    | Werbekunden | Buchungstool als Demo, ohne Abschluss               | fest      | t-ecker | Review    |
| `/ueber-uns`          | Über uns / Mission | beide       | Mission, Werte, Firmeninfos (Sitz, Gründung)        | fest      | t-ecker | Review    |
| `/impressum`          | Impressum          | –           | Pflichtangaben und Disclaimer aus Folie 139         | fest      | t-ecker | Review    |
| `/datenschutz`        | Datenschutz        | –           | Datenschutzerklärung                                | fest      | t-ecker | Review    |
| `/agb`                | AGB                | –           | Fiktive AGB: Bestellung, Pfand, Versand, Widerruf   | fest      | t-ecker | Review    |

Kein Blog, keine Referenzen-Seite und kein Design-Leitfaden (bewusst weggelassen, siehe `docs/entscheidungen/2026-11-23-footer-kontakt-seiten.md`). Referenzkunden stehen als Ticker auf `/werbekunden`.

**Landing Pages** (Customer Journey, siehe `docs/entscheidungen/2026-11-23-landing-pages.md`): Social Ads für Endkunden → `/`, Werbekunden-Akquise (LinkedIn, E-Mail) → `/werbekunden`, QR-Code auf der Flasche → `/warum-werbung`, Produkt-Ads → `/shop/[sorte]`, Instagram-Kampagne Probierpaket → `/probieren`.

**Grundgerüst** (Next.js, Tokens, Routen, Flaschen-Player, CI): Review

Optionale Funktion: **Kampagnen-Check** auf `/werbekunden` (siehe unten).

Unterseiten: gebaut in der Nachtschicht vom 15.11.2026 (Branch `feat/unterseiten-nacht`).

Reihenfolge beim Bauen: Grundgerüst → Startseite → Design festgelegt (Phase 3, siehe `docs/design.md`, 13.11.2026) → Produktseite → Shop → Warenkorb/Checkout → Werbekunden → Rest. Optionale Seiten und Funktionen erst, wenn alle festen fertig sind.

**Keine 360°-Drehung per Drag**, nirgends (weder Shop, Produktseite noch Buchungstool). Drehungen und Flüge der Flasche gibt es nur auf der Startseite. Auf Unterseiten bewegt sie sich nur leicht: schweben und beim Scrollen um wenige Grad neigen (`FloatingBottle`, siehe `docs/entscheidungen/2026-11-16-unterseiten-bewegung.md`).

## Global

### Navigation

Eine Navigation für alle Seiten (`src/components/layout/SiteNav.tsx`), Texte in `src/content/ui.ts`.

- **Punkte:** „Werben“ → `/werbekunden`, „Über uns“ → `/ueber-uns`, „Shop“ → `/shop`. „Shop“ ist immer hervorgehoben (gefüllte Pille, `--color-text` / `--color-bg`), die anderen sind Textlinks. Kein „Menü“, kein Menü-Sheet.
- **Desktop (ab 768 px):** oben rechts, rechte Kante am Seitenrand (`--spacing-gutter`), bündig mit dem Flaschenende im Hero.
- **Mobil (unter 768 px):** schwebende Pille unten mittig mit denselben Punkten. Passt bei 375 px in eine Zeile.
- **Warenkorb:** runder Icon-Button mit Anzahl-Badge rechts neben „Shop“, nur ab 1 Artikel im DOM. Blendet kurz ein (Reduced Motion: nur Opacity).
- **Logo:** kleiner Schriftzug „ADVERTEA“ oben links als Link zur Startseite, auf allen Seiten außer der Startseite. Dort übernimmt die Flasche diese Rolle.
- **Aktive Seite:** `aria-current="page"` und Unterstrich, außer bei „Shop“.
- Seiten ohne Navigationspunkt (Warum Werbung, Kampagne buchen, Impressum, Datenschutz, AGB) sind über den Footer erreichbar.

### Footer

Auf allen Seiten gleich (`src/components/layout/SiteFooter.tsx`). Oben der Schriftzug „ADVERTEA“ über die volle Breite (`FooterMark`, unten leicht angeschnitten): Die Buchstaben steigen beim Hereinkommen einmal nacheinander auf, mit Maus hebt sich ein Buchstabe und nimmt eine Sortenfarbe an (Reduced Motion: steht fertig). Darunter vier Spalten: Entdecken (Shop, Warum Werbung, Über uns), Für Marken (Werben, Kampagne buchen), Rechtliches (Impressum, Datenschutz, AGB), Kontakt (kontakt@advertea.de, Instagram, LinkedIn; Adressen in `src/content/site.ts`). Dann zwei gleich starke Wege: „Bio-Tee unter 1 €“ → „Zum Shop“ (primär) und „Deine Marke auf unserer Flasche?“ → „Als Marke werben“ (sekundär), je mit Linie darüber. Ganz unten Projekt-Hinweis und allgemeiner KI-Hinweis mit Link auf `/impressum#ki`. Linie oben und unten, auf der Startseite folgt mit Abstand das Mini-Game.

### Cursor

Mit Maus folgt dem Zeiger ein Kreis mit kurzer Spur (`src/components/ui/Cursor.tsx`), der normale Zeiger bleibt. Er liegt hinter allen Inhalten und ist nur auf dem freien Seitenhintergrund zu sehen (Schrift, Bilder, Renders und die Sortenform liegen darüber). Farbe = Etikett, das gerade zu sehen ist: Startseite bis Sektion 3 Zitrone, in Sektion 3 die gewählte Sorte, ab der Drehung zu Sektion 4 Mate; Produktseite in ihrer Sorte, sonst Zitrone. Touch: kein Kreis. Reduced Motion: ohne Spur.

### Mini-Game (nur Startseite)

Unter dem Footer als Easter Egg, **nur am Desktop** (Maus, ab 48rem; auf Handy und Touch kein Spiel). Pixelart in 240 × 120 Pixeln, ganzzahlig hochskaliert: Himmel, Wolken, Stadt. Die drei Sorten fallen, eine Figur mit Mehrweg-Kiste fängt sie (folgt der Maus, auch Pfeiltasten). Zähler für gefangene Flaschen. Die Flaschen sind die echten Renders. Fängt man einen Gegner (Seitenhieb auf andere Getränke, ohne Marken: Limo, Energy-Drink, Eis-Latte), ist sofort Game over mit „Nochmal“. Gegner-Fotos als Bildplätze in `src/content/images.ts` (`game*`), bis dahin gezeichnet. Es wird laufend schneller, der Anteil der Gegner steigt. Startet nur per Klick, pausiert außerhalb des Bildes. Rekord im localStorage. Code: `src/components/game/`, Texte `src/content/game.ts`, Farben `--game-*`. Status: Review

### SEO

Seitentitel und Beschreibungen pro Route in `src/content/`. FAQ der Startseite zusätzlich als strukturierte Daten (JSON-LD `FAQPage`).

## Startseite

Sieben Sektionen, jede ungefähr eine Bildschirmhöhe (Sortiment: ein Bildschirm pro Sorte). Desktop: links Text, rechts die Flasche. Die Flasche bleibt rechts fixiert und wandert beim Scrollen mit. Ihre Ansicht ändert sich pro Sektion (Sequenzen siehe `docs/flasche.md`).

| #   | Sektion        | Links: Inhalt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Rechts: Flasche                                                                                                                                                                              | Sequenz                                                                 |
| --- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1   | Hero           | Variante „E7“: hell (`--color-bg`), liegende Flasche (`hero-liegend.png`, fast über die ganze Breite, links mehr Luft, Schatten im Code) mit „ADVERTEA“ als visueller Headline. Darüber „Bio unter 1 €“ (beginnt an der linken Kante des Schriftzugs), darunter „Möglich dank Werbung.“ (endet kurz vor dem Deckel), Schrift relativ zur Flaschenbreite. Kein Button, kein Fließtext. Die Flasche ist der CTA: Link zu `/shop`, mit Maus Cursor-Kreis „Zum Shop“                                                                                                                                                                                                                                                                                                                                                                                                             | Eigene liegende Flasche (`HeroBottle`). Beim Scrollen zu Sektion 2 fliegt sie an den Platz der Bühnen-Flasche, richtet sich auf und dreht dabei zur Werbefläche (`hero-rise`, echter Render) | Standbild `hero-liegend.png`, dann `hero-rise`                          |
| 2   | Warum Werbung  | Headline „Fast die Hälfte / zahlt die Werbung“, Donut „Preis ohne Werbung“ (Herstellung 55 %, Handel 29 %, MwSt 16 %) mit gelb gestreifter Werbefläche 43 %, daneben „43 %“ und „0,99 €“ (Werte in `src/content/priceChart.ts`). Satz „Klingt zu gut? So funktioniert Advertea“ → `/warum-werbung`, Button „Als Marke werben“ → `/werbekunden`. Desktop: Sektion hält an (ein langer Scroll bremst dort weich ab, der Rest der Geste wird verworfen, eine neue Geste scrollt weiter), das Diagramm steht ohne Animation fertig da (seit 16.11.2026), dann zeichnen sich Linie (von der gelben Fläche) und Klammer am Werbeblock der Flasche, ziehen sich beim Verlassen zurück (Reduced Motion: sofort fertig). Mobil (seit 23.11.2026): ohne Klammer, Donut über die Spaltenbreite (schmaler, damit die Labels im Bild bleiben), „43 %“ und „0,99 €“ nebeneinander darunter | Kommt mit `hero-rise` an, steht dann still (Standbild `ad-*`, kein Schweben), damit die Klammer sitzt                                                                                        | Ende von `hero-rise`, dann Standbild `ad-*`                             |
| 3   | Sortiment      | Links „Such dir einen Geschmack aus“, Sortenname groß (zweizeilig), Beschreibung, Nährwerte pro Flasche (kcal, Zucker, Koffein), Button „Zur Sorte →“. Rechts liegt eine flüssige Form in der Sortenfarbe (Metaballs, `FlavorShape`), die zur Sektion gehört; die Flasche landet beim Scrollen in ihrem Kern. Sie bildet sich ständig neu, reißt unter dem Cursor auf und wächst wieder zusammen. Desktop: Sektion hält an, die Sorten wechseln per Scroll, Text sofort, Form blendet in Farbe und Charakter über. Mobil: Wisch, Form in der Bühne oben. Touch: kein Schnitt. Reduced Motion: Form statisch                                                                                                                                                                                                                                                                  | Dreht über die Rückseite zur Front, die Sortenfarbe steigt im Glas auf; neigt sich leicht zum Cursor; bei jeder Sorte wechselt das Etikett                                                   | `turn-front`, dann Standbild `flavor-*` (Sorten ohne Render: `front-*`) |
| 4   | Nachhaltigkeit | Headline „Bio. Fair. / Mehrweg.“, Video als Karte (Landwirt im Feld, stumm, Schleife), vier Punkte im 2×2-Raster: Bio, Fairtrade, Mehrweg-Glas, Klimaneutral bis 2030. Hält eine Viertel-Bildschirmhöhe an                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Dreht zur Rückseite und zoomt auf Nährwerte und Siegel, groß und oben angeschnitten                                                                                                          | `turn-back`, dann Standbild `back-*`                                    |
| 5   | Community      | Große Zeile „Euer Alltag, unsere Flasche.“ (Social Proof: Begeisterung der Kundschaft), die Sektion hält an, vier Posts im Instagram-Rahmen fahren nacheinander von unten darüber (Collage, leicht gedreht). Posts sind erfunden (Semesterprojekt), Bilder kommen als AI-Bilder, Beschreibungen in `src/content/images.ts`. Reduced Motion: Raster ohne Anhalten                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | keine Flasche                                                                                                                                                                                | –                                                                       |
| 6   | FAQ            | Häufige Fragen zu Produkt und Werbemodell (Akkordeon)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | keine Flasche                                                                                                                                                                                | –                                                                       |
| 7   | Footer         | siehe Global                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | keine Flasche                                                                                                                                                                                | –                                                                       |

Nach Sektion 4 scrollt die Flasche mit der Seite weg. Wie genau (wegfahren, ausblenden, kleiner werden), entscheidet die Designphase.

### Mobil (neu entschieden, 23.11.2026)

Keine Bühne und keine Bildsequenzen. Jede Sektion zeigt ihre Flasche als Standbild, schräg und angeschnitten auf der Seite, wo auf Desktop die Bühne steht; sie darf in die Nachbarsektion ragen (`CornerBottle`). Hero: „Bio / unter 1 €“ groß oben links, „Möglich dank Werbung.“ darunter, Button „Zum Shop“, Flasche groß diagonal (Boden unten links, Deckel oben rechts). Sektion 2: Donut gestapelt, die gelbe Fläche im Diagramm beschriftet („Zahlen die Marken 43 %“), darunter links groß 0,99 €, „Klingt zu gut?“ und Button, rechts daneben schräg die Werbeseite der Flasche (ersetzt die Klammer von Desktop). Sektion 3: Slider (`FlavorSlider`) mit stehender Flasche vor einem Kreis in Sortenfarbe oben und Infos unten, Wischen oder Pfeile wechseln beides, Punkte springen. Sektion 3 mit der animierten Form hinter der Flasche. Sektion 4: wie der Hero gespiegelt, Headline rechts, Rückseite groß schräg darunter mit den Siegeln im Bild, dann die Punkte im 2×2-Raster ohne Linien, kein Video. Vorher (10.11.2026): klebende Flasche oben, die zurücktritt; verworfen, weil die Flasche hinter dem Text störte. Siehe `docs/entscheidungen/2026-11-23-mobil.md`.

## Shop (`/shop`)

- Übersicht aller Geschmacksrichtungen. Jede Sorte führt zur Produktseite.
- **Pakete** unter den Sorten: horizontale Reihe mit Pfeilen. Probierpaket (fester Preis, eigener Posten im Warenkorb) und Sixpack, Kiste, Großer Kasten (6, 12, 24 Flaschen) mit Sortenwahl inkl. „Gemischt“. Die Packs legen Einzelflaschen in den Warenkorb; der Preis kommt über den **Mengenrabatt**: die Einzelflaschen (Sorten egal) werden zu vollen 24ern, 12ern und 6ern zusammengefasst, nur volle Packs sind günstiger, der Rest kostet 0,99 € (7 Flaschen = 6er + 1 einzeln). Preise seit 23.11.2026: 6 für 5 (4,95 €), 12 für 10 (9,90 €), 24 für 20 (19,80 €). **A/B-Test:** Die Ersparnis auf den Packs steht als kleine Pille „17 % Rabatt“ (A, Standard) oder als großer gedrehter Stempel „6 für 5 · +1 gratis“ (B, `/shop?v=b`), siehe `docs/entscheidungen/2026-11-23-ab-test-pakete.md`. Im Warenkorb steht der Rabatt als Abzug unter der Zwischensumme. Versand kostenlos ab 6 Flaschen (inkl. Sonderpakete), darunter 3,90 €; Abholen im Laden immer kostenlos. Über der Summe zeigt ein Fortschrittsbalken, wie viele Flaschen bis zum kostenlosen Versand bzw. bis zum nächsten vollen Pack fehlen (`src/sections/cart/CartProgress.tsx`). Vor der Kasse schlägt ein Dialog vor, bis zum nächsten vollen Pack aufzufüllen (höchstens 2 Flaschen fehlen) oder Einzelflaschen zum Probierpaket zu machen (`src/content/bundles.ts`, `src/lib/upsell.ts`).
- Pro Sorte: Standbild der Flasche, Name, Preis, Schnell-„In den Warenkorb“.
- **Partner-Store-Finder:** Bereich „Auch im Laden“ mit Liste der Verkaufsstellen (Name, Stadt, Adresse) und Suche nach Stadt oder PLZ. Daten in `src/content/stores.ts`. Karte optional.

## Produktseite (`/shop/[sorte]`)

- Links die große Flasche als Standbild (`front-<sorte>`). Keine Drehung.
- Rechts der Kaufbereich als Card: Sorte, Preis, Literpreis, Menge, „In den Warenkorb“ (danach „Warenkorb ansehen“). Darunter Nährwerte pro Flasche groß.
- Alltagsfotos als Slider (zwei Fotos, wechselt endlos), daneben ein Satz, dessen zwei Hälften zu den Fotos passen.
- Am Ende ein Satz mit den anderen Sorten als Pillen: „Noch nicht deins? Probier [A] oder [B]“.
- Keine Läden-Liste mehr (die stehen im Shop, siehe Ladensuche).

## Warenkorb und Checkout

- **Pfand** (0,15 € pro Flasche) steht nur hier, nirgends sonst auf der Website (Shop, Produktseite und Pakete erwähnen kein Pfand). Ausnahme: Die FAQ der Startseite erklärt, dass an der Kasse mit Pfand mehr als 0,99 € anfallen und man das Pfand zurückbekommt. Der Literpreis steht nur dort, wo man in den Warenkorb legt (Produktseite, Pakete).

- Warenkorb im Zustand-Store, persistiert im localStorage. Badge in der Navigation zeigt die Anzahl.
- **Rabattcode** unter der Summe: `NULLVERSAND` (über Instagram verteilt) macht den Versand kostenlos, auch im Checkout. Nur dieser Code gilt. Mit Code entfällt im Fortschrittsbalken und im Upsell-Dialog jedes Versand-Argument (siehe `docs/entscheidungen/2026-12-04-rabattcode-versand.md`).
- Der Bestellablauf läuft bis zur Zahlungsauswahl. Danach bricht er mit einem Hinweis ab, dass es sich um ein Hochschulprojekt handelt.
- Keine Bestellbestätigung, keine Zahlung, keine Daten werden gesendet oder gespeichert.

## Warum Werbung (`/warum-werbung`)

Erklärt ausführlich, wie die Werbung auf der Flasche den Preis senkt. Ziel des Links aus Sektion 2 der Startseite.

## Werbekunden

### Infos (`/werbekunden`)

Reihenfolge: Kopf mit Foto (Marketingleiter eines Mode-Labels mit seiner Anzeige, leicht schräg) → Reichweite (Fakten, u. a. „Bundesweit, nicht um die Ecke“: digitale und überregionale Marken passen am besten; Collage der Rückseite im Alltag) → Modell (Preisbalken, hier zum ersten Mal Gelb) → Werbeformate mit Preis pro Flasche → Preisvergleich („Was ihr für 1.050 € bekommt“: Flyer, Plakat, Flasche, mit Quellen) → Ablauf als Zeitleiste wie das Buchungstool: zusammenstellen, Prüfung und Angebot, Druck und Abfüllung, im Regal und online (Desktop waagerecht, mobil senkrecht; Linie zeichnet sich beim Scrollen, Kreise füllen sich schwarz) → FAQ (Headline links, Akkordeon rechts) → Referenzkunden (erfunden, Hinweis im Impressum): Headline mittig („Diese Marken werben schon“), große Wortmarken als Ticker zwischen zwei feinen Linien, darunter die Beispielrechnung nochmal. (erfunden, so gekennzeichnet, ohne Zitat) → Abschluss: links groß die Aufforderung mit CTA zum Buchungstool, rechts Foto (Kühlregal mit Anzeigen und einer Lücke). Die Sektionen unterscheiden sich bewusst im Aufbau. Flasche hier sparsam einsetzen. Gesamtpreis nur für die kleinste Kampagne (Vergleich, FAQ, Beispielrechnung), das Buchungstool zeigt den Preis pro Flasche. Ansprache „ihr“, verglichen wird mit analoger Werbung, nicht mit Social Ads (siehe `docs/entscheidungen/2026-12-15-kampagnen-sprache.md`, früher `docs/entscheidungen/2026-11-16-werben-ohne-trenner.md`, `2026-11-16-werben-collage.md`).

**Optional – Kampagnen-Check:** nur, wenn am Ende noch Zeit ist. Kurzes Formular (max. 5 Felder, z. B. Branche, Region, Zeitraum, Budgetrahmen, Kampagnenziel), das sofort eine Schätzung anzeigt (Flaschen, Kontakte). Demo, nichts wird gesendet.

### Kampagne buchen (`/werbekunden/buchen`) – Buchungstool

Anfrage als Demo. Wie der Checkout endet sie ohne Abschluss, mit Hinweis auf das Hochschulprojekt. Ablauf:

1. Format wählen (halbe oder ganze Fläche, Preis pro Flasche)
2. Motiv hochladen (nur PNG): Vorgabe der Maße vorher, Prüfung des Seitenverhältnisses (sperrt bis zum Zuschneiden), Vorschau auf der Rückseite der Flasche (siehe `docs/entscheidungen/2026-11-17-motiv-auf-der-flasche.md`)
3. Sorte(n) und Auflage wählen
4. Zeitraum wählen
5. Zusammenfassung ohne Gesamtpreis (Preis kommt als Angebot), Hinweis, dass alles besprochen und angepasst werden kann
6. „Anfrage senden“ → Hinweis Hochschulprojekt

Ein hochgeladenes Motiv bleibt im Browser (Object-URL). Es wird nie hochgeladen oder gespeichert.

## Über uns / Mission (`/ueber-uns`)

Mission und Werte aus Lab #1 (siehe `docs/marke.md`). Keine Team-Sektion (siehe `docs/entscheidungen/2026-11-16-wirkt-wie-echte-firma.md`).

## Impressum und Datenschutz

Impressum enthält den Disclaimer aus Folie 139 **im Wortlaut** (eingesetzt 23.11.2026), Muster-Name mit Anschrift c/o HHN, Kontakt kontakt@advertea.de und den Abschnitt „Mit KI erstellt“ (`#ki`). AGB unter `/agb`, Texte in `src/content/legal.ts`.

**KI-Kennzeichnung:** Jedes KI-Foto trägt unten rechts den Chip „KI-Bild“ (Hover: „Unsere Idee, mit KI umgesetzt“), Alt-Text beginnt mit „KI-generiert:“ (`src/components/ui/AiBadge.tsx`, Feld `ai` in `src/content/images.ts`). Flaschen-Renders: allgemeiner Hinweis im Footer, Details im Impressum (`docs/entscheidungen/2026-11-23-ki-kennzeichnung.md`). Datenschutzerklärung muss zu dem passen, was die Seite tatsächlich tut (Vercel-Hosting, Schriften lokal über `next/font`, localStorage, keine Analytics, keine Datenbank).

## Offene Punkte

Claude Code: Bei Aufgaben, die einen dieser Punkte berühren, nachfragen statt annehmen.

- [ ] Liste der Sorten (bisher bekannt: Grüntee Zitrone). Die Unterseiten nutzen die drei Sorten aus `src/content/flavors.ts` (wie die Startseite)
- [x] Desktop-Navigation → siehe „Navigation“ oben
- [x] Hero mobil: entschieden am 23.11.2026, Variante A (diagonal, groß, angeschnitten, dreht sich beim Scrollen ein Stück), siehe „Mobil (neu entschieden)“ oben
- [x] Mobiles Layout der Startseite bestätigen → siehe „Mobil (entschieden)“ oben
- [x] Pro Sorte die drei wichtigsten Nährwerte zeigen: kcal, Zucker, Koffein pro Flasche in Sektion 3 über „Zur Sorte“. Grüntee Zitrone laut Etikett: 46 kcal, 12 g Zucker, 50 mg Koffein. Sorte 2 und 3 fehlen.
- [x] Wortlaut des Disclaimers aus Folie 139 (`src/content/legal.ts`)
- [ ] Werbeformate, Reichweite, Preise. Annahme: zwei Formate (halbe Fläche 60 × 55 mm, ganze Fläche 60 × 115 mm, mind. 710 × 650 bzw. 710 × 1360 px), Preise pro Flasche aus der Preisrechnung (`src/content/advertisers.ts`). Echte Etikettmaße fehlen noch
- [x] Zahlen für „Warum Werbung“: Werbung übernimmt 43,1 % des Preises ohne Werbung, 0,99 € an der Kasse (`src/content/priceChart.ts`). Das Etikett im Render („1,20 € weniger“) ist ein Platzhalter und muss beim neuen Render angepasst werden
- [x] Ablauf des Buchungstools und Motiv-Vorschau → siehe „Kampagne buchen“ oben: Motiv als zweiter Schritt, Vorschau auf dem Render der Rückseite (Zitrone), gebogen um die Flasche
- [x] Partner-Stores: fiktiv, aber glaubwürdig benannt und ohne Kennzeichnung auf der Seite. Der Hinweis steht nur im Impressum (`src/content/stores.ts`, `docs/entscheidungen/2026-11-16-wirkt-wie-echte-firma.md`)
- [ ] Position und Maße der Werbefläche auf der Flasche
- [x] Ansprache im Werbekunden-Bereich: „ihr“, wie auf LinkedIn (15.12.2026)
- [ ] Texte für alle Sektionen: Claude Code schreibt Entwürfe im Ton aus `docs/marke.md` (keine leeren Platzhalter, keine erfundenen Zahlen). Das Team überarbeitet sie später in `src/content/`.
- [ ] Render-Modell: Dateiformat und Programm (siehe `docs/flasche.md`)
