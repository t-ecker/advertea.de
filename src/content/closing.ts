// Gemeinsamer Abschluss für Käufer-Seiten (Über uns, Warum Werbung): eine Aktion in den Shop,
// daneben der Weg für Marken und die drei Sorten als Gruppe.
export const tryClosing = {
  heading: ["Genug gelesen", "jetzt probieren"],
  cta: { label: "Zu den Sorten", href: "/shop" },
  bottlesAlt: (names: readonly string[]) => `Die drei Sorten von Advertea: ${names.join(", ")}`,
  brands: {
    text: "Du vertrittst eine Marke?",
    link: { label: "Infos für Werbekunden", href: "/werbekunden" },
  },
} as const;
