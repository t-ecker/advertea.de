import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 = Standard (Flaschen), 90 = Fotos mit Personen (Photo.tsx): Gesichter und Haut
    // verschmieren sonst beim zweiten Komprimieren
    qualities: [75, 90],
  },
};

export default nextConfig;
