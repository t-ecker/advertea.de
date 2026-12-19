# Keyword-Optimierung von advertea.de

Stand 18.12.2026. Beschreibt, auf welche Suchbegriffe die Website ausgerichtet ist, warum wir sie gewählt haben und wo sie stehen. Gehört zur Content-Analyse in Lab #4. Der Gesamtplan steht in `docs/seo-geo-plan.md`.

## Kurzfassung

Wir optimieren auf unsere Marke und auf Longtail-Keywords, also längere, genaue Suchanfragen. Allgemeine Begriffe wie „Eistee“ oder „Cold Brew“ sind kein Ziel: Die Domain ist neu, läuft nur etwa zwei Monate und kommt dort nicht gegen große Marken und Händler an.

Die Keywords teilen sich nach unseren zwei Zielgruppen:

- **Käufer (Lena):** Bio-Cold-Brew-Tee, Bio-Eistee in der Glasflasche, Bio-Tee für 0,99 €
- **Werbekunden (Jonas):** Werbung auf Getränkeflaschen, Flaschenwerbung buchen

## Worauf wir den Fokus gelegt haben

1. **Produkt und Preis zusammen.** Bio-Tee bieten viele an, Bio-Tee für 0,99 € kaum jemand. Deshalb steht der Preis in den Titeln von Startseite, Shop, Produktseiten und „Warum Werbung“.
2. **Die Frage hinter dem Preis.** „Warum ist das so günstig?“ ist die naheliegende Frage zu Advertea. Sie hat eine eigene Seite und eine Antwort in der FAQ. So fragen Menschen auch in ChatGPT.
3. **Flaschenwerbung als Nische.** In einer Stichprobe am 18.12.2026 fanden wir keinen Anbieter, der Werbeflächen auf fremden Getränkeflaschen verkauft. Beim Bio-Eistee standen dagegen REWE, dm, Aldi, Bionade und ChariTea in den Ergebnissen.
4. **Lesbarkeit vor Häufigkeit.** Ein Keyword steht dort, wo es den Text klarer macht. Wir wiederholen es nicht künstlich und verstecken keinen Text.

## Ein Hauptkeyword pro Seite

Jede Seite hat ein eigenes Hauptkeyword, damit sich die Seiten in der Suche nicht gegenseitig Konkurrenz machen. Die Suchabsicht zeigt, was jemand mit der Suche erreichen will.

| Seite                 | Hauptkeyword                      | Nebenbegriffe                                       | Suchabsicht            |
| --------------------- | --------------------------------- | --------------------------------------------------- | ---------------------- |
| `/`                   | Advertea, Bio-Cold-Brew-Tee       | Bio unter 1 €, Fairtrade, Mehrweg-Glas, Koffein     | Marke finden           |
| `/shop`               | Bio-Eistee in der Glasflasche     | drei Sorten, 0,99 €, Probierpaket, Mengenrabatt     | kaufen                 |
| `/shop/[sorte]`       | Sortenname + Bio-Cold-Brew-Tee    | 330 ml, Mehrweg-Glas, 0,99 €, Zucker, Koffein       | kaufen                 |
| `/warum-werbung`      | Warum kostet Bio-Tee nur 0,99 €?  | Werbung zahlt mit, 43 %, Preis ohne Werbung         | verstehen              |
| `/werbekunden`        | Werbung auf Getränkeflaschen      | Alternative zu Plakat und Flyer, nachhaltige Marken | verstehen, vergleichen |
| `/werbekunden/buchen` | Flaschenwerbung buchen            | Kampagne, Format, Auflage, Motiv                    | buchen                 |
| `/ueber-uns`          | Bio-Getränke für jeden Geldbeutel | Nachhaltigkeit, Heilbronn                           | Marke kennenlernen     |

**„Eistee“ und „Cold-Brew-Tee“:** Wir nutzen beide Begriffe, aber auf verschiedenen Seiten. „Cold-Brew-Tee“ beschreibt das Produkt genau und steht auf Startseite und Produktseiten. Für den Shop nutzen wir „Bio-Eistee“, weil wir annehmen, dass mehr Menschen danach suchen. „Cold Brew“ schreiben wir immer mit „Tee“, weil es allein nach Kaffee klingt.

## Wo die Keywords stehen

- **Seitentitel:** Auf den Unterseiten steht das Keyword vorn und „| Advertea“ hinten. Auf der Startseite steht die Marke vorn. Ziel sind 50 bis 60 Zeichen, einzelne Titel liegen knapp darüber.
- **Beschreibungen im Suchergebnis:** 120 bis 155 Zeichen mit Produkt, Preis und dem Grund für den Preis. Rechtsseiten sind ausgenommen.
- **Sichtbarer Text:** Das Hauptkeyword oder seine Bestandteile stehen in Überschrift, Einleitung, Kauf-Card oder FAQ.
- **FAQ:** Echte Fragen mit vollständigen Antworten, auf der Startseite für Käufer und auf `/werbekunden` für Marken.
- **Strukturierte Daten:** Produkt, Preis, Nährwerte, Werbeformate und FAQ sind für Suchmaschinen maschinenlesbar ausgezeichnet (schema.org).
- **Sprechende Adressen:** zum Beispiel `/shop/gruentee-zitrone` und `/warum-werbung`.

Nicht auf Keywords optimiert sind Impressum, Datenschutz und AGB. Warenkorb, Kasse und die Kampagnenseite `/probieren` sind bewusst vom Suchindex ausgeschlossen.

## Was das für ChatGPT und andere KI-Suchen bringt (GEO)

KI-Suchen beantworten ganze Fragen und greifen dafür auf klare, zitierbare Aussagen zurück. Deshalb:

- beantworten wir Fragen direkt, zum Beispiel „Warum ist Advertea so günstig?“
- nennen wir konkrete Zahlen: 0,99 €, 330 ml, 43 % Werbeanteil, Koffein pro Flasche
- kommen Preise und Produktfakten aus zentralen Dateien, damit sie auf allen Seiten gleich sind
- steht der Text im HTML und ist ohne JavaScript lesbar
- dürfen die Crawler von ChatGPT, Perplexity, Claude und anderen die Seite lesen

## Was wir wann geändert haben

| Datum      | Änderung                                                                                                                                                                                                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 24.11.2026 | Titel und Beschreibungen neu geschrieben. Vorher hießen Seiten nur „Shop“ oder „Für Werbekunden“                                                                                                                                                |
| 09.12.2026 | „Cold-Brew-Tee“ in zwei FAQ-Antworten der Startseite ergänzt                                                                                                                                                                                    |
| 15.12.2026 | Werbekunden-Bereich auf den Vergleich mit Plakat und Flyer ausgerichtet                                                                                                                                                                         |
| 18.12.2026 | Keywords, die nur im Titel standen, in den sichtbaren Text geholt: „Bio-Eistee“ (Shop), „Bio-Cold-Brew-Tee“ (Produktseiten), „Werbung auf Getränkeflaschen“ und „Flaschenwerbung“ (Werbekunden). Stand: Branch `feat/keywords`, noch nicht live |

## Grenzen und offene Punkte

- **Suchvolumen fehlt.** Die Auswahl beruht auf Zielgruppen, Suchabsicht und einer Stichprobe der Konkurrenz. Die Stichprobe lief über ein US-Suchtool und ersetzt keine Messung bei Google in Deutschland.
- **Startseite:** „Cold-Brew-Tee“ steht nur in der FAQ, nicht in einer Überschrift. Die Hauptüberschrift „Bio unter 1 € / Möglich dank Werbung.“ haben wir zugunsten der Markenbotschaft behalten.

- [ ] Suchvolumen im Google Keyword Planner messen, vor allem „Bio-Eistee“ gegen „Cold-Brew-Tee“, und den Shop-Titel danach prüfen
- [ ] Platzierungen in Google und Antworten in ChatGPT mit Datum und Screenshot festhalten (`docs/seo-ergebnisse.md`)
- [ ] Entscheiden, ob eine Ratgeberseite „Was ist Cold-Brew-Tee?“ dazukommt
