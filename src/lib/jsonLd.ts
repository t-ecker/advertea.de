// Strukturierte Daten (schema.org) als JSON-LD, docs/seo-geo-plan.md 2.3.
// Nur Angaben, die auch sichtbar auf der Seite stehen. Keine Bewertungen (Community-Posts sind
// erfunden), keine Adresse (Firma ist fiktiv). sameAs nur für Social-Accounts, die es gibt.

import type { AdFormat } from "@/content/advertisers";
import { shippingRule } from "@/content/bundles";
import type { Flavor } from "@/content/flavors";
import { flavors } from "@/content/flavors";
import type { VideoSlot } from "@/content/images";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

const absolute = (path: string) => `${site.url}${path === "/" ? "" : path}`;
const productPath = (flavor: Flavor) => `${pages.shop.path}/${flavor.slug}`;
const orgId = `${site.url}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": orgId,
  name: site.name,
  url: site.url,
  description: site.defaultDescription,
  logo: `${site.url}/apple-icon.png`,
  email: site.email,
  sameAs: site.social.filter((item) => item.live).map((item) => item.href),
  contactPoint: { "@type": "ContactPoint", email: site.email, contactType: "customer service" },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "de-DE",
  publisher: { "@id": orgId },
};

const shippingDetails = [
  {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: shippingRule.cost, currency: "EUR" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "DE" },
  },
];

// Widerruf laut AGB (content/legal.ts, Punkt 5): 14 Tage ab Erhalt, Lieferung nur in Deutschland.
// Rücksendekosten stehen nicht in den AGB, deshalb keine Angabe dazu
const RETURN_DAYS = 14;
const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "DE",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: RETURN_DAYS,
  merchantReturnLink: absolute(pages.terms.path),
};

export function productJsonLd(flavor: Flavor) {
  const { kcal, sugar, caffeine } = flavor.nutrition;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: flavor.name,
    description: flavor.description,
    sku: flavor.slug,
    image: absolute(`/bottle/stills/front-${flavor.slug}.webp`),
    url: absolute(productPath(flavor)),
    brand: { "@type": "Brand", name: site.name },
    size: `${flavor.volume} ml`,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Energie", value: kcal, unitText: "kcal" },
      { "@type": "PropertyValue", name: "Zucker", value: sugar, unitText: "g" },
      { "@type": "PropertyValue", name: "Koffein", value: caffeine, unitText: "mg" },
    ],
    offers: {
      "@type": "Offer",
      url: absolute(productPath(flavor)),
      price: flavor.price,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": orgId },
      shippingDetails,
      hasMerchantReturnPolicy: returnPolicy,
    },
  };
}

export const shopItemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: flavors.map((flavor, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: flavor.name,
    url: absolute(productPath(flavor)),
  })),
};

export function breadcrumbJsonLd(trail: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Werbung auf der Flasche als Service, ein Offer pro Format. Preis gilt pro Flasche der Auflage */
export function adServiceJsonLd(formats: readonly AdFormat[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pages.advertisers.title,
    description: pages.advertisers.description,
    serviceType: "Werbung auf Getränkeflaschen",
    url: absolute(pages.advertisers.path),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "DE" },
    offers: formats.map((format) => ({
      "@type": "Offer",
      name: format.title,
      description: `${format.text} (${format.mm})`,
      url: absolute(pages.booking.path),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: format.price,
        priceCurrency: "EUR",
        unitText: "Flasche",
      },
    })),
  };
}

/** Video als VideoObject. Nur mit Datei und SEO-Angaben, sonst null */
export function videoJsonLd(video: VideoSlot, pagePath: string) {
  if (!video.src || !video.seo) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.seo.name,
    description: video.seo.description,
    thumbnailUrl: video.poster ? absolute(video.poster) : undefined,
    contentUrl: absolute(video.src),
    uploadDate: video.seo.uploadDate,
    duration: `PT${video.seo.durationSeconds}S`,
    url: absolute(pagePath),
    publisher: { "@id": orgId },
  };
}

/** Sicher für <script>: „<“ escapen, damit kein Text das Script-Tag schließen kann */
export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
