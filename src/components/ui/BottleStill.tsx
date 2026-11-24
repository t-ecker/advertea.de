import Image from "next/image";
import type { CSSProperties } from "react";
import { stillUrl, type StillKind } from "@/components/bottle/sequences";
import { getFlavor } from "@/content/flavors";
import { bottleAlt } from "@/content/images";
import { cn } from "@/lib/cn";

/**
 * Standbilder sind 1440 × 1920 (ad-*: 2160 × 2880, gleiches Verhältnis) mit viel transparentem
 * Rand. Ausschnitt der Flasche in Prozent des Bildes, am Alpha-Umriss gemessen (33,61–66,32 %
 * breit, 12,71–88,80 % hoch) plus etwas Luft für den Schatten. Bei neuen Renders neu messen.
 */
const STILL = { width: 1440, height: 1920 };
export const BOTTLE_BOX = { left: 32.6, right: 67.4, top: 11.7, bottom: 90.2 };
const BOX = BOTTLE_BOX;
const boxWidth = BOX.right - BOX.left;
const boxHeight = BOX.bottom - BOX.top;

/** Höhe im Standbild (Prozent der Bildhöhe) → Höhe im zugeschnittenen Rahmen (Prozent) */
export const boxY = (imagePercent: number) => ((imagePercent - BOX.top) / boxHeight) * 100;

/** Seitenverhältnis der zugeschnittenen Flasche (Breite / Höhe), ca. 1 : 3 */
export const BOTTLE_RATIO = (boxWidth * STILL.width) / (boxHeight * STILL.height);

/** Lage des ganzen Standbilds im Zuschnitt (auch für Sequenz-Frames im selben Format) */
export const imageStyle: CSSProperties = {
  width: `${(100 / boxWidth) * 100}%`,
  height: "auto",
  left: `${(-BOX.left / boxWidth) * 100}%`,
  top: `${(-BOX.top / boxHeight) * 100}%`,
};

type BottleStillProps = {
  kind: StillKind;
  slug: string;
  /** Fehlt er, gilt der Standard-Alt-Text aus content/images.ts (Sorte und Ansicht) */
  alt?: string;
  /** Breite des Bildes (nicht der Flasche): ca. das Dreifache der sichtbaren Flaschenbreite */
  sizes: string;
  priority?: boolean;
  /**
   * Sofort laden, ohne Preload im Head (Bild nur mobil sichtbar, z. B. Hero-Flasche mobil):
   * vermeidet die LCP-Warnung, ohne dass Desktop das Bild vorab lädt
   */
  eager?: boolean;
  className?: string;
  /** Zweites Standbild, das einmal weich darüber einblendet (z. B. flavor über front) */
  overlayKind?: StillKind;
};

/**
 * Flasche als Standbild (docs/flasche.md), eng auf die Flasche zugeschnitten. Die Höhe oder
 * Breite setzt die Seite über className, das Seitenverhältnis kommt von hier.
 */
export function BottleStill({
  kind,
  slug,
  alt,
  sizes,
  priority,
  eager,
  className,
  overlayKind,
}: BottleStillProps) {
  const name = getFlavor(slug)?.name ?? slug;
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ aspectRatio: BOTTLE_RATIO }}
    >
      <Image
        src={stillUrl(kind, slug)}
        alt={alt ?? bottleAlt[kind](name)}
        width={STILL.width}
        height={STILL.height}
        sizes={sizes}
        priority={priority}
        loading={eager ? "eager" : undefined}
        fetchPriority={eager ? "high" : undefined}
        className="absolute max-w-none select-none"
        style={imageStyle}
        draggable={false}
      />
      {overlayKind && (
        <Image
          src={stillUrl(overlayKind, slug)}
          alt=""
          width={STILL.width}
          height={STILL.height}
          sizes={sizes}
          className="absolute max-w-none select-none motion-safe:animate-steep"
          style={imageStyle}
          draggable={false}
        />
      )}
    </div>
  );
}
