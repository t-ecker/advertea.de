// TODO: Echte oder fiktive Partner-Stores? (docs/aufbau.md → Offene Punkte)
// Fiktive Stores müssen auf der Seite als Beispiel gekennzeichnet werden (isExample).

export type Store = {
  name: string;
  city: string;
  zip: string;
  address: string;
  /** Slugs aus flavors.ts */
  flavors: readonly string[];
  isExample: boolean;
};

export const stores: readonly Store[] = [
  {
    name: "TODO: Beispiel-Bio-Markt",
    city: "Heilbronn",
    zip: "74072",
    address: "TODO: Musterstraße 1",
    flavors: ["gruentee-zitrone"],
    isExample: true,
  },
];
