import type { MetadataRoute } from "next";
import { flavors } from "@/content/flavors";
import { pages } from "@/content/pages";
import { product } from "@/content/shop";
import { site } from "@/content/site";

// Nur Seiten mit Inhalt und Suchwert. Nicht drin: Warenkorb, Kasse (Demos), Leitfaden (leer)
const routes = [
  pages.home,
  pages.shop,
  pages.whyAds,
  pages.advertisers,
  pages.booking,
  pages.about,
  pages.imprint,
  pages.privacy,
  pages.terms,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...routes.map((page) => ({
      url: `${site.url}${page.path === "/" ? "" : page.path}`,
      lastModified,
      priority: page.path === "/" ? 1 : 0.7,
    })),
    ...flavors.map((flavor) => ({
      url: `${site.url}${pages.shop.path}/${flavor.slug}`,
      lastModified,
      priority: 0.8,
      // Bild-Sitemap: Flasche vorne und mit Sortenfarbe, dazu die Fotos der Produktseite
      images: [
        `${site.url}/bottle/stills/front-${flavor.slug}.webp`,
        `${site.url}/bottle/stills/flavor-${flavor.slug}.webp`,
        ...(product.photos[flavor.slug] ?? [])
          .filter((photo) => photo.src)
          .map((photo) => `${site.url}${photo.src}`),
      ],
    })),
  ];
}
