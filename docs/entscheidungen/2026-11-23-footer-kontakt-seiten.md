# Footer, Kontakt, AGB, kein Blog und keine Referenzen-Seite

- Datum: 2026-11-23
- Branch: feat/abgabe-polish
- Betrifft: `src/components/layout/SiteFooter.tsx`, `src/content/ui.ts`, `src/content/site.ts`, `src/content/legal.ts`, `src/app/agb/`, `src/components/ui/Icons.tsx`, `src/components/ui/FactList.tsx`, `src/components/ui/Prose.tsx`, `/ueber-uns`, `/werbekunden`

## Entscheidung

- **Footer:** Shop und Werben sind zwei gleich große Wege (Shop primär). Darunter vier Spalten: Entdecken, Für Marken, Rechtliches (mit AGB), Kontakt (E-Mail, Instagram, LinkedIn). Ganz unten Projekt- und KI-Hinweis. Neue Icons: `InstagramIcon`, `LinkedInIcon`, `MailIcon`.
- **Kontakt:** kontakt@advertea.de steht in `site.email`. Sichtbar im Footer, in den Firmeninfos auf `/ueber-uns` (`FactList` kann jetzt `href`), unter dem Abschluss-Button auf `/werbekunden` und im Impressum. Nur `mailto:`, kein Formular.
- **Social:** nur Instagram und LinkedIn (`site.social`). Die Adressen sind Platzhalter, bis die Accounts existieren.
- **AGB:** `/agb`, als fiktiv gekennzeichnet. Bestellung, Pfand, Versand und Widerruf mit den Werten aus `pricing`/`shippingRule`.
- **Kein Blog**, **keine Referenzen-Seite** (Route entfernt). Referenzkunden bleiben als Ticker auf `/werbekunden`. Sie dürfen für das Projekt erfunden sein. Der Leitfaden (`/werbekunden/leitfaden`) ist seit 09.12.2026 ebenfalls entfernt.
- `Prose`-Blöcke können eine `id` als Anker haben (`/impressum#ki`).

## Grund

Der Auftrag (Folie 138) verlangt Kontakt, Impressum/AGB und Social Media. Ein Blog ist dort nur ein Beispiel-Element. Ohne echte Artikel wäre er eine leere Seite, und leere Platzhalter sollen bei der Abgabe nicht online sein. Der alte Footer führte nur zu den Werbekunden, obwohl der Shop das Hauptziel der Käufer ist.
