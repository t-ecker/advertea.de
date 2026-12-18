"use client";

import { useRouter } from "next/navigation";
import { bottlesIn, bundleKey, FREE_SHIPPING_CODE, getBundle } from "@/content/bundles";
import { getFlavor } from "@/content/flavors";
import { pages } from "@/content/pages";
import { trial } from "@/content/shop";
import { useCart, useCartReady } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const key = bundleKey("probierpaket");

/**
 * Preis, Angaben und Bestellung des Probierpakets, gleich für beide Varianten von /probieren.
 * Der Klick legt das Paket in den Warenkorb (nur einmal, auch beim zweiten Besuch), löst
 * NULLVERSAND ein und führt dorthin. `ready`: der Warenkorb ist aus dem localStorage gelesen.
 */
export function useTrialOffer() {
  const router = useRouter();
  const ready = useCartReady();
  const bundle = getBundle(key);
  if (!bundle) return null;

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

  return {
    price: formatPrice(bundle.price),
    meta: trial.meta(bottlesIn(bundle), formatPrice(bundle.price / liters)),
    order,
    ready,
  };
}
