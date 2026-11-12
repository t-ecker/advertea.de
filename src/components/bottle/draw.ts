type Drawable = CanvasImageSource & { naturalWidth: number; naturalHeight: number };

/** Anzahl versetzter Kopien für die Bewegungsunschärfe */
const BLUR_SAMPLES = 12;

/**
 * Zeichnet ein Bild mittig und vollständig sichtbar (object-fit: contain).
 * `blur` (Canvas-Pixel) erzeugt horizontale Bewegungsunschärfe: Das Bild wird mehrfach
 * versetzt gezeichnet und gemittelt.
 */
export function drawContain(ctx: CanvasRenderingContext2D, img: Drawable, alpha = 1, blur = 0) {
  const { width, height } = ctx.canvas;
  if (!img.naturalWidth || !img.naturalHeight || alpha <= 0) return;
  const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = (width - w) / 2;
  const y = (height - h) / 2;
  const a = Math.min(alpha, 1);

  if (blur < 1) {
    ctx.globalAlpha = a;
    ctx.drawImage(img, x, y, w, h);
  } else {
    // Gleichgewichteter Mittelwert: Kopie i bekommt Deckkraft 1 / (i + 1)
    for (let i = 0; i < BLUR_SAMPLES; i++) {
      const offset = (i / (BLUR_SAMPLES - 1) - 0.5) * blur;
      ctx.globalAlpha = a / (i + 1);
      ctx.drawImage(img, x + offset, y, w, h);
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Hält die Canvas-Auflösung passend zu Größe und Pixeldichte (max. 2x).
 * `resolution`: zusätzlicher Faktor, wenn das Canvas per CSS hochskaliert wird (Pose-Scale).
 */
/**
 * Höchstens so viele Canvas-Pixel pro CSS-Pixel (Bildschirmdichte × resolution). Mehr Pixel, als
 * die HD-Standbilder (2160 px breit) in der Bühne hergeben, kosten nur Speicher
 */
const MAX_CANVAS_DENSITY = 3.5;

/** Canvas-Pixel pro CSS-Pixel für eine Auflösung (siehe observeCanvasSize) */
export function canvasDensity(resolution = 1): number {
  return Math.min(Math.min(window.devicePixelRatio, 2) * resolution, MAX_CANVAS_DENSITY);
}

export function observeCanvasSize(
  canvas: HTMLCanvasElement,
  onResize: () => void,
  resolution = 1,
): () => void {
  const observer = new ResizeObserver(([entry]) => {
    if (!entry) return;
    const dpr = canvasDensity(resolution);
    const box = entry.contentBoxSize[0];
    canvas.width = Math.round((box?.inlineSize ?? entry.contentRect.width) * dpr);
    canvas.height = Math.round((box?.blockSize ?? entry.contentRect.height) * dpr);
    onResize();
  });
  observer.observe(canvas);
  return () => observer.disconnect();
}
