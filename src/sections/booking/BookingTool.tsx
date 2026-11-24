"use client";

import { scrollToTop } from "@/components/providers/SmoothScroll";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { MotifBottle } from "@/components/booking/MotifBottle";
import { FloatingBottle } from "@/components/ui/FloatingBottle";
import { Button, hoverVeil } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Heading } from "@/components/ui/Heading";
import { ArrowIcon, CheckIcon, ChevronDownIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Section } from "@/components/ui/Section";
import { fieldClass, fieldLabelClass } from "@/components/ui/TextField";
import { adFormats, booking, circulation, durations } from "@/content/advertisers";
import { flavors } from "@/content/flavors";
import { useBooking, useBookingReady } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { formatNumber, formatPrice } from "@/lib/format";
import { checkMotif, cropToFormat, formatRatio, readSize } from "@/lib/motifCheck";

const { steps, summary, stop } = booking;
/** So viele Startmonate stehen zur Wahl */
const START_MONTHS = 6;
const ACCEPT = "image/png";

type Motif = { url: string; name: string; width: number; height: number };
/** Zugeschnittene Fassung, gilt nur für das Format, für das sie geschnitten wurde */
type Cropped = { url: string; width: number; height: number; format: string };

/** Anzahl der Schritte im Buchungstool (Anzeige „1/4“) */
const STEP_COUNT = 4;

/**
 * Ein Schritt: Titel links, klein und gedämpft rechts daneben „1/4“ zur Orientierung.
 * Getrennt durch eine Linie oben, ohne große Nummer.
 */
function Step({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-t border-text py-8">
      <div className="flex items-baseline justify-between gap-4">
        <Heading level={2} size="h3">
          {title}
        </Heading>
        <span aria-hidden="true" className="text-small text-text-muted tabular-nums">
          {index}/{STEP_COUNT}
        </span>
      </div>
      {children}
    </section>
  );
}

/**
 * Buchungstool als Demo (docs/aufbau.md): Format, Sorten und Auflage, Zeitraum, Motiv, daneben
 * die Zusammenfassung der Auswahl ohne Gesamtpreis (den gibt es als Angebot). „Anfrage senden“
 * endet mit dem Hinweis auf das Hochschulprojekt.
 * Die Auswahl liegt im localStorage (Zustand, lib/booking.ts). Das Motiv wird nie hochgeladen:
 * Die Datei bleibt als Object-URL im Browser und wird beim Ersetzen und Verlassen freigegeben.
 * Motiv: Vor dem Hochladen steht die Vorgabe der Fläche (Maße, Pixel). Danach wird geprüft:
 * Seitenverhältnis (sperrt, bis man mittig zuschneidet) und Auflösung (nur Hinweis). Ein passendes
 * Motiv erscheint auf der Rückseite der Flasche (MotifBottle), die rechts groß steht.
 */
export function BookingTool() {
  const ready = useBookingReady();
  const state = useBooking();
  const [motif, setMotif] = useState<Motif | null>(null);
  const [cropped, setCropped] = useState<Cropped | null>(null);
  // Datei abgelehnt (kein PNG oder nicht lesbar): Hinweis statt stillem Ignorieren
  const [fileError, setFileError] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const [wasReset, setWasReset] = useState(false);
  const notice = useRef<HTMLDivElement>(null);
  const fileId = useId();
  const startId = useId();

  useEffect(() => {
    void useBooking.persist.rehydrate();
  }, []);

  // Object-URLs freigeben, wenn das Motiv ersetzt wird oder die Seite verlassen wird
  useEffect(() => {
    if (!motif) return;
    return () => URL.revokeObjectURL(motif.url);
  }, [motif]);
  useEffect(() => {
    if (!cropped) return;
    return () => URL.revokeObjectURL(cropped.url);
  }, [cropped]);

  useEffect(() => {
    if (!stopped) return;
    scrollToTop();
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

  // Überschrift und Lead stehen schon im Server-HTML (H1 für Suchmaschinen und KI-Crawler, die kein
  // JavaScript ausführen). Nur das Formular wartet auf die gespeicherte Auswahl. Gleiche Position
  // im Baum wie unten, damit React den Kopf beim Umschalten behält und nicht neu animiert
  if (!ready) {
    return (
      <>
        <PageHeader heading={booking.header.heading} lead={booking.header.lead} />
        <div aria-hidden="true" className="min-h-dvh" />
      </>
    );
  }

  const format = adFormats.find((item) => item.id === state.format) ?? adFormats[0];
  const chosen = flavors.filter((flavor) => state.flavors.includes(flavor.slug));
  const startLabel = months.find((month) => month.offset === state.startOffset)?.label ?? "";

  // Prüfung: Zugeschnittenes gilt als passend, sonst Seitenverhältnis und Größe des Originals.
  // Nur ein passendes Motiv kommt auf die Flasche
  const fit = cropped && motif && cropped.format === format?.id ? cropped : null;
  const check =
    motif && format
      ? fit
        ? checkMotif(fit.width, fit.height, format)
        : checkMotif(motif.width, motif.height, format)
      : null;
  const shown = check?.status === "ok" ? (fit ?? motif) : null;

  // Mobil: nach einem passenden Motiv zur Flasche springen
  const showPreview = () => {
    if (window.matchMedia("(min-width: 48rem)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    preview.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !format) return;
    if (file.type !== ACCEPT) return setFileError(steps.motif.notPng(file.name));
    const url = URL.createObjectURL(file);
    const size = await readSize(url).catch(() => null);
    if (!size) {
      URL.revokeObjectURL(url);
      return setFileError(steps.motif.unreadable);
    }
    setFileError(null);
    setCropped(null);
    setMotif({ url, name: file.name, ...size });
    if (checkMotif(size.width, size.height, format).status === "ok") showPreview();
  };

  const onCrop = async () => {
    if (!motif || !format) return;
    // Sehr große Dateien kann der Browser manchmal nicht zuschneiden: Hinweis statt Absturz
    const result = await cropToFormat(motif.url, format).catch(() => null);
    if (!result) return setFileError(steps.motif.unreadable);
    setCropped({ ...result, format: format.id });
    showPreview();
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
                  setCropped(null);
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
    [
      summary.rows.motif,
      motif ? (fit ? `${motif.name} · ${steps.motif.cropped}` : motif.name) : summary.motifMissing,
    ],
  ] as const;

  return (
    <>
      <PageHeader heading={booking.header.heading} lead={booking.header.lead} />
      <Section flush className="pb-section">
        {/* Links die Schritte (Format, Motiv, Sorten, Zeitraum) und darunter die Zusammenfassung.
            Rechts (ab md) die Flasche mit dem Motiv, mobil steht sie im Schritt „Motiv“ */}
        <div className="grid grid-cols-1 gap-section md:grid-cols-12 md:gap-x-gutter">
          <div className="flex flex-col md:col-span-6">
            <div className="flex flex-col border-b border-text">
              <Step index={1} title={steps.format.title}>
                <fieldset className="flex flex-col">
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
              <Step index={2} title={steps.motif.title}>
                {/* Vorgabe vor dem Hochladen: Skizze der Rückseite, gewählte Fläche hervorgehoben */}
                {format && (
                  <div className="flex items-center gap-5">
                    <span
                      aria-hidden="true"
                      className="relative block aspect-(--motif-sketch-ratio) w-(--motif-sketch-width) shrink-0 overflow-hidden rounded-sm border border-text"
                    >
                      <span
                        className={cn(
                          "absolute inset-x-0 top-0 origin-top bg-accent transition-[scale] duration-(--dur-base) ease-out motion-reduce:transition-none",
                          "h-full",
                          format.id === "half" ? "scale-y-(--motif-sketch-half)" : "scale-y-100",
                        )}
                      />
                    </span>
                    <div className="flex flex-col gap-1">
                      <p className="text-body font-bold">{steps.motif.specHeading}</p>
                      <p className="text-small text-text-muted tabular-nums">
                        {format.title}:{" "}
                        {steps.motif.spec(format.mm, format.px.width, format.px.height)}
                      </p>
                    </div>
                  </div>
                )}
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
                      onChange={(event) => void onFile(event)}
                      className="sr-only"
                    />
                  </label>
                  {motif && (
                    <button
                      type="button"
                      onClick={() => {
                        setMotif(null);
                        setCropped(null);
                      }}
                      className="inline-flex min-h-11 items-center text-small text-text-muted underline decoration-1 underline-offset-4 transition-opacity duration-(--dur-fast) hover:opacity-60"
                    >
                      {steps.motif.remove}
                    </button>
                  )}
                </div>
                {!motif && <p className="text-small text-text-muted">{steps.motif.later}</p>}
                {/* Ergebnis der Prüfung */}
                <div aria-live="polite" className="flex flex-col items-start gap-4 empty:hidden">
                  {fileError && <p className="max-w-prose text-body font-medium">{fileError}</p>}
                  {check?.status === "ratio" && (
                    <>
                      <p className="max-w-prose text-body font-medium">
                        {steps.motif.ratio(formatRatio(check.got), formatRatio(check.need))}
                      </p>
                      <Button variant="secondary" onClick={() => void onCrop()}>
                        {steps.motif.crop}
                      </Button>
                    </>
                  )}
                  {check?.status === "ok" && shown && (
                    <>
                      <p className="inline-flex items-center gap-2 text-body font-medium tabular-nums">
                        <CheckIcon className="size-5" />
                        {steps.motif.ok(shown.width, shown.height)}
                      </p>
                      {check.small && format && (
                        <p className="max-w-prose text-small text-text-muted tabular-nums">
                          {steps.motif.small(
                            shown.width,
                            shown.height,
                            format.px.width,
                            format.px.height,
                          )}
                        </p>
                      )}
                    </>
                  )}
                </div>
                {/* Mobil: Vorschau direkt hier, unter dem Hochladen */}
                <div ref={preview} className="flex flex-col items-center gap-3 md:hidden">
                  {format && (
                    <FloatingBottle>
                      <MotifBottle
                        format={format}
                        motifUrl={shown?.url ?? null}
                        alt={summary.previewAlt(motif?.name ?? "")}
                        emptyLabel={`${summary.previewEmpty} · ${format.mm}`}
                        className="h-(--booking-bottle-height)"
                      />
                    </FloatingBottle>
                  )}
                  <p className="text-center text-small text-text-muted">{summary.previewNote}</p>
                </div>
              </Step>
              <Step index={3} title={steps.flavors.title}>
                <fieldset className="flex flex-col">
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
              <Step index={4} title={steps.period.title}>
                <label htmlFor={startId} className="flex flex-col sm:max-w-(--buy-card-width)">
                  <span className={fieldLabelClass}>{steps.period.startLabel}</span>
                  {/* Ohne Browser-Stil (Safari rundet sonst die Ecken), eigener Pfeil rechts */}
                  <span className="relative">
                    <select
                      id={startId}
                      value={state.startOffset}
                      onChange={(event) => state.setStartOffset(Number(event.target.value))}
                      className={cn(fieldClass, "cursor-pointer appearance-none pr-8")}
                    >
                      {months.map((month) => (
                        <option key={month.offset} value={month.offset}>
                          {month.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2" />
                  </span>
                </label>
                <fieldset className="flex flex-col">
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
            </div>
            <section
              aria-labelledby="booking-summary"
              className="flex flex-col gap-stack pt-section"
            >
              <Heading level={2} size="h3" id="booking-summary">
                {summary.heading}
              </Heading>
              <dl className="flex flex-col">
                {rows.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-2">
                    <dt className="shrink-0 text-body text-text-muted">{label}</dt>
                    <dd className="min-w-0 truncate text-right text-body">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="max-w-prose text-small text-text-muted">{summary.disclaimer}</p>
              <Button
                onClick={() => setStopped(true)}
                disabled={chosen.length === 0}
                className="w-full sm:w-auto sm:self-start"
              >
                {summary.cta}
                <ArrowIcon />
              </Button>
            </section>
          </div>

          {/* Desktop: Flasche mit dem Motiv steht rechts mittig im Bild und begleitet alle Schritte */}
          <aside
            aria-label={summary.previewNote}
            className="hidden md:sticky md:top-(--booking-preview-top) md:col-span-5 md:col-start-8 md:flex md:flex-col md:items-center md:gap-3 md:self-start"
          >
            {format && (
              <FloatingBottle>
                <MotifBottle
                  format={format}
                  motifUrl={shown?.url ?? null}
                  alt={summary.previewAlt(motif?.name ?? "")}
                  emptyLabel={`${summary.previewEmpty} · ${format.mm}`}
                  className="h-(--booking-bottle-height)"
                />
              </FloatingBottle>
            )}
            <p className="text-center text-small text-text-muted">{summary.previewNote}</p>
          </aside>
        </div>
      </Section>
    </>
  );
}
