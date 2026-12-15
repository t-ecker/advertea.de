"use client";

import { useRouter } from "next/navigation";
import { BottleTrio } from "@/components/ui/BottleTrio";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { MaskedLines, rise, riseIndex } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { bottlesIn, bundleKey, bundles, FREE_SHIPPING_CODE } from "@/content/bundles";
import { getFlavor } from "@/content/flavors";
import { pages } from "@/content/pages";
import { trial } from "@/content/shop";
import { useCart, useCartReady } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

const bundle = bundles.find((item) => item.id === "probierpaket");

/**
 * Probierpaket aus der Instagram-Kampagne: ein Angebot, eine Aktion. Der Klick legt das Paket in
 * den Warenkorb (nur einmal, auch beim zweiten Besuch), löst NULLVERSAND ein und führt dorthin.
 * Der Button wartet, bis der Warenkorb aus dem localStorage gelesen ist.
 */
export function TrialOffer() {
  const router = useRouter();
  const ready = useCartReady();
  if (!bundle) return null;

  const key = bundleKey(bundle.id);
  const bottles = bottlesIn(bundle);
  const liters =
    bundle.contents.reduce(
      (sum, item) => sum + item.quantity * (getFlavor(item.slug)?.volume ?? 0),
      0,
    ) / 1000;

  const order = () => {
    const cart = useCart.getState();
    if (!cart.items[key]) cart.add(key);
    cart.setPromoCode(FREE_SHIPPING_CODE);
    router.push(pages.cart.path);
  };

  return (
    // overflow-x-clip: Die schwebenden, geneigten Flaschen ragen mobil sonst minimal hinaus
    <Section flush className="overflow-x-clip pt-page-top pb-section">
      <div className="grid items-center gap-section md:grid-cols-12 md:gap-x-gutter">
        <div className="flex flex-col items-start gap-stack md:col-span-7">
          <Heading level={1}>
            <MaskedLines lines={trial.heading} />
          </Heading>
          <p className={cn("max-w-lead text-lead text-text-muted", rise)} style={riseIndex(4)}>
            {trial.lead}
          </p>
          <p className={cn("flex flex-col gap-1", rise)} style={riseIndex(5)}>
            <span className={figureClass}>{formatPrice(bundle.price)}</span>
            <span className="text-small text-text-muted">
              {trial.meta(bottles, formatPrice(bundle.price / liters))}
            </span>
          </p>
          <div className={cn("flex flex-col items-start gap-3", rise)} style={riseIndex(6)}>
            <Button onClick={order} disabled={!ready}>
              {trial.cta}
              <ArrowIcon />
            </Button>
            <p className="text-small text-text-muted">{trial.code}</p>
          </div>
        </div>
        <BottleTrio className="md:col-span-5" />
      </div>
    </Section>
  );
}
