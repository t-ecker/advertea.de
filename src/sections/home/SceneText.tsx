import type { ReactNode } from "react";
import type { ImageSlot } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

type SceneTextProps = {
  id: string;
  scene: string;
  image: ImageSlot;
  /** Sektion hält eine halbe Bildschirmhöhe an (Text und Flasche bleiben stehen) */
  hold?: boolean;
  children: ReactNode;
};

/**
 * Gemeinsamer Aufbau der Sektionen 2, 4, 5: ca. eine Bildschirmhöhe, Text links, Foto darunter.
 * Mobil liegt der Text über der Flasche (z-Ebene über der Bühne), Desktop darunter.
 */
export function SceneText({ id, scene, image, hold = false, children }: SceneTextProps) {
  const content = (
    <>
      <div data-overlap className="flex max-w-prose flex-col gap-6">
        {children}
      </div>
      <div className="relative h-[26dvh] max-w-prose overflow-hidden rounded-md">
        <Photo image={image} fill sizes="(min-width: 48rem) 45vw, 90vw" />
      </div>
    </>
  );
  const column = "flex flex-col justify-center gap-stack px-gutter py-16 md:w-1/2";

  if (hold) {
    return (
      <section id={id} data-scene={scene} className="relative z-20 h-[150dvh] scroll-mt-8 md:z-0">
        <div className={cn("sticky top-0 min-h-dvh", column)}>{content}</div>
      </section>
    );
  }

  return (
    <section
      id={id}
      data-scene={scene}
      className={cn("relative z-20 min-h-dvh scroll-mt-8 md:z-0", column)}
    >
      {content}
    </section>
  );
}
