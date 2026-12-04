"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { Dialog } from "@/components/ui/Dialog";
import { isFreeShippingCode } from "@/content/bundles";
import { shop } from "@/content/shop";
import { useCart } from "@/lib/cart";
import { suggestBundles, type Suggestion } from "@/lib/upsell";
import { UpsellOffer } from "@/sections/shop/UpsellOffer";

const { checkout: copy } = shop.upsell;

/**
 * „Zur Kasse“ im Warenkorb. Lohnt sich mehr Menge oder ein Paket (lib/upsell.ts), fragt ein Dialog in der Mitte vorher nach:
 * höchstens zwei Vorschläge, jeder einzeln annehmbar, darunter „Weiter zur Kasse“.
 * Nichts ändert sich ohne Klick. Ohne passenden Vorschlag geht es direkt zur Kasse.
 */
export function CheckoutUpsell({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  const titleId = useId();
  // Vorschläge beim Öffnen festhalten, damit ein angenommenes Paket als „im Warenkorb“ stehen bleibt
  const [offers, setOffers] = useState<Suggestion[]>([]);
  // Nach dem Annehmen gilt nur noch dieser Vorschlag; die anderen rechnen mit dem alten Warenkorb
  const [taken, setTaken] = useState<string | null>(null);

  const onCheckout = () => {
    const { items, promoCode } = useCart.getState();
    const suggestions = suggestBundles(items, isFreeShippingCode(promoCode));
    if (suggestions.length === 0) router.push(href);
    else {
      setTaken(null);
      setOffers(suggestions);
    }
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
        {offers
          .filter((offer) => taken === null || offer.id === taken)
          .map((offer) => (
            <UpsellOffer key={offer.id} suggestion={offer} onTaken={() => setTaken(offer.id)} />
          ))}
        {/* Immer nur eine Hauptaktion: erst der Vorschlag, nach dem Annehmen die Kasse */}
        {taken === null ? (
          <Button href={href} variant="secondary" className="w-full">
            {copy.skip}
          </Button>
        ) : (
          <Button href={href} className="w-full">
            {copy.continue}
            <ArrowIcon />
          </Button>
        )}
      </Dialog>
    </>
  );
}
