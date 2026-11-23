import type { NextConfig } from "next";

// Security-Header (docs/seo-geo-plan.md 2.6). HSTS setzt Vercel. Eine Content-Security-Policy
// fehlt bewusst: Sie muss mit GSAP, Videos und Inline-JSON-LD eigens getestet werden.
const securityHeaders = [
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
