// TODO: Echte oder fiktive Partner-Stores? (docs/aufbau.md → Offene Punkte)
// Annahme der Nachtschicht (15.11.2026): fiktiv. Alle Einträge sind Beispiele (isExample) und
// werden auf der Seite sichtbar als „Beispiel“ gekennzeichnet. Namen und Adressen sind
// erkennbar erfunden, nur Stadt und PLZ sind echt, damit die Suche etwas findet.

export type Store = {
  name: string;
  /** Art des Ladens (docs/marke.md: Supermarkt, Bio-Markt, Café) */
  kind: string;
  city: string;
  zip: string;
  address: string;
  /** Slugs aus flavors.ts */
  flavors: readonly string[];
  isExample: boolean;
};

const all = ["gruentee-zitrone", "kamille-pfirsich", "mate-blutorange"] as const;

export const stores: readonly Store[] = [
  {
    name: "Bio-Markt Musterhof",
    kind: "Bio-Markt",
    city: "Heilbronn",
    zip: "74072",
    address: "Musterstraße 1",
    flavors: all,
    isExample: true,
  },
  {
    name: "Café Beispiel am Campus",
    kind: "Café",
    city: "Heilbronn",
    zip: "74076",
    address: "Musterweg 12",
    flavors: ["gruentee-zitrone", "mate-blutorange"],
    isExample: true,
  },
  {
    name: "Supermarkt Mustermann",
    kind: "Supermarkt",
    city: "Stuttgart",
    zip: "70173",
    address: "Beispielplatz 3",
    flavors: all,
    isExample: true,
  },
  {
    name: "Unverpackt-Laden Beispiel",
    kind: "Bio-Markt",
    city: "Stuttgart",
    zip: "70176",
    address: "Musterstraße 48",
    flavors: ["gruentee-zitrone", "kamille-pfirsich"],
    isExample: true,
  },
  {
    name: "Späti Muster",
    kind: "Kiosk",
    city: "Berlin",
    zip: "10115",
    address: "Beispielallee 7",
    flavors: ["mate-blutorange", "gruentee-zitrone"],
    isExample: true,
  },
  {
    name: "Bio-Markt Beispielkiez",
    kind: "Bio-Markt",
    city: "Berlin",
    zip: "10999",
    address: "Musterufer 21",
    flavors: all,
    isExample: true,
  },
  {
    name: "Café Muster",
    kind: "Café",
    city: "Mannheim",
    zip: "68159",
    address: "Beispielquadrat M1, 4",
    flavors: ["kamille-pfirsich", "gruentee-zitrone"],
    isExample: true,
  },
  {
    name: "Supermarkt Beispiel",
    kind: "Supermarkt",
    city: "Karlsruhe",
    zip: "76133",
    address: "Musterplatz 9",
    flavors: all,
    isExample: true,
  },
  {
    name: "Bio-Markt Mustergarten",
    kind: "Bio-Markt",
    city: "München",
    zip: "80331",
    address: "Beispielgasse 5",
    flavors: ["gruentee-zitrone", "kamille-pfirsich"],
    isExample: true,
  },
  {
    name: "Café Beispiel am Hafen",
    kind: "Café",
    city: "Hamburg",
    zip: "20095",
    address: "Musterkai 2",
    flavors: ["mate-blutorange", "kamille-pfirsich"],
    isExample: true,
  },
];

export function storesForFlavor(slug: string): readonly Store[] {
  return stores.filter((store) => store.flavors.includes(slug));
}
