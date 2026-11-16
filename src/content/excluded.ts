// Werbekunden, die nicht auf die Flasche kommen (docs/marke.md → Werte → Glaubwürdige Werbung).
// Die Regel ist offen: Was nicht zu unseren Werten passt, bleibt draußen. Die Website nennt nur
// Beispiele und sagt nie, dass es nur diese sind oder wie viele es sind.
// TODO: Beispiele mit dem Team bestätigen
export const excludedExamples = [
  "Fast Fashion",
  "Alkohol",
  "Tabak",
  "Glücksspiel",
  "Waffen",
] as const;

/** Für Fließtext: „zum Beispiel …“ mit „oder“, damit die Aufzählung offen bleibt */
export const excludedExamplesText = `${excludedExamples.slice(0, 3).join(", ")} oder ${excludedExamples[3]}`;
