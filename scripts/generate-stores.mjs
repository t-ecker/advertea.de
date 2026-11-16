// Erzeugt src/content/stores.json: ausgedachte Partner-Läden in den größeren Städten Deutschlands.
// Städte und PLZ sind echt, Namen und Adressen erfunden (Hinweis im Impressum).
// Feste Zufallsquelle: Gleiche Eingabe ergibt immer dieselbe Liste.
// Aufruf: node scripts/generate-stores.mjs
import { writeFileSync } from "node:fs";

// [Stadt, Anzahl Läden, PLZ]
const cities = [
  [
    "Berlin",
    42,
    [
      "10115",
      "10117",
      "10119",
      "10178",
      "10243",
      "10245",
      "10247",
      "10405",
      "10435",
      "10437",
      "10551",
      "10777",
      "10961",
      "10997",
      "10999",
      "12043",
      "12047",
      "12049",
      "13347",
      "13353",
    ],
  ],
  [
    "Hamburg",
    32,
    [
      "20095",
      "20097",
      "20144",
      "20146",
      "20249",
      "20253",
      "20357",
      "20359",
      "22765",
      "22767",
      "22769",
    ],
  ],
  [
    "München",
    32,
    [
      "80331",
      "80333",
      "80335",
      "80469",
      "80797",
      "80799",
      "80801",
      "81541",
      "81543",
      "81667",
      "81669",
    ],
  ],
  [
    "Köln",
    24,
    ["50667", "50668", "50672", "50674", "50676", "50677", "50733", "50823", "50825", "51063"],
  ],
  [
    "Frankfurt am Main",
    22,
    ["60311", "60313", "60316", "60318", "60322", "60385", "60389", "60487", "60594"],
  ],
  [
    "Stuttgart",
    24,
    [
      "70173",
      "70174",
      "70176",
      "70178",
      "70180",
      "70182",
      "70190",
      "70192",
      "70193",
      "70197",
      "70199",
    ],
  ],
  [
    "Düsseldorf",
    18,
    ["40210", "40211", "40212", "40213", "40215", "40217", "40219", "40233", "40477"],
  ],
  ["Leipzig", 16, ["04103", "04105", "04107", "04109", "04275", "04277", "04315"]],
  ["Dortmund", 14, ["44135", "44137", "44139", "44141", "44145", "44147"]],
  ["Essen", 14, ["45127", "45128", "45130", "45131", "45138", "45143"]],
  ["Bremen", 13, ["28195", "28199", "28203", "28205", "28209", "28211"]],
  ["Dresden", 13, ["01067", "01069", "01097", "01099", "01127"]],
  ["Hannover", 13, ["30159", "30161", "30163", "30167", "30169", "30171", "30173"]],
  ["Nürnberg", 13, ["90402", "90403", "90408", "90409", "90419", "90429", "90443", "90459"]],
  ["Duisburg", 10, ["47051", "47053", "47057", "47058", "47059"]],
  ["Bochum", 10, ["44787", "44789", "44791", "44793", "44795", "44801"]],
  ["Wuppertal", 9, ["42103", "42105", "42107", "42275", "42277", "42283"]],
  ["Bielefeld", 9, ["33602", "33604", "33607", "33609", "33611", "33613"]],
  ["Bonn", 10, ["53111", "53113", "53115", "53117", "53119", "53225"]],
  ["Münster", 11, ["48143", "48145", "48147", "48149", "48151", "48153", "48155"]],
  ["Mannheim", 11, ["68159", "68161", "68163", "68165", "68167", "68169"]],
  ["Karlsruhe", 11, ["76131", "76133", "76135", "76137", "76185", "76227"]],
  ["Augsburg", 9, ["86150", "86152", "86153", "86154", "86159", "86161"]],
  ["Wiesbaden", 8, ["65183", "65185", "65187", "65189", "65193", "65195"]],
  ["Mönchengladbach", 7, ["41061", "41063", "41065", "41236", "41238"]],
  ["Gelsenkirchen", 7, ["45879", "45881", "45883", "45886", "45888"]],
  ["Aachen", 9, ["52062", "52064", "52066", "52068", "52070", "52072"]],
  ["Braunschweig", 8, ["38100", "38102", "38104", "38106", "38114", "38118"]],
  ["Kiel", 8, ["24103", "24105", "24106", "24114", "24116", "24118"]],
  ["Chemnitz", 7, ["09111", "09112", "09113", "09116", "09119", "09126"]],
  ["Halle (Saale)", 7, ["06108", "06110", "06112", "06114", "06118", "06120"]],
  ["Magdeburg", 7, ["39104", "39106", "39108", "39110", "39112", "39114"]],
  ["Freiburg im Breisgau", 10, ["79098", "79100", "79102", "79104", "79106", "79108"]],
  ["Krefeld", 6, ["47798", "47799", "47800", "47803", "47805"]],
  ["Mainz", 8, ["55116", "55118", "55120", "55122", "55124", "55131"]],
  ["Lübeck", 7, ["23552", "23554", "23556", "23558", "23560", "23562"]],
  ["Erfurt", 7, ["99084", "99085", "99086", "99089", "99091", "99094"]],
  ["Oberhausen", 6, ["46045", "46047", "46049", "46117"]],
  ["Rostock", 7, ["18055", "18057", "18059", "18069", "18106", "18119"]],
  ["Kassel", 7, ["34117", "34119", "34121", "34125", "34127", "34131"]],
  ["Hagen", 5, ["58089", "58095", "58097", "58099"]],
  ["Potsdam", 7, ["14467", "14469", "14471", "14473", "14480", "14482"]],
  ["Saarbrücken", 7, ["66111", "66113", "66115", "66117", "66119", "66121"]],
  ["Hamm", 5, ["59063", "59065", "59067", "59069"]],
  ["Ludwigshafen am Rhein", 6, ["67059", "67061", "67063", "67065"]],
  ["Oldenburg", 6, ["26121", "26122", "26123", "26125", "26129", "26131"]],
  ["Mülheim an der Ruhr", 5, ["45468", "45470", "45472", "45473", "45475", "45479"]],
  ["Osnabrück", 7, ["49074", "49076", "49078", "49080", "49082", "49084"]],
  ["Leverkusen", 5, ["51373", "51375", "51377", "51379", "51381"]],
  ["Heidelberg", 9, ["69115", "69117", "69120", "69121", "69123", "69126"]],
  ["Darmstadt", 8, ["64283", "64285", "64287", "64289", "64293", "64295"]],
  ["Solingen", 5, ["42651", "42653", "42655", "42657", "42659"]],
  ["Regensburg", 8, ["93047", "93049", "93051", "93053", "93055"]],
  ["Paderborn", 6, ["33098", "33100", "33102", "33104", "33106"]],
  ["Ingolstadt", 6, ["85049", "85051", "85053", "85055", "85057"]],
  ["Würzburg", 8, ["97070", "97072", "97074", "97076", "97080", "97082"]],
  ["Ulm", 7, ["89073", "89075", "89077", "89079", "89081"]],
  ["Heilbronn", 16, ["74072", "74074", "74076", "74078", "74080", "74081"]],
  ["Göttingen", 7, ["37073", "37075", "37077", "37079", "37081", "37083"]],
  ["Wolfsburg", 5, ["38440", "38442", "38444", "38446", "38448"]],
  ["Pforzheim", 5, ["75172", "75173", "75175", "75177", "75179"]],
  ["Offenbach am Main", 5, ["63065", "63067", "63069", "63071", "63073", "63075"]],
  ["Tübingen", 6, ["72070", "72072", "72074", "72076"]],
  ["Konstanz", 5, ["78462", "78464", "78465", "78467"]],
  ["Jena", 6, ["07743", "07745", "07747", "07749"]],
  ["Ludwigsburg", 5, ["71634", "71636", "71638", "71640"]],
  ["Esslingen am Neckar", 5, ["73728", "73730", "73732", "73733"]],
];

// Anteil der Ladenarten: Kiosk und Café zuerst, das Produkt steht überall um die Ecke
const kinds = [
  ["Kiosk", 30],
  ["Café", 22],
  ["Supermarkt", 30],
  ["Bio-Markt", 18],
];

const words = [
  "Kastanie",
  "Lindenblatt",
  "Morgenrot",
  "Hafenblick",
  "Eckstein",
  "Kaffeebohne",
  "Uferlicht",
  "Altstadt",
  "Holunder",
  "Sonnenseite",
  "Wiesengrün",
  "Kieselstein",
  "Zeitlos",
  "Feldweg",
  "Laterne",
  "Glücksgriff",
  "Nordlicht",
  "Mittagspause",
  "Kleeblatt",
  "Rosengarten",
  "Löwenzahn",
  "Hopfen",
  "Brückenkopf",
  "Stadtgarten",
  "Fensterplatz",
  "Zuckerhut",
  "Wolkenlos",
  "Apfelbaum",
  "Sandkorn",
  "Feierabend",
];
const surnames = [
  "Kessler",
  "Brandt",
  "Yılmaz",
  "Nowak",
  "Weber",
  "Schulz",
  "Demir",
  "Hoffmann",
  "Krüger",
  "Lange",
  "Petrović",
  "Becker",
  "Wolf",
  "Schuster",
  "Haas",
  "Öztürk",
  "Richter",
  "Kaya",
  "Vogel",
  "Berger",
  "Engel",
  "Arslan",
  "Lorenz",
  "Möller",
  "Şahin",
  "Kowalski",
  "Fischer",
  "Nguyen",
  "Albrecht",
  "Huber",
];
const firstnames = [
  "Ali",
  "Mira",
  "Jonas",
  "Elif",
  "Paul",
  "Hanna",
  "Deniz",
  "Lukas",
  "Sara",
  "Emre",
  "Lea",
  "Tarek",
  "Nina",
  "Can",
  "Ida",
];
const places = [
  "Markt",
  "Bahnhof",
  "Ring",
  "Park",
  "Eck",
  "Tor",
  "Platz",
  "Ufer",
  "Campus",
  "Rathaus",
  "Kanal",
  "Dom",
];
const streets = [
  "Lindenstraße",
  "Bahnhofstraße",
  "Hauptstraße",
  "Gartenstraße",
  "Schillerstraße",
  "Goethestraße",
  "Kirchstraße",
  "Marktplatz",
  "Ringstraße",
  "Parkstraße",
  "Wiesenweg",
  "Mühlenweg",
  "Rosenstraße",
  "Bergstraße",
  "Friedrichstraße",
  "Am Stadtpark",
  "Uferstraße",
  "Talstraße",
  "Brunnengasse",
  "Schulstraße",
  "Blumenstraße",
  "Poststraße",
  "Kastanienallee",
  "Feldstraße",
];
const flavorSets = [
  [["gruentee-zitrone", "kamille-pfirsich", "mate-blutorange"], 55],
  [["gruentee-zitrone", "mate-blutorange"], 15],
  [["gruentee-zitrone", "kamille-pfirsich"], 12],
  [["kamille-pfirsich", "mate-blutorange"], 8],
  [["gruentee-zitrone"], 6],
  [["mate-blutorange"], 4],
];

// mulberry32
let seed = 20261116;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (list) => list[Math.floor(rand() * list.length)];
const weighted = (list) => {
  const total = list.reduce((sum, [, w]) => sum + w, 0);
  let r = rand() * total;
  for (const [value, w] of list) {
    r -= w;
    if (r < 0) return value;
  }
  return list[list.length - 1][0];
};

const name = (kind) => {
  switch (kind) {
    case "Kiosk":
      return pick([
        () => `Kiosk am ${pick(places)}`,
        () => `Späti ${pick(surnames)}`,
        () => `${pick(firstnames)}s Kiosk`,
        () => `Kiosk ${pick(words)}`,
      ])();
    case "Café":
      return pick([
        () => `Café ${pick(words)}`,
        () => `Kaffeebar ${pick(words)}`,
        () => `Café am ${pick(places)}`,
        () => `Kaffeehaus ${pick(surnames)}`,
      ])();
    case "Bio-Markt":
      return pick([
        () => `${pick(words)} Bio-Markt`,
        () => `Bioladen ${pick(words)}`,
        () => `Naturkost ${pick(surnames)}`,
      ])();
    default:
      return pick([
        () => `Frischemarkt ${pick(surnames)}`,
        () => `Markt ${pick(surnames)}`,
        () => `Lebensmittel ${pick(surnames)}`,
        () => `Frischmarkt am ${pick(places)}`,
      ])();
  }
};

const result = [];
for (const [city, count, zips] of cities) {
  const used = new Set();
  for (let i = 0; i < count; i++) {
    const kind = weighted(kinds);
    let storeName = name(kind);
    for (let tries = 0; used.has(storeName) && tries < 20; tries++) storeName = name(kind);
    if (used.has(storeName)) continue;
    used.add(storeName);
    result.push({
      name: storeName,
      kind,
      city,
      zip: pick(zips),
      address: `${pick(streets)} ${1 + Math.floor(rand() * 120)}`,
      flavors: weighted(flavorSets),
    });
  }
}

writeFileSync(
  new URL("../src/content/stores.json", import.meta.url),
  `[\n${result.map((store) => JSON.stringify(store)).join(",\n")}\n]\n`,
);
console.log(`${result.length} Läden in ${cities.length} Städten`);
