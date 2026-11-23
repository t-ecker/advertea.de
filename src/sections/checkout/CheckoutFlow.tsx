"use client";

import { scrollToTop } from "@/components/providers/SmoothScroll";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { TextField } from "@/components/ui/TextField";
import { packsLabel } from "@/content/bundles";
import { cart, checkout } from "@/content/shop";
import { useCart, useCartReady } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { useCartLines } from "@/lib/useCartLines";

const { steps, summary, stop } = checkout;
const STEP_KEYS = ["address", "shipping", "payment"] as const;
type AddressField = keyof typeof steps.address.fields;

const EMPTY_ADDRESS: Record<AddressField, string> = {
  firstName: "",
  lastName: "",
  email: "",
  street: "",
  zip: "",
  city: "",
};

const AUTOCOMPLETE: Record<AddressField, string> = {
  firstName: "given-name",
  lastName: "family-name",
  email: "email",
  street: "street-address",
  zip: "postal-code",
  city: "address-level2",
};

type StepProps = {
  index: number;
  current: number;
  title: string;
  /** Kurzfassung, wenn der Schritt erledigt ist */
  done: string;
  onEdit: () => void;
  onSubmit: () => void;
  submitLabel: string;
  children: ReactNode;
};

/**
 * Ein Schritt: Linie oben, Nummer und Titel. Offen nur der aktuelle, erledigte als eine Zeile.
 * Die Linie zeichnet sich von links, wenn der Schritt drankommt (Fortschritt). Reduced Motion: steht.
 */
function Step({ index, current, title, done, onEdit, onSubmit, submitLabel, children }: StepProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const isOpen = index === current;
  const isDone = index < current;
  const wasOpen = useRef(isOpen);

  // Fokus auf den neuen Schritt, damit Tastatur und Screenreader folgen
  useEffect(() => {
    if (isOpen && !wasOpen.current) heading.current?.focus({ preventScroll: true });
    wasOpen.current = isOpen;
  }, [isOpen]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section aria-label={checkout.stepLabel(index + 1, STEP_KEYS.length)} className="relative py-6">
      {/* Fortschritt: Haarlinie immer, Tinten-Linie zeichnet sich, sobald der Schritt dran ist */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-border" />
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-px origin-left bg-text transition-transform duration-(--dur-rule) ease-out motion-reduce:transition-none",
          isOpen || isDone ? "scale-x-100" : "scale-x-0",
          isDone && "bg-text-muted",
        )}
      />
      <div className="flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className={cn(
            "w-8 shrink-0 text-h3 font-bold tabular-nums",
            !isOpen && "text-text-muted",
          )}
        >
          {index + 1}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Heading
            ref={heading}
            level={2}
            size="h3"
            tabIndex={-1}
            className={cn("outline-none", !isOpen && !isDone && "text-text-muted")}
          >
            {title}
          </Heading>
          {isDone && <p className="truncate text-small text-text-muted">{done}</p>}
        </div>
        {isDone && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex min-h-11 shrink-0 items-center text-small font-medium underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-60"
          >
            {checkout.edit}
          </button>
        )}
      </div>
      {isOpen && (
        <form
          onSubmit={submit}
          className="flex flex-col items-start gap-stack pt-6 pl-0 motion-safe:animate-rise sm:pl-12"
        >
          {children}
          <Button type="submit">
            {submitLabel}
            <ArrowIcon />
          </Button>
        </form>
      )}
    </section>
  );
}

/**
 * Checkout als Demo (docs/aufbau.md): Adresse, Versand, Zahlungsart. Nach der Zahlungsauswahl
 * bricht der Ablauf mit dem Hinweis auf das Hochschulprojekt ab.
 * Alle Eingaben liegen nur im Zustand dieser Komponente: Sie werden nicht gesendet und nicht
 * gespeichert, auch nicht im localStorage. Beim Verlassen der Seite sind sie weg.
 */
export function CheckoutFlow() {
  const ready = useCartReady();
  const clear = useCart((state) => state.clear);
  const {
    lines,
    total: standardTotal,
    discount,
    packsUsed,
    shipping: standardShipping,
  } = useCartLines();
  const [step, setStep] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [address, setAddress] = useState(EMPTY_ADDRESS);
  const [shipping, setShipping] = useState<string>(steps.shipping.options[0].value);
  // Abholen im Laden kostet keinen Versand
  const shippingCost = shipping === "pickup" ? 0 : standardShipping;
  const total = standardTotal - standardShipping + shippingCost;
  const [payment, setPayment] = useState<string>(steps.payment.options[0].value);
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stopped) return;
    scrollToTop();
    notice.current
      ?.querySelector<HTMLElement>("[data-demo-notice]")
      ?.focus({ preventScroll: true });
  }, [stopped]);

  if (!ready) return <div aria-hidden="true" className="min-h-dvh" />;

  if (stopped) {
    return (
      <Section className="pt-page-top">
        <div ref={notice}>
          <DemoNotice heading={stop.heading} text={stop.text} points={stop.points}>
            <div className="flex flex-wrap items-center gap-4">
              <Button href={stop.cta.href}>
                {stop.cta.label}
                <ArrowIcon />
              </Button>
              {lines.length > 0 && (
                <Button variant="secondary" onClick={clear}>
                  {stop.clear}
                </Button>
              )}
            </div>
          </DemoNotice>
        </div>
      </Section>
    );
  }

  if (lines.length === 0) {
    return (
      <PageHeader
        heading={checkout.empty.heading}
        lead={checkout.empty.lead}
        className="min-h-(--empty-min-height)"
      >
        <Button href={checkout.empty.cta.href}>
          {checkout.empty.cta.label}
          <ArrowIcon />
        </Button>
      </PageHeader>
    );
  }

  const field = (
    key: AddressField,
    props: { type?: string; inputMode?: "numeric"; className?: string } = {},
  ) => (
    <TextField
      key={key}
      name={key}
      label={steps.address.fields[key]}
      value={address[key]}
      onChange={(event) => setAddress((prev) => ({ ...prev, [key]: event.target.value }))}
      autoComplete={AUTOCOMPLETE[key]}
      required
      {...props}
    />
  );

  const title = (options: readonly { value: string; title: string }[], value: string) =>
    options.find((option) => option.value === value)?.title ?? "";

  return (
    <>
      <PageHeader heading={checkout.heading} lead={checkout.lead} />
      <Section flush className="pb-section">
        <div className="grid gap-section md:grid-cols-12 md:gap-x-gutter">
          <div className="flex flex-col border-b border-border md:col-span-7">
            <Step
              index={0}
              current={step}
              title={steps.address.title}
              done={`${address.firstName} ${address.lastName}, ${address.zip} ${address.city}`}
              onEdit={() => setStep(0)}
              onSubmit={() => setStep(1)}
              submitLabel={checkout.next}
            >
              <div className="grid w-full grid-cols-2 gap-x-gutter gap-y-6">
                {field("firstName", { className: "col-span-2 sm:col-span-1" })}
                {field("lastName", { className: "col-span-2 sm:col-span-1" })}
                {field("email", { type: "email", className: "col-span-2" })}
                {field("street", { className: "col-span-2" })}
                {field("zip", { inputMode: "numeric", className: "col-span-1" })}
                {field("city", { className: "col-span-1" })}
              </div>
            </Step>

            <Step
              index={1}
              current={step}
              title={steps.shipping.title}
              done={title(steps.shipping.options, shipping)}
              onEdit={() => setStep(1)}
              onSubmit={() => setStep(2)}
              submitLabel={checkout.next}
            >
              <fieldset className="flex w-full flex-col border-b border-border">
                <legend className="sr-only">{steps.shipping.title}</legend>
                {steps.shipping.options.map((option) => (
                  <Choice
                    key={option.value}
                    type="radio"
                    name="shipping"
                    value={option.value}
                    checked={shipping === option.value}
                    onChange={() => setShipping(option.value)}
                    title={option.title}
                    text={option.text}
                    aside={
                      <span className="text-small font-regular text-text-muted tabular-nums">
                        {option.value === "pickup" || standardShipping === 0
                          ? steps.shipping.free
                          : formatPrice(standardShipping)}
                      </span>
                    }
                  />
                ))}
              </fieldset>
            </Step>

            <Step
              index={2}
              current={step}
              title={steps.payment.title}
              done={title(steps.payment.options, payment)}
              onEdit={() => setStep(2)}
              onSubmit={() => setStopped(true)}
              submitLabel={steps.payment.submit}
            >
              <fieldset className="flex w-full flex-col border-b border-border">
                <legend className="sr-only">{steps.payment.title}</legend>
                {steps.payment.options.map((option) => (
                  <Choice
                    key={option.value}
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={payment === option.value}
                    onChange={() => setPayment(option.value)}
                    title={option.title}
                  />
                ))}
              </fieldset>
            </Step>
          </div>

          <aside
            aria-labelledby="checkout-summary"
            className="flex flex-col gap-6 self-start md:sticky md:top-24 md:col-span-4 md:col-start-9"
          >
            <Heading level={2} size="h3" id="checkout-summary">
              {summary.heading}
            </Heading>
            <ul className="flex flex-col">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="flex items-baseline justify-between gap-4 border-t border-border py-3"
                >
                  <span className="text-body">
                    <span className="font-bold tabular-nums">{line.quantity} ×</span> {line.name}
                  </span>
                  <span className="text-body tabular-nums">{formatPrice(line.total)}</span>
                </li>
              ))}
              {discount > 0 && (
                <li className="flex items-baseline justify-between gap-4 border-t border-border py-3">
                  <span className="text-body">{cart.summary.discount(packsLabel(packsUsed))}</span>
                  <span className="text-body tabular-nums">
                    {cart.summary.discountValue(formatPrice(discount))}
                  </span>
                </li>
              )}
              <li className="flex items-baseline justify-between gap-4 border-t border-border py-3">
                <span className="text-body">{cart.summary.shipping}</span>
                <span className="text-body tabular-nums">
                  {shippingCost > 0 ? formatPrice(shippingCost) : cart.summary.shippingFree}
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 border-t border-text py-4">
                <span className="text-body font-bold">{summary.total}</span>
                <span className={figureClass}>{formatPrice(total)}</span>
              </li>
            </ul>
            <Link
              href={summary.edit.href}
              className="inline-flex min-h-11 items-center self-start text-body font-medium underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-70"
            >
              {summary.edit.label}
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
