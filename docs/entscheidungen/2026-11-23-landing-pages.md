# Landing Pages in der Customer Journey

- Datum: 2026-11-23
- Branch: feat/abgabe-polish
- Betrifft: `docs/aufbau.md`, Abgabe Lab #3

## Entscheidung

Keine neuen Seiten. Jeder Touchpoint führt auf die vorhandene Seite, die seine Frage beantwortet (Message Match):

| Touchpoint               | Wer                            | Landing Page             | Warum                                                                    |
| ------------------------ | ------------------------------ | ------------------------ | ------------------------------------------------------------------------ |
| Social Ads, Instagram    | Lena (Käuferin)                | `/`                      | Preis, Flasche als CTA, Marke im Ganzen. Auch Seite fürs Eye-Tracking    |
| LinkedIn, E-Mail-Akquise | Jonas (Werbekunde)             | `/werbekunden`           | Auf der Startseite müsste er erst durch Inhalte für Studierende scrollen |
| QR-Code auf der Flasche  | Käufer mit Flasche in der Hand | `/warum-werbung`         | Beantwortet direkt „Warum so günstig?“                                   |
| Produkt-Ads einer Sorte  | Lena                           | `/shop/[sorte]`          | Kauf-Card sofort sichtbar                                                |
| A/B-Test Pakete          | Lena                           | `/shop` bzw. `/shop?v=b` | siehe `2026-11-23-ab-test-pakete.md`                                     |

## Grund

Die Startseite allein reicht für Endkunden, aber nicht für zwei Zielgruppen mit verschiedenen Fragen. Die vorhandenen Unterseiten erfüllen schon die Erfolgsfaktoren aus Folie 107: klare Headline, eine Hauptaktion pro Sektion, Vertrauenselemente (Siegel, Referenzen, FAQ), statische Seiten mit kurzer Ladezeit.
