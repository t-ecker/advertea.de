const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const integer = new Intl.NumberFormat("de-DE");

/** 0.99 → „0,99 €“ */
export function formatPrice(value: number): string {
  return euro.format(value);
}

/** 10000 → „10.000“ */
export function formatNumber(value: number): string {
  return integer.format(value);
}
