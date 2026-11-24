import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { FooterGame } from "@/components/game/FooterGame";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { Cursor } from "@/components/ui/Cursor";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import { organizationJsonLd } from "@/lib/jsonLd";
import "./globals.css";

// Schrift des festgelegten Designs (docs/design.md). next/font lädt sie lokal, ohne Anfrage an Google im Browser.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pages.home.title, template: `%s | ${site.name}` },
  description: site.defaultDescription,
  twitter: { card: "summary_large_image", images: [site.ogImage] },
  openGraph: { siteName: site.name, locale: site.locale, type: "website", images: [site.ogImage] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Android: Tastatur verkleinert den sichtbaren Bereich, Formulare bleiben erreichbar
  interactiveWidget: "resizes-content",
  // Statusleiste in der Farbe des Seitenhintergrunds (= --color-bg in Hex, Meta-Tags lesen kein CSS).
  // Die Seite hat nur ein helles Schema.
  themeColor: "#f2f0ec",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={geist.variable}>
      <body>
        <JsonLd data={organizationJsonLd} />
        <Cursor />
        <SmoothScroll>
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
          <FooterGame />
        </SmoothScroll>
      </body>
    </html>
  );
}
