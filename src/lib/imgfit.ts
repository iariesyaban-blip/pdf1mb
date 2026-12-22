// Encode a picture to JPG, WebP or PNG, lowering quality and then resolution
// until it fits a size limit. Used by HEIC to JPG and Compress image.
import { canvasToBlob, tick } from './common';

const MAX_AREA = 16_000_000;

export type OutType = 'image/jpeg' | 'image/webp' | 'image/png';

export interface FitOptions {
  type: OutType;
  /** Size limit in bytes (0 = no limit, just encode at high quality). */
  maxBytes: number;
  /** Part of the source to draw (default: all of it). */
  crop?: { sx: number; sy: number; sw: number; sh: number };
  /** Largest side allowed, to stay inside browser canvas limits. */
  maxSide?: number;
}

export interface FitResult { blob: Blob; width: number; height: number; fits: boolean }

/** Does this browser really write WebP from a canvas? (Older Safari silently writes PNG.) */
let webpOk: Promise<boolean> | null = null;
export function canEncodeWebp(): Promise<boolean> {
  if (!webpOk) {
    const c = document.createElement('canvas');
    c.width = c.height = 2;
    webpOk = canvasToBlob(c, 'image/webp', 0.8).then((b) => b.type === 'image/webp').catch(() => false);
  }
  return webpOk;
}

/**
 * Draw `src` at w × h and encode it. With a size limit, JPG/WebP quality is
 * binary-searched between 0.45 and the top quality; if even the lowest quality
 * is too big (or for PNG, which has no quality), the picture is shrunk and tried again.
 */
export async function encodeFit(src: CanvasImageSource, w: number, h: number, o: FitOptions): Promise<FitResult> {
  const c = document.createElement('canvas');
  const opaque = o.type === 'image/jpeg';
  const ctx = c.getContext('2d', { alpha: !opaque })!;
  const crop = o.crop;
  const lossy = o.type !== 'image/png';
  const topQ = o.type === 'image/webp' ? 0.9 : 0.92;
  // Phones refuse very large canvases (toBlob gives nothing), so stay under about 16 megapixels.
  let scale = Math.min(1, (o.maxSide || 8000) / Math.max(w, h), Math.sqrt(MAX_AREA / (w * h)));
  let best: Blob | null = null;
  let fits = false;
  for (let round = 0; round < 8; round++) {
    c.width = Math.max(1, Math.round(w * scale));
    c.height = Math.max(1, Math.round(h * scale));
    ctx.clearRect(0, 0, c.width, c.height);
    if (opaque) {
      ctx.fillStyle = '#fff'; // transparent parts of PNGs become white, not black
      ctx.fillRect(0, 0, c.width, c.height);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (crop) ctx.drawImage(src, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, c.width, c.height);
    else ctx.drawImage(src, 0, 0, c.width, c.height);
    let top: Blob;
    try {
      top = await canvasToBlob(c, o.type, lossy ? topQ : undefined);
    } catch (e) {
      // Out of canvas memory: try again smaller.
      if (c.width * c.height < 1_000_000) throw e;
      scale *= 0.7;
      continue;
    }
    if (!o.maxBytes || top.size <= o.maxBytes) { best = top; fits = true; break; }
    let smallest = top;
    if (lossy) {
      let lo = 0.45, hi = topQ, found: Blob | null = null;
      const low = await canvasToBlob(c, o.type, lo);
      smallest = low;
      if (low.size <= o.maxBytes) {
        found = low;
        for (let k = 0; k < 6; k++) {
          const q = (lo + hi) / 2;
          const b = await canvasToBlob(c, o.type, q);
          if (b.size <= o.maxBytes) { found = b; lo = q; } else hi = q;
        }
      }
      if (found) { best = found; fits = true; break; }
    }
    best = smallest;
    // Still too big: shrink the picture and try again.
    scale *= Math.max(0.5, Math.min(0.9, Math.sqrt(o.maxBytes / smallest.size) * 0.95));
    await tick();
  }
  if (!best) throw new Error('encode failed');
  const out = { blob: best, width: c.width, height: c.height, fits };
  c.width = c.height = 0;
  return out;
}
