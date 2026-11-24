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
  const fullTitle = absoluteTitle ? page.title : `${page.title} | ${site.name}`;
  // Startseite: Next.js streicht den Schrägstrich ("https://advertea.de"), aufgerufen wird aber
  // "https://advertea.de/". Den Canonical setzt dort deshalb HomeCanonical selbst.
  const isHome = page.path === "/";
  const url = isHome ? `${site.url}/` : page.path;
  return {
    title: absoluteTitle ? { absolute: page.title } : page.title,
    description: page.description,
    ...(!isHome && { alternates: { canonical: url } }),
    openGraph: {
      siteName: site.name,
      locale: site.locale,
      type: "website",
      url,
      title: fullTitle,
      description: page.description,
      images: [site.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [site.ogImage],
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

/** Canonical der Startseite mit Schrägstrich. React 19 hebt <link> in den <head>. */
export function HomeCanonical() {
  return <link rel="canonical" href={`${site.url}/`} />;
}
