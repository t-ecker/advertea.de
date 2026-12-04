"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { fieldClass, fieldLabelClass } from "@/components/ui/TextField";
import { FREE_SHIPPING_CODE, isFreeShippingCode } from "@/content/bundles";
import { cart } from "@/content/shop";
import { useCart } from "@/lib/cart";

const { promo: copy } = cart.summary;

/**
 * Rabattcode unter der Summe (Demo, nur localStorage). Nur der Code aus content/bundles.ts gilt,
 * er macht den Versand kostenlos. Eingelöst steht statt des Felds eine Zeile zum Entfernen.
 */
export function PromoCode() {
  const promoCode = useCart((state) => state.promoCode);
  const setPromoCode = useCart((state) => state.setPromoCode);
  const [value, setValue] = useState("");
  const [invalid, setInvalid] = useState(false);
  const id = useId();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isFreeShippingCode(value)) {
      setPromoCode(FREE_SHIPPING_CODE);
      setValue("");
      setInvalid(false);
    } else setInvalid(true);
  };

  if (isFreeShippingCode(promoCode)) {
    return (
      <div className="flex items-baseline justify-between gap-4">
        <p aria-live="polite" className="text-body font-medium">
          {copy.applied(FREE_SHIPPING_CODE)}
        </p>
        <button
          type="button"
          onClick={() => setPromoCode(null)}
          className="inline-flex min-h-11 items-center text-small text-text-muted underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-60"
        >
          {copy.remove}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col">
      <label htmlFor={id} className={fieldLabelClass}>
        {copy.label}
      </label>
      <div className="flex items-end gap-4">
        <input
          id={id}
          name="promo"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setInvalid(false);
          }}
          placeholder={copy.placeholder}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          className={fieldClass}
        />
        <Button type="submit" variant="secondary" disabled={value.trim() === ""}>
          {copy.apply}
        </Button>
      </div>
      <p id={`${id}-error`} aria-live="polite" className="min-h-6 pt-2 text-small text-text-muted">
        {invalid ? copy.invalid : ""}
      </p>
    </form>
  );
}
