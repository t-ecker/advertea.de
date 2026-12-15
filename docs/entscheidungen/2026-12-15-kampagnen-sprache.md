# Website spricht wie die Kampagnen

- Datum: 2026-12-15
- Branch: feat/kampagnen-sprache
- Betrifft: `src/content/` (advertisers, home, whyAds, about, shop, pages, legal), `/werbekunden`, `/werbekunden/buchen`, neue Seite `/probieren`

## Entscheidung

- **Werbekunden:** Ansprache „ihr“. Verglichen wird mit analoger Werbung (Plakat, Flyer, Werbebrief), nicht mit Social Ads. Die Argumente „Kein Feed, kein Überspringen, kein Adblocker“ sind raus.
- „Dein Budget landet im Preis“ heißt jetzt „Werbung, für die man dankbar ist“, mit 0,99 € statt 1,74 €. Die 0,75 € bleiben dort tabu.
- Neu: Preisvergleich „Was ihr für 1.050 € bekommt“ unter den Formaten. Marktpreise mit Quelle, Annahmen stehen in `advertisers.ts`.
- Neu: Case nochmal. unter „Diese Marken werben schon“, erzählt wie auf LinkedIn. Er ist erfunden, deshalb steht neben „Case: nochmal.“ ein Info-Icon (`InfoTip`), das beim Hover oder Antippen „Fiktiver Case im Rahmen eines Hochschulprojekts“ zeigt. Zusätzlich nennt ihn das Impressum. Das Kundenzitat von LinkedIn steht nicht auf der Website. Ausnahme zu `2026-11-16-wirkt-wie-echte-firma.md`, weil sich jemand auf Umsatzzahlen verlassen könnte.
- „Diese Marken werben schon“ steht direkt nach dem Preisvergleich statt vor dem Abschluss: Auf den Preis folgt der Beleg.
- Das Buchungstool zeigt weiter nur den Preis pro Flasche.
- **Käufer:** „Nur Marken, hinter denen wir stehen“, „Gespart wird nicht am Tee“, „Eine Flasche, viele Runden“. „Bis zu 50 Mal“ befüllt steht nicht auf der Website, weil die Quelle fehlt.
- Instagram-Aktion: gratis Versand statt 25 % Rabatt, wie in der Kampagne.
- `/probieren`: Ein Klick legt das Probierpaket in den Warenkorb und löst `NULLVERSAND` ein. Nicht im Suchindex, in der Sitemap und in der Navigation.

## Grund

Wer von Instagram oder LinkedIn kommt, soll dieselben Aussagen wiederfinden. Nicht übernommen: „billig“ (Website: „günstig“), Weihnachten und Gewinnspiel (nur kurz gültig), „Bio Cold Brew“ ohne „Tee“ (klingt nach Kaffee, „Tee“ zählt für die Suche).
