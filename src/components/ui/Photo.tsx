import Image from "next/image";
import type { CSSProperties } from "react";
import type { ImageSlot } from "@/content/images";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";

type PhotoProps = {
  image: ImageSlot;
  /** Füllt das Elternelement statt eigenes Seitenverhältnis */
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Fotos mit Personen: höhere Qualität als der Next-Standard (75), siehe next.config.ts */
const PHOTO_QUALITY = 90;

/**
 * Foto über next/image. Fehlt `src`, zeigt sie einen Platzhalter mit der Bildbeschreibung,
 * damit klar ist, welches Foto hier hingehört.
 */
export function Photo({ image, fill = false, sizes = "100vw", priority, className }: PhotoProps) {
  const style: CSSProperties | undefined = fill ? undefined : { aspectRatio: image.ratio };

  if (image.src) {
    return (
      <div className={cn("relative overflow-hidden", fill && "size-full", className)} style={style}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={PHOTO_QUALITY}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={image.alt}
      className={cn(
        "relative flex items-end overflow-hidden bg-photo-placeholder p-5 text-on-photo-muted",
        fill && "size-full",
        className,
      )}
      style={style}
    >
      <p className="max-w-prose text-small" aria-hidden="true">
        <span className="font-medium text-on-photo">{ui.photoPlaceholder}</span> {image.brief}
      </p>
    </div>
  );
}
