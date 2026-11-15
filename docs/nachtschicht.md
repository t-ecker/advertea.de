# Nachtschicht 2026-11-15

(Ergebnis, Entscheidungen, Annahmen und Fotos folgen am Ende der Schicht.)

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
