import Link from "next/link";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { tryClosing } from "@/content/closing";
import { flavors } from "@/content/flavors";
import { cn } from "@/lib/cn";

const textLink =
  "font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70";

/** Reihenfolge der Gruppe: die Hauptsorte in der Mitte und vorn */
const trio = [flavors[1], flavors[0], flavors[2]].filter((flavor) => flavor !== undefined);

/**
 * Gemeinsamer Abschluss der Käufer-Seiten (Über uns, Warum Werbung): Headline, eine Aktion in
 * den Shop, der Weg für Marken. Daneben alle drei Sorten als Gruppe (Standbilder flavor-*), die
 * mittlere vorn und größer, die äußeren leicht dahinter. Sie schweben versetzt (FloatingBottle).
 */
export function TryClosing() {
  return (
    <Section>
      <div className="grid items-center gap-section md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col items-start gap-stack md:col-span-6">
          <Heading level={2} size="h1" data-reveal>
            <Lines lines={tryClosing.heading} />
          </Heading>
          <div data-reveal className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={tryClosing.cta.href}>
              {tryClosing.cta.label}
              <ArrowIcon />
            </Button>
            <p className="text-body text-text-muted">
              {tryClosing.brands.text}{" "}
              <Link href={tryClosing.brands.link.href} className={textLink}>
                {tryClosing.brands.link.label}
              </Link>
            </p>
          </div>
        </Reveal>
        <div
          role="img"
          aria-label={tryClosing.bottlesAlt(trio.map((flavor) => flavor.name))}
          className="flex items-end justify-center md:col-span-6"
        >
          {trio.map((flavor, i) => (
            <FloatingBottle
              key={flavor.slug}
              mirror={i === 2}
              phase={i / trio.length}
              className={cn(
                i === 1 ? "relative z-10" : "-mx-(--trio-overlap) scale-(--trio-side-scale)",
              )}
            >
              <BottleStill
                kind="flavor"
                slug={flavor.slug}
                alt=""
                sizes="(min-width: 48rem) 24rem, 40vw"
                className="h-(--bottle-shelf-height) motion-safe:animate-rise"
              />
            </FloatingBottle>
          ))}
        </div>
      </div>
    </Section>
  );
}
