import type { NextConfig } from "next";

// Content-Security-Policy: Die Seite lädt alles von der eigenen Domain (Schriften über next/font,
// Bilder, Videos, Bildsequenzen). Ausnahmen:
// - 'unsafe-inline' für Skripte: Next schreibt kleine Inline-Skripte in jede statische Seite.
//   Nonces gingen nur mit dynamischem Rendern, das würde die statischen Seiten verlangsamen
// - 'unsafe-eval' nur lokal (npm run dev braucht es für Fast Refresh)
// - blob: für Bilder: Das Buchungstool zeigt das hochgeladene Motiv als Blob-URL
// - vercel.live: Kommentar-Toolbar auf den Preview-Links (Review im Team)
const isDev = process.env.NODE_ENV === "development";
const vercelLive = "https://vercel.live";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval' " : ""}${vercelLive}`,
  `style-src 'self' 'unsafe-inline' ${vercelLive}`,
  `img-src 'self' data: blob: ${vercelLive} https://vercel.com`,
  `font-src 'self' ${vercelLive} https://assets.vercel.com`,
  "media-src 'self'",
  `connect-src 'self' ${vercelLive} wss://ws-us3.pusher.com`,
  `frame-src ${vercelLive}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Lokal läuft die Seite über http, dort nicht auf https umschreiben
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

// Security-Header (docs/seo-geo-plan.md 2.6). HSTS setzt Vercel
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 = Standard (Flaschen), 90 = Fotos mit Personen (Photo.tsx): Gesichter und Haut
    // verschmieren sonst beim zweiten Komprimieren
    qualities: [75, 90],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
