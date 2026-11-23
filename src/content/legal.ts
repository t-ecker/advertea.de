// Impressum, Datenschutz und AGB. Kein geprüfter Rechtstext (Stand 23.11.2026).
// Name im Impressum ist ein Muster (Max Mustermann), bis das Team einen echten Namen einträgt
// (docs/abgabe-selbst-machen.md). Der Disclaimer steht im Wortlaut von Folie 139.
// Die Datenschutzerklärung beschreibt nur, was die Seite wirklich tut: Hosting bei Vercel,
// Schrift lokal über next/font, localStorage, keine Cookies, keine Analytics, kein Backend.

import type { ProseBlock } from "@/components/ui/Prose";
import { shippingRule } from "./bundles";
import { pricing } from "./pricing";
import { site } from "./site";
import { formatPrice as price } from "@/lib/format";

/** Verantwortliche Person (Muster) mit Anschrift über die Hochschule */
const responsible = [
  "Max Mustermann (Projektteam Advertea)",
  "c/o Hochschule Heilbronn, Max-Planck-Straße 39, 74081 Heilbronn",
];

export const imprint = {
  heading: ["Impressum"],
  lead: "Advertea ist ein Hochschulprojekt. Hier steht, wer dahintersteckt",
  blocks: [
    {
      heading: "Angaben gemäß § 5 DDG",
      paragraphs: responsible,
    },
    {
      heading: "Kontakt",
      paragraphs: [`E-Mail: ${site.email}`],
    },
    {
      heading: "Hochschulprojekt",
      paragraphs: [
        "Diese Website ist ein Semesterprojekt im Fach Online Marketing an der Hochschule Heilbronn (HHN). Das Unternehmen GreenSip und das Produkt Advertea sind ein Fallbeispiel und existieren nicht",
        "Es werden keine Produkte verkauft und keine Werbeflächen vermietet. Shop, Warenkorb, Checkout und Buchungstool sind Demos. Sie enden vor dem Abschluss, es kommt kein Vertrag zustande",
      ],
    },
    {
      // Wortlaut aus Folie 139 (Lab #3), nicht umformulieren
      heading: "Disclaimer",
      paragraphs: [
        "Bei der vorliegenden Website handelt es sich um ein ausschließlich zu Lehr- und Übungszwecken im Rahmen eines Hochschullabors zum Thema Online Marketing erstelltes studentisches Projekt. Die Inhalte dieser Website, einschließlich der dargestellten Firma, des Firmennamens, der Produkte, Dienstleistungen, Preise, Adressen, Kundendaten und weiterer Informationen, sind vollständig fiktiv.",
        "Ein tatsächlicher Geschäftsbetrieb findet nicht statt. Insbesondere können über diese Website keine rechtsverbindlichen Bestellungen getätigt oder sonstige Verträge abgeschlossen werden. Die Darstellung erfolgt rein zu didaktischen Zwecken ohne kommerzielle Absicht.",
        "Der verwendete Firmenname wurde exemplarisch und unabhängig von bestehenden Unternehmen gewählt. Sollte ein reales Unternehmen mit identischer oder ähnlicher Firma existieren, besteht keinerlei rechtlicher, wirtschaftlicher oder inhaltlicher Zusammenhang. Es liegt weder eine wettbewerbsrechtlich relevante Nutzung (§§ 3, 4 Nr. 1 UWG) noch eine markenmäßige Verwendung im Sinne des § 14 MarkenG vor. Die Nutzung erfolgt ohne die Absicht, bestehende Namens-, Marken- oder Kennzeichenrechte Dritter zu verletzen.",
        "Diese Website ist nur temporär öffentlich zugänglich und dient ausschließlich der Lehre im Hochschulkontext.",
        "Für Rückfragen oder Hinweise wenden Sie sich bitte an den verantwortlichen Hochschullehrenden gemäß § 5 Abs. 1 Nr. 2 TMG: manuel.kern@hs-heilbronn.de",
      ],
    },
    {
      // Kennzeichnung nach EU AI Act Art. 50. Im Footer steht der allgemeine Hinweis, hier die Details
      id: "ki",
      heading: "Mit KI erstellt",
      paragraphs: [
        "Fast alle Bilder auf dieser Seite sind mit künstlicher Intelligenz entstanden. Wir kennzeichnen sie, damit niemand sie für echte Aufnahmen hält",
        "Fotos von Menschen, Orten und Situationen (zum Beispiel Café, Straßenbahn, Supermarkt, Firmensitz, die Instagram-Beiträge und die Gegner im Mini-Game) hat ChatGPT von OpenAI erzeugt. Jedes dieser Fotos trägt oben links den Hinweis „Kein Foto. KI.“, die Bildbeschreibung für Screenreader beginnt mit „KI-generiert“",
        "Die Flaschen sind 3D-Renderings. Claude von Anthropic hat sie über eine Render-Software erzeugt. Das Etikett der Flasche hat ebenfalls eine KI gestaltet",
        "Das Video im Abschnitt Nachhaltigkeit auf der Startseite ist eine echte Aufnahme aus einer Stock-Datenbank",
        "Auch der Code und viele Texte der Seite sind mit Hilfe von Claude entstanden. Das Team hat sie geprüft und verantwortet sie",
      ],
    },
    {
      heading: "Erfundene Beispiele",
      paragraphs: [
        "Die gezeigten Instagram-Beiträge, Partner-Läden, Referenzkunden, Preise für Werbeflächen und die Anzeigen auf der Flasche sind erfundene Beispiele",
        "Im Shop steht das Pfand erst im Warenkorb. In einem echten Shop müsste es nach der Preisangabenverordnung direkt neben dem Preis stehen. Für die Demo haben wir das bewusst vereinfacht",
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
      paragraphs: [...responsible, `E-Mail: ${site.email}`],
    },
    {
      heading: "Hosting",
      paragraphs: [
        "Die Website liegt bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Wenn du eine Seite aufrufst, verarbeitet Vercel technisch nötige Daten, um sie auszuliefern: deine IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse sowie Angaben zu Browser und Betriebssystem. Diese Daten können in Server-Protokollen gespeichert und in den USA verarbeitet werden",
        "Rechtsgrundlage ist unser berechtigtes Interesse, die Website sicher und stabil bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO)",
        "Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO), er ist Teil der Nutzungsbedingungen von Vercel. Vercel ist nach dem EU-US Data Privacy Framework zertifiziert. Die Übermittlung in die USA stützt sich auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO)",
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
        "Die Seite verlinkt auf Instagram und LinkedIn. Erst wenn du einen Link anklickst, gelten die Datenschutzbestimmungen des Anbieters. Vorher werden keine Daten dorthin übertragen",
        "Schreibst du uns eine E-Mail, nutzen wir deine Adresse und Nachricht nur, um zu antworten, und löschen sie danach (Art. 6 Abs. 1 lit. b und f DSGVO)",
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
      paragraphs: ["November 2026"],
    },
  ] satisfies ProseBlock[],
} as const;

// AGB: fiktiv wie die ganze Seite. Kurz, mit den Regeln, die der Shop wirklich zeigt
// (Pfand, Versandgrenze, Abholung), damit Shop und AGB zusammenpassen.
export const terms = {
  heading: ["AGB"],
  lead: "Allgemeine Geschäftsbedingungen. Fiktiv wie das ganze Projekt, denn hier kommt kein Vertrag zustande",
  blocks: [
    {
      heading: "Vorab",
      paragraphs: [
        "Advertea ist ein Hochschulprojekt (siehe Impressum). Diese AGB zeigen, wie sie in einem echten Shop aussehen könnten. Sie gelten für keinen Vertrag, weil Shop und Buchungstool vor dem Abschluss enden",
      ],
    },
    {
      heading: "1. Geltung",
      paragraphs: [
        "Diese Bedingungen gelten für Bestellungen von Verbraucherinnen und Verbrauchern im Online-Shop von Advertea, betrieben von der GreenSip GmbH (fiktiv). Für Werbekunden gilt ein eigenes Angebot",
      ],
    },
    {
      heading: "2. Bestellung und Vertrag",
      paragraphs: [
        "Die Produkte im Shop sind kein bindendes Angebot. Mit dem Klick auf „Zahlungspflichtig bestellen“ gibst du ein Angebot ab. Der Vertrag kommt zustande, wenn wir die Bestellung per E-Mail bestätigen",
        "Im Demo-Shop gibt es diesen Klick nicht: Der Checkout endet vor der Zahlung",
      ],
    },
    {
      heading: "3. Preise und Pfand",
      paragraphs: [
        `Alle Preise enthalten die gesetzliche Mehrwertsteuer. Auf jede Mehrweg-Glasflasche kommt ein Pfand von ${price(pricing.deposit)}. Du bekommst es zurück, wenn du die Flasche bei einem Händler mit Mehrweg-Rücknahme abgibst`,
      ],
    },
    {
      heading: "4. Versand und Abholung",
      paragraphs: [
        `Wir liefern innerhalb Deutschlands. Ab ${shippingRule.freeFrom} Flaschen ist der Versand kostenlos, darunter kostet er ${price(shippingRule.cost)}. Abholen in einem Partnerladen ist immer kostenlos`,
      ],
    },
    {
      heading: "5. Widerruf",
      paragraphs: [
        "Du kannst den Vertrag innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Die Frist beginnt mit dem Tag, an dem du die Ware erhältst. Eine formlose Nachricht genügt",
        "Ausgeschlossen ist der Widerruf bei Lebensmitteln, deren Siegel du nach der Lieferung geöffnet hast",
      ],
    },
    {
      heading: "6. Zahlung",
      paragraphs: [
        "Bezahlt wird bei der Bestellung über die im Checkout angebotenen Zahlungsarten. In der Demo ist keine Zahlung möglich",
      ],
    },
    {
      heading: "7. Kontakt",
      paragraphs: [`Fragen zur Bestellung beantworten wir unter ${site.email}`],
    },
  ] satisfies ProseBlock[],
} as const;
