import type { ComponentPropsWithoutRef } from "react";
import type { ImageSlot } from "@/content/images";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";
import { TiltCard } from "./TiltCard";

type InstaPostProps = {
  user: string;
  likes: string;
  likesLabel: string;
  /** Name der Plattform, als Bezeichnung des Logos */
  platform: string;
  image: ImageSlot;
  sizes?: string;
} & ComponentPropsWithoutRef<"article">;

/**
 * Vereinfachter Instagram-Post: heller Rahmen, Bild 4:5, darunter eine Zeile mit Avatar und
 * Nutzername links, Herz mit Likes und Instagram-Logo rechts. Höhe = 1,25 × (Breite − 1rem) + 3rem; die
 * Collage in tokens.css (--community-*) rechnet damit.
 */
export function InstaPost({
  user,
  likes,
  likesLabel,
  platform,
  image,
  sizes = "22rem",
  className,
  ...rest
}: InstaPostProps) {
  return (
    // Sammelkarten-Effekt außen (Schatten und Radius dort, damit der Lichtfleck mitschneidet)
    <TiltCard className={cn("relative overflow-hidden rounded-md shadow-md", className)}>
      <article className="@container bg-surface p-2 pb-0 text-text" {...rest}>
        <Photo image={image} sizes={sizes} className="rounded-sm" />
        {/* Schmale Posts (Collage auf kleinen Handys): kleinere Zeile, ohne Plattform-Icon, damit der
            Name lesbar bleibt. Ganz schmal: auch ohne Likes */}
        <div className="flex h-10 items-center gap-2 px-1 text-small @max-[13rem]:gap-1.5 @max-[13rem]:text-micro">
          <span
            aria-hidden="true"
            className="grid size-6 shrink-0 place-items-center rounded-full bg-photo-placeholder font-medium text-on-photo uppercase @max-[13rem]:size-5"
          >
            {user.charAt(0)}
          </span>
          <p className="min-w-0 flex-1 truncate font-medium">{user}</p>
          <p className="flex shrink-0 items-center gap-1 tabular-nums @max-[10rem]:hidden">
            <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
              <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
            </svg>
            <span className="sr-only">{likesLabel}: </span>
            {likes}
          </p>
          <svg
            viewBox="0 0 24 24"
            className="ml-1 size-5 shrink-0 @max-[13rem]:hidden"
            role="img"
            aria-label={platform}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.25" cy="6.75" r="1" fill="currentColor" stroke="none" />
          </svg>
        </div>
      </article>
    </TiltCard>
  );
}
