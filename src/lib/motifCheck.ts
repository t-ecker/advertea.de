import type { AdFormat } from "@/content/advertisers";

/** So weit darf das Seitenverhältnis des Motivs von der Fläche abweichen */
const RATIO_TOLERANCE = 0.03;

export type MotifCheck =
  { status: "ok"; small: boolean } | { status: "ratio"; got: number; need: number };

/** Seitenverhältnis als „1,09 : 1“ */
export const formatRatio = (ratio: number) =>
  `${ratio.toLocaleString("de-DE", { maximumFractionDigits: 2 })} : 1`;

/** Prüft ein Motiv gegen die Fläche: Seitenverhältnis (sperrt) und Auflösung (nur Hinweis) */
export function checkMotif(width: number, height: number, format: AdFormat): MotifCheck {
  const need = format.px.width / format.px.height;
  const got = width / height;
  if (Math.abs(got - need) / need > RATIO_TOLERANCE) return { status: "ratio", got, need };
  return { status: "ok", small: width < format.px.width || height < format.px.height };
}

/** Bildgröße einer Object-URL lesen */
export function readSize(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = reject;
    img.src = url;
  });
}

/** Mittig auf das Seitenverhältnis der Fläche zuschneiden. Ergebnis als neue Object-URL */
export async function cropToFormat(
  url: string,
  format: AdFormat,
): Promise<{ url: string; width: number; height: number }> {
  const img = new Image();
  img.src = url;
  await img.decode();
  const need = format.px.width / format.px.height;
  const src = { w: img.naturalWidth, h: img.naturalHeight };
  const w = src.w / src.h > need ? Math.round(src.h * need) : src.w;
  const h = src.w / src.h > need ? src.h : Math.round(src.w / need);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")?.drawImage(img, (src.w - w) / 2, (src.h - h) / 2, w, h, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("crop failed");
  return { url: URL.createObjectURL(blob), width: w, height: h };
}
