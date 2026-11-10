import type { ReactNode } from "react";
import type { ImageSlot } from "@/content/images";
import { Photo } from "@/components/ui/Photo";

type SceneTextProps = {
  id: string;
  scene: string;
  image: ImageSlot;
  children: ReactNode;
};

/**
 * Gemeinsamer Aufbau der Sektionen 2, 4, 5: ca. eine Bildschirmhöhe, Text links, Foto darunter.
 * Mobil liegt der Text über der Flasche (z-Ebene über der Bühne), Desktop darunter.
 */
export function SceneText({ id, scene, image, children }: SceneTextProps) {
  return (
    <section
      id={id}
      data-scene={scene}
      className="relative z-20 flex min-h-dvh scroll-mt-8 flex-col justify-center gap-stack px-gutter py-16 md:z-0 md:w-1/2"
    >
      <div data-overlap className="flex max-w-prose flex-col gap-6">
        {children}
      </div>
      <div className="relative h-[26dvh] max-w-prose overflow-hidden rounded-md">
        <Photo image={image} fill sizes="(min-width: 48rem) 45vw, 90vw" />
      </div>
    </section>
  );
}
