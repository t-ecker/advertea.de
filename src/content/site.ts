// TODO: Texte final abstimmen (siehe docs/aufbau.md → Offene Punkte)
export const site = {
  name: "Advertea",
  logo: "ADVERTEA",
  url: "https://advertea.de",
  locale: "de_DE",
  // Kontakt für alle (Footer, Über uns, Werbekunden, Impressum)
  email: "kontakt@advertea.de",
  // TODO: echte Accounts anlegen und Adressen prüfen (docs/abgabe-selbst-machen.md)
  social: [
    { label: "Instagram", href: "https://www.instagram.com/advertea" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/advertea" },
  ],
  defaultDescription: "Bio-Cold-Brew-Tee unter 1 €, weil die Werbung auf der Flasche mitzahlt.",
} as const;
