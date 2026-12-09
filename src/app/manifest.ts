import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Web-App-Manifest (/manifest.webmanifest): Name, Icons und Farbe, wenn jemand die Seite zum
// Home-Bildschirm hinzufügt. Next verlinkt die Datei automatisch im <head>.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.defaultDescription,
    lang: "de",
    start_url: "/",
    display: "browser",
    background_color: site.themeColor,
    theme_color: site.themeColor,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
