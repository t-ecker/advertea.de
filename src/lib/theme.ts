/**
 * Theme-Schalter für Phase 2 (siehe docs/design.md).
 * Neue Richtung: Datei in src/styles/themes/ anlegen und den Namen hier eintragen.
 */
export const themes = [] as const satisfies readonly string[];

/** Nur außerhalb der Produktion (Vercel-Previews, lokal). */
export const isThemeSwitchEnabled = process.env.VERCEL_ENV !== "production";

/**
 * Läuft vor dem ersten Paint. Liest ?theme=<name>, merkt es sich für die Sitzung
 * und setzt data-theme am <html>. ?theme=default setzt zurück.
 */
export function themeScript(allowed: readonly string[]): string {
  return `(function(){try{var a=${JSON.stringify(allowed)},k="advertea-theme",p=new URLSearchParams(location.search).get("theme"),s=sessionStorage;if(p!==null){if(a.indexOf(p)>-1){s.setItem(k,p)}else{s.removeItem(k)}}var t=s.getItem(k);if(t&&a.indexOf(t)>-1){document.documentElement.dataset.theme=t}}catch(e){}})();`;
}
