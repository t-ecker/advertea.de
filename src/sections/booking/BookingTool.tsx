"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { BottleStill } from "@/components/ui/BottleStill";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { TweenNumber } from "@/components/ui/TweenNumber";
import { Button, hoverVeil } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Section } from "@/components/ui/Section";
import { figureClass } from "@/components/ui/Stat";
import { fieldClass, fieldLabelClass } from "@/components/ui/TextField";
import { adFormats, booking, circulation, durations } from "@/content/advertisers";
import { flavors } from "@/content/flavors";
import { useBooking, useBookingReady } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { formatNumber, formatPrice } from "@/lib/format";

const { steps, summary, stop } = booking;
const AD_SLUG = flavors[0]?.slug ?? "";
/** So viele Startmonate stehen zur Wahl */
const START_MONTHS = 6;
const ACCEPT = "image/png,image/jpeg,image/webp";

type Motif = { url: string; name: string };

function Step({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-4 gap-y-6 border-t border-text py-8 sm:grid-cols-[auto_1fr]">
      <span aria-hidden="true" className="w-8 text-h3 font-bold tabular-nums">
        {index}
      </span>
      <div className="flex min-w-0 flex-col gap-6">
        <Heading level={2} size="h3">
          {title}
        </Heading>
        {children}
      </div>
    </section>
  );
}

/**
 * Buchungstool als Demo (docs/aufbau.md): Format, Sorten und Auflage, Zeitraum, Motiv, daneben
 * die Zusammenfassung mit berechnetem Preis. „Kampagne anfragen“ endet mit dem Hinweis auf das
 * Hochschulprojekt.
 * Die Auswahl liegt im localStorage (Zustand, lib/booking.ts). Das Motiv wird nie hochgeladen:
 * Die Datei bleibt als Object-URL im Browser und wird beim Ersetzen und Verlassen freigegeben.
 * Vorschau: flach im Seitenverhältnis der Werbefläche neben der Flasche, nicht auf das Glas
 * montiert (Maße der Werbefläche sind offen).
 */
export function BookingTool() {
  const ready = useBookingReady();
  const state = useBooking();
  const [motif, setMotif] = useState<Motif | null>(null);
  const [stopped, setStopped] = useState(false);
  const [wasReset, setWasReset] = useState(false);
  const notice = useRef<HTMLDivElement>(null);
  const fileId = useId();
  const startId = useId();

  useEffect(() => {
    void useBooking.persist.rehydrate();
  }, []);

  // Object-URL freigeben, wenn das Motiv ersetzt wird oder die Seite verlassen wird
  useEffect(() => {
    if (!motif) return;
    return () => URL.revokeObjectURL(motif.url);
  }, [motif]);

  useEffect(() => {
    if (!stopped) return;
    window.scrollTo({ top: 0 });
    notice.current
      ?.querySelector<HTMLElement>("[data-demo-notice]")
      ?.focus({ preventScroll: true });
  }, [stopped]);

  // Startmonate ab dem nächsten Monat (erst im Browser, die Seite wartet auf `ready`)
  const months = useMemo(() => {
    if (!ready) return [];
    const now = new Date();
    const format = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" });
    return Array.from({ length: START_MONTHS }, (_, i) => ({
      offset: i + 1,
      label: format.format(new Date(now.getFullYear(), now.getMonth() + i + 1, 1)),
    }));
  }, [ready]);

  if (!ready) return <div aria-hidden="true" className="min-h-dvh" />;

  const format = adFormats.find((item) => item.id === state.format) ?? adFormats[0];
  const chosen = flavors.filter((flavor) => state.flavors.includes(flavor.slug));
  const total = (format?.price ?? 0) * state.quantity;
  const startLabel = months.find((month) => month.offset === state.startOffset)?.label ?? "";

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    setMotif({ url: URL.createObjectURL(file), name: file.name });
  };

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
              <Button
                variant="secondary"
                disabled={wasReset}
                onClick={() => {
                  state.reset();
                  setMotif(null);
                  setWasReset(true);
                }}
              >
                <span aria-live="polite">{wasReset ? stop.resetDone : stop.reset}</span>
              </Button>
            </div>
          </DemoNotice>
        </div>
      </Section>
    );
  }

  const rows = [
    [summary.rows.format, format?.title ?? ""],
    [
      summary.rows.flavors,
      chosen.length ? chosen.map((flavor) => flavor.name).join(", ") : summary.flavorsMissing,
    ],
    [summary.rows.quantity, summary.bottles(formatNumber(state.quantity))],
    [summary.rows.period, summary.period(startLabel, state.weeks)],
    [summary.rows.motif, motif?.name ?? summary.motifMissing],
  ] as const;

  return (
    <>
      <PageHeader heading={booking.header.heading} lead={booking.header.lead} />
      <Section flush className="pb-section">
        <div className="grid gap-section md:grid-cols-12 md:gap-x-gutter">
          <div className="flex flex-col border-b border-text md:col-span-7">
            <Step index={1} title={steps.format.title}>
              <fieldset className="flex flex-col border-b border-border">
                <legend className="sr-only">{steps.format.title}</legend>
                {adFormats.map((item) => (
                  <Choice
                    key={item.id}
                    type="radio"
                    name="format"
                    value={item.id}
                    checked={state.format === item.id}
                    onChange={() => state.setFormat(item.id)}
                    title={item.title}
                    text={item.text}
                    aside={
                      <span className="flex flex-col items-end">
                        {formatPrice(item.price)}
                        <span className="text-small font-regular text-text-muted">
                          {steps.format.priceUnit}
                        </span>
                      </span>
                    }
                  />
                ))}
              </fieldset>
            </Step>

            <Step index={2} title={steps.flavors.title}>
              <fieldset className="flex flex-col border-b border-border">
                <legend className="pb-3 text-small text-text-muted">
                  {steps.flavors.flavorsLegend}
                </legend>
                {flavors.map((flavor) => (
                  <Choice
                    key={flavor.slug}
                    type="checkbox"
                    name="flavors"
                    value={flavor.slug}
                    checked={state.flavors.includes(flavor.slug)}
                    onChange={() => state.toggleFlavor(flavor.slug)}
                    title={flavor.name}
                    aside={
                      <span
                        aria-hidden="true"
                        className="block size-3 rounded-full"
                        style={{ backgroundColor: `var(${flavor.colorToken})` }}
                      />
                    }
                  />
                ))}
              </fieldset>
              <p aria-live="polite" className="text-small font-medium empty:hidden">
                {chosen.length === 0 ? steps.flavors.none : null}
              </p>
              <div className="flex flex-col gap-3">
                <p className="text-small text-text-muted">{steps.flavors.quantityLabel}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <QuantityStepper
                    value={state.quantity}
                    onChange={state.setQuantity}
                    min={circulation.min}
                    max={circulation.max}
                    step={circulation.step}
                    labels={steps.flavors.quantity}
                    format={formatNumber}
                    className="[&_output]:min-w-24"
                  />
                  {chosen.length > 1 && (
                    <p className="text-small text-text-muted tabular-nums">
                      {steps.flavors.perFlavor(
                        formatNumber(Math.round(state.quantity / chosen.length)),
                      )}
                    </p>
                  )}
                </div>
              </div>
            </Step>

            <Step index={3} title={steps.period.title}>
              <label htmlFor={startId} className="flex flex-col sm:max-w-(--buy-card-width)">
                <span className={fieldLabelClass}>{steps.period.startLabel}</span>
                <select
                  id={startId}
                  value={state.startOffset}
                  onChange={(event) => state.setStartOffset(Number(event.target.value))}
                  className={cn(fieldClass, "cursor-pointer")}
                >
                  {months.map((month) => (
                    <option key={month.offset} value={month.offset}>
                      {month.label}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset className="flex flex-col border-b border-border">
                <legend className="pb-3 text-small text-text-muted">
                  {steps.period.durationLegend}
                </legend>
                {durations.map((weeks) => (
                  <Choice
                    key={weeks}
                    type="radio"
                    name="weeks"
                    value={String(weeks)}
                    checked={state.weeks === weeks}
                    onChange={() => state.setWeeks(weeks)}
                    title={steps.period.weeks(weeks)}
                  />
                ))}
              </fieldset>
            </Step>

            <Step index={4} title={steps.motif.title}>
              <p className="max-w-prose text-body text-text-muted">{steps.motif.text}</p>
              <div className="flex flex-wrap items-center gap-4">
                <label
                  htmlFor={fileId}
                  className={cn(
                    hoverVeil,
                    "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-pill border border-border bg-surface px-6 text-body font-medium transition-[scale] duration-(--dur-fast) ease-out select-none active:scale-(--press-scale) has-focus-visible:outline has-focus-visible:outline-(length:--focus-width) has-focus-visible:outline-offset-(--focus-offset) has-focus-visible:outline-text",
                  )}
                >
                  {motif ? steps.motif.replace : steps.motif.choose}
                  <input
                    id={fileId}
                    type="file"
                    accept={ACCEPT}
                    onChange={onFile}
                    className="sr-only"
                  />
                </label>
                {motif && (
                  <button
                    type="button"
                    onClick={() => setMotif(null)}
                    className="inline-flex min-h-11 items-center text-small text-text-muted underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-60"
                  >
                    {steps.motif.remove}
                  </button>
                )}
              </div>
              {!motif && <p className="text-small text-text-muted">{steps.motif.later}</p>}
            </Step>
          </div>

          <aside
            aria-labelledby="booking-summary"
            className="flex flex-col gap-stack self-start md:sticky md:top-24 md:col-span-4 md:col-start-9"
          >
            <Heading level={2} size="h3" id="booking-summary">
              {summary.heading}
            </Heading>

            <div className="flex flex-col gap-3">
              <div className="flex items-end gap-5">
                <FloatingBottle className="shrink-0">
                  <BottleStill
                    kind="ad"
                    slug={AD_SLUG}
                    alt=""
                    sizes="24rem"
                    className="h-[calc(var(--bottle-row-height)*3)]"
                  />
                </FloatingBottle>
                <div
                  className={cn(
                    "relative w-(--booking-preview-width) max-w-full overflow-hidden rounded-sm bg-photo-placeholder",
                    state.format === "full"
                      ? "aspect-(--booking-motif-ratio-full)"
                      : "aspect-(--booking-motif-ratio-half)",
                  )}
                >
                  {motif ? (
                    // Object-URL aus dem Browser: next/image kann sie nicht optimieren
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={motif.url}
                      src={motif.url}
                      alt={summary.previewAlt(motif.name)}
                      className="absolute inset-0 size-full object-cover motion-safe:animate-rise"
                    />
                  ) : (
                    <p className="absolute inset-0 grid place-items-center p-3 text-center text-small text-on-photo-muted">
                      {summary.previewEmpty}
                    </p>
                  )}
                </div>
              </div>
              <p className="text-small text-text-muted">{summary.previewNote}</p>
            </div>

            <dl className="flex flex-col">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-t border-border py-3"
                >
                  <dt className="shrink-0 text-body text-text-muted">{label}</dt>
                  <dd className="min-w-0 truncate text-right text-body">{value}</dd>
                </div>
              ))}
              <div className="flex flex-col gap-1 border-t border-text py-4">
                <dt className="text-body font-bold">{summary.total}</dt>
                <dd aria-live="polite" className={figureClass}>
                  <span className="sr-only">{formatPrice(total)}</span>
                  <span aria-hidden="true">
                    <TweenNumber value={total} format={formatPrice} />
                  </span>
                </dd>
                <dd className="text-small text-text-muted">{summary.totalNote}</dd>
              </div>
            </dl>

            <Button
              onClick={() => setStopped(true)}
              disabled={chosen.length === 0}
              className="w-full sm:w-auto sm:self-start"
            >
              {summary.cta}
              <ArrowIcon />
            </Button>
          </aside>
        </div>
      </Section>
    </>
  );
}
