"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { InstaPost } from "@/components/ui/InstaPost";
import { home } from "@/content/home";
import { easeFromToken } from "@/lib/ease";
import { readNumberToken } from "@/lib/tokens";

gsap.registerPlugin(ScrollTrigger);

const { community } = home;

/**
 * Lage der Posts in der Collage (Choreografie, kein Design-Token) als Vielfaches der Postbreite W,
 * Drehung in Grad. Mobil 2 × 2 versetzt, ab md vier nebeneinander. Ändern sich die Faktoren,
 * müssen Breite und Höhe der Collage in tokens.css (--community-*) mitziehen.
 */
const COLLAGE = [
  { x: 0, y: 0, xMd: 0, yMd: 0, rotation: -3 },
  { x: 0.8, y: 0.14, xMd: 0.8, yMd: 0.16, rotation: 2.5 },
  // Post 3 ist quer (Bibliothek) und daher kürzer: ab md tiefer, damit er die Zeile verdeckt
  { x: 0.06, y: 1.32, xMd: 1.6, yMd: 0.32, rotation: -1.5 },
  { x: 0.84, y: 1.46, xMd: 2.4, yMd: 0.12, rotation: 3 },
];

/**
 * Community (zwischen Nachhaltigkeit und FAQ). Die Sektion hält an (sticky), groß in der Mitte
 * steht die Zeile, und beim Scrollen fahren die vier Posts nacheinander von unten darüber.
 * Mobil blendet die Zeile aus, während der letzte Post ankommt (Collage dort schmaler als die Zeile).
 * Reduced Motion: kein Anhalten, Posts stehen als ruhiges Raster unter der Zeile.
 */
export function Community() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 47.99rem)" },
      (context) => {
        if (!context.conditions?.motion) return;
        const collage = section.querySelector<HTMLElement>("[data-collage]");
        const posts = gsap.utils.toArray<HTMLElement>("[data-post]", section);
        const overlap = readNumberToken("--community-post-overlap", 0.35);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        posts.forEach((post, i) => {
          tl.fromTo(
            post,
            // Startet unter dem unteren Bildschirmrand, egal wo der Post in der Collage liegt
            { y: () => window.innerHeight - (collage?.offsetTop ?? 0) - post.offsetTop },
            { y: 0, ease: easeFromToken("--ease-out"), duration: 1 },
            i * (1 - overlap),
          );
        });
        // Mobil: Auf kurzen Handys ist die Collage schmaler als die Zeile. Die Zeile blendet aus,
        // während der letzte Post ankommt, damit am Ende nur die Posts stehen
        if (context.conditions?.mobile) {
          tl.to(
            "[data-community-headline]",
            { opacity: 0, ease: "none", duration: 0.6 },
            (posts.length - 1) * (1 - overlap) + 0.2,
          );
        }
        // Button blendet nach dem letzten Post ein
        tl.fromTo(
          "[data-community-cta]",
          { opacity: 0, y: () => window.innerHeight * 0.05 },
          { opacity: 1, y: 0, ease: easeFromToken("--ease-out"), duration: 0.5 },
          ">-0.2",
        );
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id={community.id}
      data-scene="community"
      className="px-gutter py-section motion-safe:h-[calc((var(--community-scroll)+1)*100svh)] motion-safe:p-0"
    >
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-hidden">
        <h2
          data-community-headline
          className="text-center font-display text-(length:--text-community) leading-(--text-community--line-height) font-bold tracking-(--text-display--letter-spacing) text-balance motion-safe:absolute motion-safe:inset-x-gutter motion-safe:top-1/2 motion-safe:-translate-y-1/2"
        >
          <span className="block">{community.headline[0]}</span>
          <span className="block">{community.headline[1]}</span>
        </h2>

        <ul
          data-collage
          className="mx-auto mt-stack grid max-w-content gap-stack motion-safe:absolute motion-safe:top-[calc(50%-var(--community-collage-height)/2-var(--community-collage-lift))] motion-safe:left-[calc(50%-var(--community-collage-width)/2)] motion-safe:m-0 motion-safe:block motion-safe:h-(--community-collage-height) motion-safe:w-(--community-collage-width) motion-safe:max-w-none sm:grid-cols-2 lg:grid-cols-4"
        >
          {community.posts.map((post, i) => {
            const spot = COLLAGE[i % COLLAGE.length];
            if (!spot) return null;
            return (
              <li
                key={post.user}
                data-post
                className="motion-safe:absolute motion-safe:top-[calc(var(--community-post-width)*var(--y))] motion-safe:left-[calc(var(--community-post-width)*var(--x))] motion-safe:w-(--community-post-width) motion-safe:rotate-(--r) motion-safe:md:top-[calc(var(--community-post-width)*var(--y-md))] motion-safe:md:left-[calc(var(--community-post-width)*var(--x-md))]"
                style={
                  {
                    "--x": spot.x,
                    "--y": spot.y,
                    "--x-md": spot.xMd,
                    "--y-md": spot.yMd,
                    "--r": `${spot.rotation}deg`,
                  } as CSSProperties
                }
              >
                <InstaPost
                  {...post}
                  likesLabel={community.likesLabel}
                  platform={community.platform}
                  sizes="(min-width: 768px) 28vw, 50vw"
                />
              </li>
            );
          })}
        </ul>

        <div
          data-community-cta
          className="mt-stack flex flex-col items-center gap-4 text-center motion-safe:absolute motion-safe:inset-x-gutter motion-safe:bottom-24 motion-safe:mt-0 md:flex-row md:justify-center md:gap-6 md:text-left motion-safe:md:top-[calc(50%+var(--community-collage-height)/2-var(--community-collage-lift)+var(--spacing-stack))] motion-safe:md:bottom-auto"
        >
          <p className="max-w-[34ch] text-body font-medium text-balance">{community.offer}</p>
          <Button href={community.cta.href} target="_blank" rel="noopener noreferrer">
            {community.cta.label}
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
              <path d="M7 17 17 7m0 0H8m9 0v9" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}
