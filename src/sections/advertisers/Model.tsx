import Link from "next/link";
import { CountUp } from "@/components/ui/CountUp";
import { Heading, Lines } from "@/components/ui/Heading";
import { PriceBar } from "@/components/ui/PriceBar";
import { Reveal } from "@/components/ui/Reveal";
import { Rule } from "@/components/ui/Rule";
import { Section } from "@/components/ui/Section";
import { advertisers } from "@/content/advertisers";
import { pricing } from "@/content/pricing";
import { cn } from "@/lib/cn";

const { model } = advertisers;

/**
 * „Dein Budget landet im Preis“: der Balken zeigt die Herstellkosten einer Flasche, gestreift den
 * Teil, den die Werbefläche trägt. Darunter die Rechnung in drei Zeilen, die letzte ist der
 * Preis der Werbefläche (docs/preisrechnung.md). Die Ersparnis der Kundschaft (0,75 €) steht
 * hier bewusst nicht. Ruhig: kein Anhalten, kein Scrub.
 */
export function Model() {
  return (
    <Section id={model.id} className="scroll-mt-8">
      <div className="grid items-start gap-stack md:grid-cols-12 md:gap-x-gutter">
        <Reveal className="flex flex-col gap-stack md:col-span-5">
          <Heading level={2} data-reveal>
            <Lines lines={model.heading} />
          </Heading>
          <p data-reveal className="max-w-prose text-lead text-text-muted">
            {model.text}
          </p>
          <p data-reveal>
            <Link
              href={model.link.href}
              className="font-medium text-text underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {model.link.label}
            </Link>
          </p>
        </Reveal>

        <div className="flex flex-col gap-stack md:col-span-6 md:col-start-7">
          <PriceBar
            parts={pricing.costParts}
            adShare={pricing.adShareExact}
            label={model.barLabel}
          />
          <Reveal>
            <dl className="flex flex-col">
              {model.rows.map((row) => (
                <div
                  key={row.key}
                  data-reveal
                  className="relative flex items-baseline justify-between gap-4 py-4"
                >
                  <Rule muted={row.key !== "ad"} />
                  <dt className="flex items-center gap-3 text-body text-text-muted">
                    {row.key === "ad" && (
                      <span
                        aria-hidden="true"
                        className="size-3 shrink-0 rounded-full bg-(--color-chart-ad)"
                      />
                    )}
                    {row.label}
                  </dt>
                  <dd
                    className={cn(
                      "font-bold whitespace-nowrap tabular-nums",
                      row.key === "ad"
                        ? "text-(length:--text-figure) leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing)"
                        : "text-h3",
                    )}
                  >
                    <CountUp value={row.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
