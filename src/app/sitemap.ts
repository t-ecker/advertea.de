import type { MetadataRoute } from "next";
import { flavors } from "@/content/flavors";
import { pages } from "@/content/pages";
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
    })),
  ];
}
