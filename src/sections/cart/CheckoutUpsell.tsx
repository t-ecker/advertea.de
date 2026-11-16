"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { Dialog } from "@/components/ui/Dialog";
import { shop } from "@/content/shop";
import { useCart } from "@/lib/cart";
import { suggestBundles, type Suggestion } from "@/lib/upsell";
import { UpsellOffer } from "@/sections/shop/UpsellOffer";

const { checkout: copy } = shop.upsell;

/**
 * „Zur Kasse“ im Warenkorb. Lohnt sich ein Paket (lib/upsell.ts), fragt ein Dialog in der Mitte vorher nach:
 * höchstens zwei Vorschläge, jeder einzeln annehmbar, darunter „Weiter zur Kasse“.
 * Nichts ändert sich ohne Klick. Ohne passenden Vorschlag geht es direkt zur Kasse.
 */
export function CheckoutUpsell({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  const titleId = useId();
  // Vorschläge beim Öffnen festhalten, damit ein angenommenes Paket als „im Warenkorb“ stehen bleibt
  const [offers, setOffers] = useState<Suggestion[]>([]);

  const onCheckout = () => {
    const suggestions = suggestBundles(useCart.getState().items);
    if (suggestions.length === 0) router.push(href);
    else setOffers(suggestions);
  };

  return (
    <>
      <Button onClick={onCheckout} className="w-full sm:w-auto">
        {label}
        <ArrowIcon />
      </Button>
      <Dialog
        open={offers.length > 0}
        onClose={() => setOffers([])}
        labelledBy={titleId}
        closeLabel={copy.close}
      >
        <div className="flex flex-col gap-1 pr-10">
          <p id={titleId} className="text-h3 font-bold">
            {copy.title}
          </p>
          <p className="text-body text-text-muted">{copy.lead}</p>
        </div>
        {offers.map((offer) => (
          <UpsellOffer key={offer.bundle.id} suggestion={offer} />
        ))}
        <Button href={href} className="w-full">
          {copy.continue}
          <ArrowIcon />
        </Button>
      </Dialog>
    </>
  );
}
