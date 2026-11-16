// Partner-Läden: erfunden. Der Hinweis darauf steht nur im Impressum (docs/aufbau.md → Offene
// Punkte). Namen und Adressen sind ausgedacht, Stadt und PLZ echt, damit die Suche etwas findet.
// Oben die von Hand gepflegten Läden (stehen zuerst in der Liste), dazu viele erzeugte in den
// größeren Städten Deutschlands: stores.json, neu erzeugen mit `node scripts/generate-stores.mjs`.

import generated from "./stores.json";

export type Store = {
  name: string;
  /** Art des Ladens: Supermarkt, Bio-Markt, Café, Kiosk */
  kind: string;
  city: string;
  zip: string;
  address: string;
  /** Slugs aus flavors.ts */
  flavors: readonly string[];
};

const all = ["gruentee-zitrone", "kamille-pfirsich", "mate-blutorange"] as const;

const featured: readonly Store[] = [
  {
    name: "Grünkern Bio-Markt",
    kind: "Bio-Markt",
    city: "Heilbronn",
    zip: "74072",
    address: "Lindenstraße 14",
    flavors: all,
  },
  {
    name: "Café Hörsaal",
    kind: "Café",
    city: "Heilbronn",
    zip: "74076",
    address: "Kastanienweg 12",
    flavors: ["gruentee-zitrone", "mate-blutorange"],
  },
  {
    name: "Kiosk am Neckarufer",
    kind: "Kiosk",
    city: "Heilbronn",
    zip: "74076",
    address: "Uferweg 9",
    flavors: ["gruentee-zitrone", "mate-blutorange"],
  },
  {
    name: "Frischemarkt Kessler",
    kind: "Supermarkt",
    city: "Stuttgart",
    zip: "70173",
    address: "Marktgasse 3",
    flavors: all,
  },
  {
    name: "Füllgut Unverpackt",
    kind: "Bio-Markt",
    city: "Stuttgart",
    zip: "70176",
    address: "Ahornstraße 48",
    flavors: ["gruentee-zitrone", "kamille-pfirsich"],
  },
  {
    name: "Späti am Eck",
    kind: "Kiosk",
    city: "Berlin",
    zip: "10115",
    address: "Birkenallee 7",
    flavors: ["mate-blutorange", "gruentee-zitrone"],
  },
  {
    name: "Kiezkorb Bio",
    kind: "Bio-Markt",
    city: "Berlin",
    zip: "10999",
    address: "Uferweg 21",
    flavors: all,
  },
  {
    name: "Café Quadrat",
    kind: "Café",
    city: "Mannheim",
    zip: "68159",
    address: "Lindenhofplatz 4",
    flavors: ["kamille-pfirsich", "gruentee-zitrone"],
  },
  {
    name: "Frischemarkt Lorenz",
    kind: "Supermarkt",
    city: "Karlsruhe",
    zip: "76133",
    address: "Ulmenplatz 9",
    flavors: all,
  },
  {
    name: "Gartenglück Bio-Markt",
    kind: "Bio-Markt",
    city: "München",
    zip: "80331",
    address: "Holundergasse 5",
    flavors: ["gruentee-zitrone", "kamille-pfirsich"],
  },
  {
    name: "Café Kaimauer",
    kind: "Café",
    city: "Hamburg",
    zip: "20095",
    address: "Fleetweg 2",
    flavors: ["mate-blutorange", "kamille-pfirsich"],
  },
];

export const stores: readonly Store[] = [...featured, ...(generated as Store[])];

/** Abrunden für Aussagen wie „über 60 Städte“ und „mehr als 600 Läden“ */
const floorTo = (value: number, step: number) => Math.floor(value / step) * step;
const cityCount = new Set(stores.map((store) => store.city)).size;

/** Verbreitung für Texte (Über uns, Shop): abgerundet, damit „über“ und „mehr als“ stimmen */
export const storeStats = {
  stores: floorTo(stores.length - 1, 100),
  cities: floorTo(cityCount - 1, 10),
};

export function storesForFlavor(slug: string): readonly Store[] {
  return stores.filter((store) => store.flavors.includes(slug));
}
