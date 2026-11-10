/** Zeichnet ein Bild mittig und vollständig sichtbar (object-fit: contain). */
export function drawContain(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource & { naturalWidth: number; naturalHeight: number },
  alpha = 1,
) {
  const { width, height } = ctx.canvas;
  if (!img.naturalWidth || !img.naturalHeight || alpha <= 0) return;
  const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.globalAlpha = Math.min(alpha, 1);
  ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
  ctx.globalAlpha = 1;
}

/** Hält die Canvas-Auflösung passend zu Größe und Pixeldichte (max. 2x). */
export function observeCanvasSize(canvas: HTMLCanvasElement, onResize: () => void): () => void {
  const observer = new ResizeObserver(([entry]) => {
    if (!entry) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const box = entry.contentBoxSize[0];
    canvas.width = Math.round((box?.inlineSize ?? entry.contentRect.width) * dpr);
    canvas.height = Math.round((box?.blockSize ?? entry.contentRect.height) * dpr);
    onResize();
  });
  observer.observe(canvas);
  return () => observer.disconnect();
}
