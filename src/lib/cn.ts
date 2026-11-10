/** Verbindet Klassennamen und lässt leere Werte weg. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
