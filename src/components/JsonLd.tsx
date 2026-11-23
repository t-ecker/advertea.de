import { serializeJsonLd } from "@/lib/jsonLd";

/** Strukturierte Daten für Suchmaschinen und KI-Crawler. Unsichtbar. */
export function JsonLd({ data }: { data: object | readonly object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
