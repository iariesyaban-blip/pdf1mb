// PDF compression engines. Everything runs in the browser.
//
//  light: re-encodes the images inside the PDF as smaller JPEGs. Text, fonts
//         and vector graphics are untouched, so text stays selectable.
//  max:   renders every page with pdf.js to a JPEG and rebuilds the PDF from
//         those images (the approach of pdf1mb.netlify.app). Reaches small
//         targets reliably; text becomes part of the image.
import { PDFArray, PDFBool, PDFDict, PDFDocument, PDFName, PDFNumber, PDFRawStream, PDFRef, PDFStream } from 'pdf-lib';
import { canvasToBlob, loadPdfLib, tick } from './common';
import { openPdf, renderPage } from './pdfjs';

export type Progress = (fraction: number, note?: string) => void;
export interface CompressResult {
  bytes: Uint8Array;
  /** false when a target was given but could not be reached */
  reached: boolean;
}

// ---------------------------------------------------------------- helpers
const N = (s: string) => PDFName.of(s);

async function encodeJpeg(canvas: HTMLCanvasElement, q: number): Promise<Uint8Array> {
  const blob = await canvasToBlob(canvas, 'image/jpeg', q);
  return new Uint8Array(await blob.arrayBuffer());
}

function drawScaled(src: CanvasImageSource, w: number, h: number, scale: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * scale));
  c.height = Math.max(1, Math.round(h * scale));
  const ctx = c.getContext('2d', { alpha: false })!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

async function inflate(data: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === 'undefined') throw new Error('no DecompressionStream');
  const ds = new DecompressionStream('deflate');
  const out = new Response(new Blob([data]).stream().pipeThrough(ds));
  return new Uint8Array(await out.arrayBuffer());
}

/** Undo PNG row predictors (PDF /Predictor >= 10). */
function unPng(data: Uint8Array, width: number, colors: number, height: number): Uint8Array {
  const bpp = colors;
  const rowLen = width * colors;
  const out = new Uint8Array(rowLen * height);
  let prev = new Uint8Array(rowLen);
  let p = 0;
  for (let y = 0; y < height; y++) {
    const type = data[p++];
    const row = out.subarray(y * rowLen, (y + 1) * rowLen);
    for (let x = 0; x < rowLen; x++) {
      const raw = data[p++] ?? 0;
      const a = x >= bpp ? row[x - bpp] : 0;
      const b = prev[x];
      const c = x >= bpp ? prev[x - bpp] : 0;
      let v: number;
      switch (type) {
        case 1: v = raw + a; break;
        case 2: v = raw + b; break;
        case 3: v = raw + ((a + b) >> 1); break;
        case 4: {
          const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
          v = raw + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
          break;
        }
        default: v = raw;
      }
      row[x] = v & 255;
    }
    prev = row;
  }
  return out;
}

interface Candidate {
  ref: PDFRef;
  dict: PDFDict;
  origSize: number;
  width: number;
  height: number;
  decode: () => Promise<CanvasImageSource>;
}

function colorComponents(doc: PDFDocument, cs: unknown): number | null {
  if (cs instanceof PDFName) {
    const n = cs.decodeText();
    return n === 'DeviceRGB' ? 3 : n === 'DeviceGray' ? 1 : null;
  }
  if (cs instanceof PDFArray && cs.size() >= 2) {
    const kind = cs.lookup(0);
    if (kind instanceof PDFName && kind.decodeText() === 'ICCBased') {
      const icc = cs.lookup(1);
      const dict = icc instanceof PDFStream ? icc.dict : null;
      const nObj = dict?.lookup(N('N'));
      const n = nObj instanceof PDFNumber ? nObj.asNumber() : null;
      return n === 1 || n === 3 ? n : null;
    }
    // CalRGB/CalGray carry their own gamma: re-encoding them as plain RGB
    // visibly changes the brightness, so they are left alone.
  }
  return null;
}

/**
 * Images used as a transparency mask (/SMask) or stencil mask (/Mask) of
 * another image. These must stay single-channel (DeviceGray): a canvas JPEG is
 * always RGB, and an RGB soft mask makes Acrobat show "An error exists on this
 * page". So they are never re-encoded.
 */
function maskRefs(doc: PDFDocument): Set<string> {
  const refs = new Set<string>();
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFStream)) continue;
    for (const key of ['SMask', 'Mask']) {
      const v = obj.dict.get(N(key));
      if (v instanceof PDFRef) refs.add(v.toString());
    }
  }
  return refs;
}

function findImages(doc: PDFDocument): Candidate[] {
  const out: Candidate[] = [];
  const masks = maskRefs(doc);
  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const d = obj.dict;
    if (d.lookup(N('Subtype')) !== N('Image')) continue;
    if (masks.has(ref.toString())) continue;
    const size = obj.contents.length;
    if (size < 12_000) continue; // tiny images are not worth it
    // A soft mask with /Matte must keep the exact size of its image, so an
    // image that has one cannot be downscaled.
    const sm = d.lookup(N('SMask'));
    if (sm instanceof PDFStream && sm.dict.has(N('Matte'))) continue;
    const im = d.lookup(N('ImageMask'));
    if (im instanceof PDFBool && im.asBoolean()) continue;
    if (d.has(N('Decode'))) continue;
    let filter = d.lookup(N('Filter'));
    if (filter instanceof PDFArray) {
      if (filter.size() !== 1) continue;
      filter = filter.lookup(0);
    }
    if (!(filter instanceof PDFName)) continue;
    const w = (d.lookup(N('Width')) as PDFNumber)?.asNumber?.();
    const h = (d.lookup(N('Height')) as PDFNumber)?.asNumber?.();
    const bpcObj = d.lookup(N('BitsPerComponent'));
    const bpc = bpcObj instanceof PDFNumber ? bpcObj.asNumber() : 8;
    if (!w || !h || bpc !== 8) continue;
    const comps = colorComponents(doc, d.lookup(N('ColorSpace')));
    if (!comps) continue;
    const data = obj.contents;
    const fname = filter.decodeText();

    if (fname === 'DCTDecode') {
      out.push({
        ref, dict: d, origSize: size, width: w, height: h,
        decode: async () => {
          // PDF ignores EXIF rotation, so the browser must too. If it rotated
          // anyway (older browsers), the size no longer matches: skip the image.
          const blob = new Blob([data], { type: 'image/jpeg' });
          const img: ImageBitmap | HTMLImageElement = typeof createImageBitmap === 'function'
            ? await createImageBitmap(blob, { imageOrientation: 'none' } as ImageBitmapOptions)
            : await loadImg(blob);
          const iw = 'naturalWidth' in img ? img.naturalWidth : img.width;
          const ih = 'naturalHeight' in img ? img.naturalHeight : img.height;
          if (iw !== w || ih !== h) {
            if ('close' in img) img.close();
            throw new Error('image size mismatch');
          }
          return img;
        },
      });
    } else if (fname === 'FlateDecode') {
      const parms = d.lookup(N('DecodeParms'));
      let predictor = 1;
      if (parms instanceof PDFDict) {
        const p = parms.lookup(N('Predictor'));
        predictor = p instanceof PDFNumber ? p.asNumber() : 1;
        const c = parms.lookup(N('Colors'));
        if (c instanceof PDFNumber && c.asNumber() !== comps) continue;
      } else if (parms) continue;
      if (predictor !== 1 && predictor < 10) continue;
      out.push({
        ref, dict: d, origSize: size, width: w, height: h,
        decode: async () => {
          let raw = await inflate(data);
          if (predictor >= 10) raw = unPng(raw, w, comps, h);
          if (raw.length < w * h * comps) throw new Error('short image data');
          const img = new ImageData(w, h);
          const px = img.data;
          for (let i = 0, j = 0; i < w * h; i++) {
            if (comps === 3) { px[j] = raw[i * 3]; px[j + 1] = raw[i * 3 + 1]; px[j + 2] = raw[i * 3 + 2]; }
            else { px[j] = px[j + 1] = px[j + 2] = raw[i]; }
            px[j + 3] = 255;
            j += 4;
          }
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          c.getContext('2d')!.putImageData(img, 0, 0);
          return c;
        },
      });
    }
  }
  return out;
}

function loadImg(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('image decode failed')); };
    img.src = url;
  });
}

const KEEP_OUT = ['Filter', 'DecodeParms', 'Length', 'Width', 'Height', 'ColorSpace', 'BitsPerComponent', 'Decode', 'DL'].map(N);

// --------------------------------------------------------------- light mode
const LIGHT_PRESETS = [
  { q: 0.8, max: 2400 },
  { q: 0.68, max: 1800 },
  { q: 0.55, max: 1500 },
  { q: 0.45, max: 1200 },
  { q: 0.35, max: 1000 },
  { q: 0.28, max: 800 },
];

export async function compressLight(input: ArrayBuffer, target: number | null, onProgress: Progress): Promise<CompressResult> {
  const doc = await loadPdfLib(input);
  const images = findImages(doc);
  const originals = images.map((im) => doc.context.lookup(im.ref));

  /** Re-encode every image with one preset and return the saved PDF. */
  const pass = async ({ q, max }: { q: number; max: number }, report: (f: number) => void) => {
    for (let i = 0; i < images.length; i++) {
      const im = images[i];
      report(i / Math.max(1, images.length));
      // Start from the original image each pass, so an earlier, lower quality pass never leaks through.
      doc.context.assign(im.ref, originals[i]!);
      try {
        const src = await im.decode();
        const scale = Math.min(1, max / Math.max(im.width, im.height));
        const canvas = drawScaled(src, im.width, im.height, scale);
        if ('close' in (src as any)) (src as ImageBitmap).close?.();
        const cw = canvas.width, ch = canvas.height;
        const jpg = await encodeJpeg(canvas, q);
        canvas.width = canvas.height = 0;
        if (jpg.length >= im.origSize * 0.92) continue; // not worth replacing
        const nd = doc.context.obj({}) as PDFDict;
        for (const [k, v] of im.dict.entries()) if (!KEEP_OUT.includes(k)) nd.set(k, v);
        nd.set(N('Width'), PDFNumber.of(cw));
        nd.set(N('Height'), PDFNumber.of(ch));
        nd.set(N('ColorSpace'), N('DeviceRGB'));
        nd.set(N('BitsPerComponent'), PDFNumber.of(8));
        nd.set(N('Filter'), N('DCTDecode'));
        doc.context.assign(im.ref, PDFRawStream.of(nd, jpg));
      } catch {
        // Skip images the browser cannot decode.
      }
      await tick();
    }
    return doc.save({ useObjectStreams: true, updateFieldAppearances: false });
  };

  if (!target) {
    const out = await pass(LIGHT_PRESETS[1], onProgress);
    onProgress(1);
    return { bytes: out, reached: true };
  }

  // Walk down the presets until one fits the target.
  const steps = LIGHT_PRESETS.length + 2;
  let best: Uint8Array | null = null;
  let fitAt = -1;
  for (let pi = 0; pi < LIGHT_PRESETS.length; pi++) {
    const out = await pass(LIGHT_PRESETS[pi], (f) => onProgress((pi + f) / steps));
    if (!best || out.length < best.length) best = out;
    if (out.length <= target) { best = out; fitAt = pi; break; }
  }

  // The presets are coarse, so the first fitting one can land far below the
  // target. Try two in-between settings (best quality first) to use the room.
  if (fitAt > 0) {
    const hi = LIGHT_PRESETS[fitAt - 1], lo = LIGHT_PRESETS[fitAt];
    for (const [k, t] of [[0, 2 / 3], [1, 1 / 3]] as const) {
      const mid = { q: lo.q + (hi.q - lo.q) * t, max: Math.round(lo.max + (hi.max - lo.max) * t) };
      const out = await pass(mid, (f) => onProgress((LIGHT_PRESETS.length + k + f) / steps));
      if (out.length <= target) { best = out; break; }
    }
  }
  onProgress(1);
  return { bytes: best!, reached: best!.length <= target };
}

// ----------------------------------------------------------------- max mode
const QUALITIES = [0.85, 0.75, 0.66, 0.58, 0.5, 0.42, 0.35, 0.28, 0.22, 0.16];

/** Highest-quality JPEG of the canvas that fits in `budget` bytes. */
async function encodeToBudget(canvas: HTMLCanvasElement, budget: number): Promise<Uint8Array> {
  let src = canvas;
  let smallest: Uint8Array | null = null;
  for (let round = 0; round < 5; round++) {
    // binary search over QUALITIES (higher index = lower quality)
    let lo = 0, hi = QUALITIES.length - 1, found: Uint8Array | null = null;
    const atLowest = await encodeJpeg(src, QUALITIES[hi]);
    if (!smallest || atLowest.length < smallest.length) smallest = atLowest;
    if (atLowest.length <= budget) {
      found = atLowest;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        const b = await encodeJpeg(src, QUALITIES[mid]);
        if (b.length <= budget) { found = b; hi = mid; } else lo = mid + 1;
      }
      return found;
    }
    // Even the lowest quality is too big: shrink the image and try again.
    const f = Math.max(0.2, Math.min(0.9, Math.sqrt(budget / atLowest.length) * 0.92));
    const next = drawScaled(src, src.width, src.height, f);
    if (src !== canvas) src.width = src.height = 0;
    src = next;
    if (src.width < 200 && src.height < 200) break;
  }
  return smallest!;
}

export async function compressMax(input: ArrayBuffer, target: number | null, onProgress: Progress): Promise<CompressResult> {
  const pdf = await openPdf(input);
  const out = await PDFDocument.create();
  const n = pdf.numPages;
  const dpi = target ? 150 : 130;
  let remaining = target ? target * 0.985 - 2000 - n * 700 : Infinity;

  for (let i = 1; i <= n; i++) {
    onProgress((i - 1) / n);
    const page = await pdf.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    const canvas = await renderPage(page, dpi / 72, 5_000_000);
    let jpg: Uint8Array;
    if (target) {
      const budget = Math.max(3000, remaining / (n - i + 1));
      jpg = await encodeToBudget(canvas, budget);
      remaining -= jpg.length;
    } else {
      jpg = await encodeJpeg(canvas, 0.6);
    }
    canvas.width = canvas.height = 0;
    page.cleanup();
    const img = await out.embedJpg(jpg);
    const p = out.addPage([vp.width, vp.height]);
    p.drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
    await tick();
  }
  await pdf.destroy();
  const bytes = await out.save({ useObjectStreams: true });
  onProgress(1);
  return { bytes, reached: !target || bytes.length <= target };
}
