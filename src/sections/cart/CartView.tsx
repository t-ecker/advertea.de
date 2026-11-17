"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { PriceBar } from "@/components/ui/PriceBar";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { pricing } from "@/content/pricing";
import { cart } from "@/content/shop";
import { cn } from "@/lib/cn";
import { useCart, useCartReady } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { readSprings } from "@/lib/springs";
import { readDurationToken, readNumberToken } from "@/lib/tokens";
import { useCartLines } from "@/lib/useCartLines";
import { CheckoutUpsell } from "./CheckoutUpsell";

const { line: lineCopy, summary } = cart;

const BAR_PARTS = [{ key: "price", share: 100, color: "--color-chart-make" }] as const;

/**
 * Warenkorb (Demo, nur localStorage): Zeilen mit Menge, daneben die Summe. Über der Summe zeigt
 * ein Balken, was die Flaschen ohne Werbung kosten würden und welchen Teil die Werbung übernimmt
 * (Diagramm-Sprache der Startseite). Zeilen blenden beim Entfernen aus, der Rest rückt nach
 * (Motion, nur transform und opacity; Reduced Motion: ohne Bewegung).
 */
export function CartView() {
  const ready = useCartReady();
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const { lines, count, subtotal, discount, tier, deposit, total, saved, withoutAds } =
    useCartLines();

  const [spring] = useState(readSprings);
  // Zeilen fahren beim Laden gestaffelt ein (nach den Zeilen des Seitenkopfs)
  const [motionValues] = useState(() =>
    typeof window === "undefined"
      ? { y: 0, stagger: 0 }
      : { y: readNumberToken("--reveal-y", 28), stagger: readDurationToken("--stagger", 0.06) },
  );

  // Vor dem Lesen aus dem localStorage weder „leer“ noch Inhalt zeigen
  if (!ready) return <div aria-hidden="true" className="min-h-dvh" />;

  if (lines.length === 0) {
    return (
      <PageHeader
        heading={cart.empty.heading}
        lead={cart.empty.lead}
        className="min-h-(--empty-min-height)"
      >
        <Button href={cart.empty.cta.href}>
          {cart.empty.cta.label}
          <ArrowIcon />
        </Button>
      </PageHeader>
    );
  }

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", visualDuration: spring.ui, bounce: spring.bounce }}
    >
      <PageHeader heading={cart.heading} />
      <Section flush className="pb-section">
        <div className="grid gap-section md:grid-cols-12 md:gap-x-gutter">
          {/* Subgrid: Die Bildspalte ist in allen Zeilen so breit wie das breiteste Bild (Paket),
              damit Namen, Preise und Mengen links bündig stehen. self-start: nicht auf die Höhe der
              Summe strecken */}
          <ul className="grid grid-cols-[auto_1fr_auto] content-start gap-x-5 self-start border-b border-border md:col-span-7">
            <AnimatePresence mode="popLayout">
              {lines.map((line, i) => (
                <motion.li
                  key={line.key}
                  layout
                  initial={{ opacity: 0, y: motionValues.y }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      visualDuration: spring.ui * 2,
                      bounce: spring.bounce,
                      delay: motionValues.stagger * (i + 3),
                    },
                  }}
                  exit={{ opacity: 0 }}
                  className="col-span-3 grid grid-cols-subgrid items-center gap-y-3 border-t border-border py-5"
                >
                  <Link
                    href={line.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="row-span-2 flex"
                  >
                    {/* Paket: bis zu drei Flaschen leicht überlappend */}
                    {[...new Set(line.slugs)].map((slug, j) => (
                      <BottleStill
                        key={slug}
                        kind="front"
                        slug={slug}
                        alt=""
                        sizes="16rem"
                        className={cn(
                          "h-[calc(var(--bottle-row-height)*1.4)]",
                          j > 0 && "-ml-(--bundle-row-overlap)",
                        )}
                      />
                    ))}
                  </Link>
                  <div className="flex min-w-0 flex-col gap-1">
                    <Link
                      href={line.href}
                      className="text-h3 font-medium underline-offset-6 hover:underline"
                    >
                      {line.name}
                    </Link>
                    <p className="text-small text-text-muted tabular-nums">
                      {line.kind === "bundle" ? (
                        lineCopy.eachBundle(formatPrice(line.unitPrice), line.bottlesEach)
                      ) : line.regularPrice && line.tierSize ? (
                        <>
                          <span className="sr-only">
                            {lineCopy.eachTierLabel(
                              formatPrice(line.unitPrice),
                              formatPrice(line.regularPrice),
                              line.tierSize,
                            )}
                          </span>
                          {/* Mengenrabatt: Pack-Preis, darunter durchgestrichen der Einzelpreis */}
                          <span aria-hidden="true">
                            <span className="font-medium text-text">
                              {lineCopy.each(formatPrice(line.unitPrice))}
                            </span>{" "}
                            <span className="line-through">{formatPrice(line.regularPrice)}</span>
                            {" · "}
                            {lineCopy.tier(line.tierSize)}
                          </span>
                        </>
                      ) : (
                        lineCopy.each(formatPrice(line.unitPrice))
                      )}
                    </p>
                  </div>
                  <p className="text-right text-body font-bold tabular-nums">
                    {formatPrice(line.total)}
                  </p>
                  <QuantityStepper
                    value={line.quantity}
                    onChange={(value) => setQuantity(line.key, value)}
                    max={line.max}
                    labels={lineCopy.quantity(line.name, line.kind === "bundle")}
                    className="justify-self-start"
                  />
                  <button
                    type="button"
                    onClick={() => remove(line.key)}
                    aria-label={lineCopy.remove(line.name)}
                    className="inline-flex min-h-11 items-center justify-self-end text-small text-text-muted underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-60"
                  >
                    {lineCopy.removeShort}
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <motion.aside
            layout="position"
            aria-labelledby="cart-summary"
            className="flex flex-col gap-stack md:col-span-4 md:col-start-9"
          >
            <Heading level={2} size="h3" id="cart-summary" className="sr-only">
              {summary.heading}
            </Heading>

            <div className="flex flex-col gap-4">
              <PriceBar
                parts={BAR_PARTS}
                adShare={pricing.adShareExact}
                label={summary.saved(formatPrice(saved))}
                className="[--price-bar-height:calc(var(--spacing)*12)]"
              />
              <p className="text-body font-medium text-balance">
                {summary.saved(formatPrice(saved))}
                <span className="block text-small font-regular text-text-muted tabular-nums">
                  {formatPrice(withoutAds)} → {formatPrice(subtotal)}
                </span>
              </p>
            </div>

            <dl className="flex flex-col border-b border-border">
              {(
                [
                  [summary.subtotal, formatPrice(subtotal)],
                  // Steckt schon in der Zwischensumme, deshalb „gespart“ statt Minus
                  ...(discount > 0 && tier
                    ? [
                        [
                          summary.discount(tier.size),
                          summary.discountValue(formatPrice(discount)),
                        ] as const,
                      ]
                    : []),
                  [summary.deposit(count), formatPrice(deposit)],
                  [summary.shipping, summary.shippingValue],
                ] as const
              ).map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-t border-border py-3"
                >
                  <dt className="text-body text-text-muted">{label}</dt>
                  <dd className="text-body tabular-nums">{value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-t border-text py-4">
                <dt className="text-body font-bold">{summary.total}</dt>
                <dd aria-live="polite" className={figureClass}>
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col items-start gap-4">
              {/* Fragt vor der Kasse nach einem Paket, wenn es sich lohnt */}
              <CheckoutUpsell href={summary.cta.href} label={summary.cta.label} />
              <Link
                href={summary.back.href}
                className="inline-flex min-h-11 items-center text-body font-medium underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
              >
                {summary.back.label}
              </Link>
            </div>
          </motion.aside>
        </div>
      </Section>
    </MotionConfig>
  );
}
