import Link from "next/link";
import { BottleTrio } from "@/components/ui/BottleTrio";
import { Button } from "@/components/ui/Button";
import { Heading, Lines } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { tryClosing } from "@/content/closing";

const textLink =
  "font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70";

/**
 * Gemeinsamer Abschluss der Käufer-Seiten (Über uns, Warum Werbung): Headline, eine Aktion in
 * den Shop, der Weg für Marken. Daneben alle drei Sorten als Gruppe (BottleTrio).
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
        <BottleTrio className="md:col-span-6" />
      </div>
    </Section>
  );
}
