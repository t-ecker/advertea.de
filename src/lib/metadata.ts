import type { Metadata } from "next";
import type { PageContent } from "@/content/pages";
import { site } from "@/content/site";

type MetadataOptions = {
  /** Seite nicht in Suchmaschinen aufnehmen (Demo-Seiten, leere Platzhalter) */
  noindex?: boolean;
  /** Titel ohne das Template „– Advertea“ (Startseite) */
  absoluteTitle?: boolean;
};

/**
 * SEO-Angaben pro Route: Titel, Beschreibung, Canonical, Open Graph, Twitter Card.
 * Open Graph wird pro Seite komplett gesetzt, weil Next.js es nicht mit dem Layout zusammenführt.
 */
export function toMetadata(
  page: Pick<PageContent, "path" | "title" | "description">,
  { noindex = false, absoluteTitle = false }: MetadataOptions = {},
): Metadata {
  const fullTitle = absoluteTitle ? page.title : `${page.title} – ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      siteName: site.name,
      locale: site.locale,
      type: "website",
      url: page.path,
      title: fullTitle,
      description: page.description,
    },
    twitter: { card: "summary", title: fullTitle, description: page.description },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
