// Mini-Game unter dem Footer (nur Startseite, nur Desktop). TODO: Texte final abstimmen
export const game = {
  id: "spiel",
  // Große Überschrift, spricht direkt an
  thanks: "Freut uns, dass du bis hier unten gescrollt hast",
  heading: "Als Belohnung: Fang die Advertea-Flaschen",
  intro: "Und weich dem überzuckerten, überteuerten Rest aus",
  canvasLabel:
    "Spielfeld: Flaschen fallen vom Himmel, eine Figur mit Mehrweg-Kiste fängt sie. Steuerung mit der Maus oder den Pfeiltasten.",
  start: "Spielen",
  restart: "Nochmal",
  controls: "Maus oder Pfeiltasten",
  score: (count: number) => (count === 1 ? "1 Flasche" : `${count} Flaschen`),
  best: (count: number) => `Rekord ${count}`,
  newBest: "Neuer Rekord!",
  // Seitenhieb auf andere Getränke, ohne Marken. TODO: Zahlen final abstimmen
  gameOver: {
    soda: "Zuckerwasser erwischt.",
    energy: "Energy-Drink erwischt. 27 g Zucker pro Dose.",
    latte: "6,50 € für einen Becher? Nein danke.",
  },
} as const;
