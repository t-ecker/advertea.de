import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { FooterGame } from "@/components/game/FooterGame";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { Cursor } from "@/components/ui/Cursor";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import { isThemeSwitchEnabled, themes, themeScript } from "@/lib/theme";
import "./globals.css";

// Phase-1-Schrift (docs/design.md). next/font lädt sie lokal, ohne Anfrage an Google im Browser.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pages.home.title, template: `%s – ${site.name}` },
  description: site.defaultDescription,
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={geist.variable} suppressHydrationWarning>
      <head>
        {isThemeSwitchEnabled && (
          <script dangerouslySetInnerHTML={{ __html: themeScript(themes) }} />
        )}
      </head>
      <body>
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
