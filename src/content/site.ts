// TODO: Texte final abstimmen (siehe docs/aufbau.md → Offene Punkte)
export const site = {
  name: "Advertea",
  logo: "ADVERTEA",
  url: "https://advertea.de",
  locale: "de_DE",
  // Kontakt für alle (Footer, Über uns, Werbekunden, Impressum)
  email: "kontakt@advertea.de",
  // live = Account existiert. Nur diese stehen im JSON-LD (sameAs), damit Suchmaschinen und
  // KI-Systeme die Marke mit dem Profil verknüpfen.
  social: [
    { label: "Instagram", href: "https://www.instagram.com/advertea.de", live: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/advertea", live: true },
  ],
  // Farbe des Seitenhintergrunds (= --color-bg in Hex) für Statusleiste und Web-App-Manifest.
  // Meta-Tags und Manifest lesen kein CSS. Die Seite hat nur ein helles Schema.
  themeColor: "#f2f0ec",
  // Vorschaubild beim Teilen (Open Graph, 1200 × 630, public/og.jpg)
  ogImage: {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    alt: "Drei Flaschen Advertea Bio-Cold-Brew-Tee neben dem Schriftzug „Bio unter 1 €. Möglich dank Werbung.“",
  },
  defaultDescription: "Bio-Cold-Brew-Tee unter 1 €, weil die Werbung auf der Flasche mitzahlt.",
} as const;
