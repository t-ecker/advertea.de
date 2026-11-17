// Impressum und Datenschutz. ENTWURF der Nachtschicht (15.11.2026), kein geprüfter Rechtstext.
// Absätze, die mit „TODO“ beginnen, sind markierte Platzhalter: Die Seite zeigt sie hervorgehoben.
// Nichts davon ist erfunden: Pflichtangaben (Name, Anschrift, Kontakt) und der Disclaimer aus
// Folie 139 fehlen noch und müssen vom Team eingetragen werden (docs/aufbau.md → Offene Punkte).
// Die Datenschutzerklärung beschreibt nur, was die Seite wirklich tut: Hosting bei Vercel,
// Schrift lokal über next/font, localStorage, keine Cookies, keine Analytics, kein Backend.

import type { ProseBlock } from "@/components/ui/Prose";

export const imprint = {
  heading: ["Impressum"],
  lead: "Advertea ist ein Hochschulprojekt. Hier steht, wer dahintersteckt",
  blocks: [
    {
      heading: "Angaben gemäß § 5 DDG",
      paragraphs: [
        "TODO: Vor- und Nachname sowie ladungsfähige Anschrift der verantwortlichen Person eintragen",
      ],
    },
    {
      heading: "Kontakt",
      paragraphs: ["TODO: E-Mail-Adresse eintragen"],
    },
    {
      heading: "Hochschulprojekt",
      paragraphs: [
        "Diese Website ist ein Semesterprojekt im Fach Online Marketing an der Hochschule Heilbronn (HHN). Das Unternehmen GreenSip und das Produkt Advertea sind ein Fallbeispiel und existieren nicht",
        "Es werden keine Produkte verkauft und keine Werbeflächen vermietet. Shop, Warenkorb, Checkout und Buchungstool sind Demos. Sie enden vor dem Abschluss, es kommt kein Vertrag zustande",
      ],
    },
    {
      heading: "Disclaimer",
      paragraphs: [
        "TODO: Wortlaut des Disclaimers aus Folie 139 hier einfügen. Dieser Absatz ist ein Platzhalter und ersetzt den Disclaimer nicht",
      ],
    },
    {
      heading: "Bilder und Inhalte",
      paragraphs: [
        "Die Flaschen sind Renderings. Fotos können mit KI erzeugt sein. Die gezeigten Instagram-Beiträge, Partner-Läden, Referenzkunden, Preise für Werbeflächen und die Anzeigen auf der Flasche sind erfundene Beispiele",
      ],
    },
  ] satisfies ProseBlock[],
} as const;

export const privacy = {
  heading: ["Datenschutz"],
  lead: "Kurz gesagt: Diese Seite setzt keine Cookies, nutzt kein Tracking und sendet nichts von dem, was du eingibst",
  blocks: [
    {
      heading: "Verantwortlich",
      paragraphs: [
        "TODO: Name, Anschrift und E-Mail-Adresse der verantwortlichen Person eintragen (wie im Impressum)",
      ],
    },
    {
      heading: "Hosting",
      paragraphs: [
        "Die Website liegt bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Wenn du eine Seite aufrufst, verarbeitet Vercel technisch nötige Daten, um sie auszuliefern: deine IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse sowie Angaben zu Browser und Betriebssystem. Diese Daten können in Server-Protokollen gespeichert und in den USA verarbeitet werden",
        "Rechtsgrundlage ist unser berechtigtes Interesse, die Website sicher und stabil bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO)",
        "TODO: Auftragsverarbeitungsvertrag mit Vercel und Grundlage der Übermittlung in die USA prüfen und hier nennen",
      ],
    },
    {
      heading: "Keine Cookies, kein Tracking",
      paragraphs: [
        "Wir setzen keine Cookies. Es gibt keine Analyse-Werkzeuge, keine Werbe-Netzwerke, keine eingebetteten Inhalte von Dritten und keine Social-Media-Plugins",
        "Die Schrift der Seite liefern wir selbst aus. Dein Browser baut dafür keine Verbindung zu Google oder anderen Anbietern auf",
      ],
    },
    {
      heading: "Speicher in deinem Browser",
      paragraphs: [
        "Damit Warenkorb und Buchungstool funktionieren, legt die Seite wenige Angaben im lokalen Speicher deines Browsers ab (localStorage). Sie bleiben auf deinem Gerät, werden nicht an uns übertragen und lassen sich jederzeit über die Einstellungen deines Browsers löschen",
        "Die Speicherung ist nötig, um die Funktion bereitzustellen, die du nutzt (§ 25 Abs. 2 Nr. 2 TDDDG)",
      ],
      list: [
        "Warenkorb: Sorten und Mengen",
        "Buchungstool: Format, Sorten, Auflage und Zeitraum deiner Auswahl",
        "Mini-Game auf der Startseite: dein Rekord",
      ],
    },
    {
      heading: "Checkout und Buchungstool",
      paragraphs: [
        "Beide sind Demos. Was du in die Formulare eingibst, bleibt in der geöffneten Seite und wird weder gesendet noch gespeichert. Sobald du die Seite verlässt oder neu lädst, sind die Angaben weg",
        "Ein Motiv, das du im Buchungstool auswählst, wird nicht hochgeladen. Dein Browser zeigt die Datei direkt von deinem Gerät an",
      ],
    },
    {
      heading: "Links zu anderen Seiten",
      paragraphs: [
        "Die Seite verlinkt auf Instagram. Erst wenn du den Link anklickst, gelten die Datenschutzbestimmungen des Anbieters. Vorher werden keine Daten dorthin übertragen",
      ],
    },
    {
      heading: "Deine Rechte",
      paragraphs: [
        "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg",
      ],
    },
    {
      heading: "Stand",
      paragraphs: [
        "November 2026",
        "TODO: Entwurf. Vor dem Livegang von einer verantwortlichen Person prüfen lassen",
      ],
    },
  ] satisfies ProseBlock[],
} as const;
