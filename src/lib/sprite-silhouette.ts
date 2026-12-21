// Per image, one baked silhouette per colour. Keyed by the element so lookups allocate nothing.
const silhouetteCache = new WeakMap<HTMLImageElement, Map<string, HTMLCanvasElement>>();

/**
 * A flat-colour copy of an image: every opaque pixel becomes `color`, transparency is kept.
 * The canvas matches the image's size, so the same source rect (a strip cell, say) can
 * be drawn from either. Baked once per image and colour.
 *
 * @param image A loaded image (check `isImageReady` first).
 * @param color Any CSS colour.
 */
export function getSpriteSilhouette(image: HTMLImageElement, color: string): HTMLCanvasElement {
  let byColor = silhouetteCache.get(image);
  if (!byColor) {
    byColor = new Map();
    silhouetteCache.set(image, byColor);
  }

  const cached = byColor.get(color);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  byColor.set(color, canvas);
  return canvas;
}
