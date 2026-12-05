// Lazy loader for pdf.js (used to render pages to images/thumbnails).
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

let lib: Promise<typeof import('pdfjs-dist')> | null = null;

export function getPdfjs() {
  if (!lib) {
    lib = import('pdfjs-dist/legacy/build/pdf.mjs').then((m: any) => {
      m.GlobalWorkerOptions.workerSrc = workerUrl;
      return m;
    });
  }
  return lib;
}

export async function openPdf(data: ArrayBuffer | Uint8Array) {
  const pdfjs = await getPdfjs();
  // pdf.js takes ownership of (detaches) the buffer, so give it a copy.
  const copy = data instanceof Uint8Array ? data.slice() : new Uint8Array(data.slice(0));
  // isImageDecoderSupported: false makes pdf.js decode JPEGs itself. The
  // browser's ImageDecoder applies EXIF rotation, which PDF viewers ignore,
  // so phone-camera JPEGs inside a PDF came out rotated and stretched.
  return pdfjs.getDocument({ data: copy, isEvalSupported: false, isImageDecoderSupported: false }).promise;
}

/** Render one page onto a new canvas with a white background. */
export async function renderPage(page: any, scale: number, maxPixels = 16_000_000) {
  let viewport = page.getViewport({ scale });
  const px = viewport.width * viewport.height;
  if (px > maxPixels) viewport = page.getViewport({ scale: scale * Math.sqrt(maxPixels / px) });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  const ctx = canvas.getContext('2d', { alpha: false })!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas;
}
