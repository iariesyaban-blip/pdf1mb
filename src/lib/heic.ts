// HEIC/HEIF (iPhone photo) decoding, fully in the browser.
// Safari can show HEIC natively; every other browser gets libheif (WebAssembly),
// which is only downloaded the first time a HEIC photo is actually opened.

export const isHeicName = (f: File) => /\.(heic|heif|hif)$/i.test(f.name) || /^image\/hei[cf](-sequence)?$/i.test(f.type);

/** Check the file signature: ISO-BMFF "ftyp" box with a HEIF brand. */
export async function looksLikeHeic(f: File): Promise<boolean> {
  if (isHeicName(f)) return true;
  const head = new Uint8Array(await f.slice(0, 32).arrayBuffer());
  const s = String.fromCharCode(...head);
  return s.slice(4, 8) === 'ftyp' && /heic|heix|hevc|hevx|heim|heis|mif1|msf1/.test(s.slice(8, 32));
}

export type Decoded = { source: CanvasImageSource; width: number; height: number; close: () => void };

function loadImg(url: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => rej(new Error('img'));
    img.src = url;
  });
}

let heicMod: Promise<typeof import('heic-to/csp')> | null = null;
/** Start downloading the decoder early (e.g. as soon as a HEIC file is chosen). */
export function preloadHeic() {
  if (!heicMod) heicMod = import('heic-to/csp');
  return heicMod;
}

/**
 * Decode any image file the browser or libheif can read, with phone rotation applied.
 * Returns something drawable on a canvas.
 */
export async function decodeImage(f: File, notImg: string): Promise<Decoded> {
  const url = URL.createObjectURL(f);
  try {
    const img = await loadImg(url); // JPG/PNG/WebP everywhere, HEIC in Safari
    if (img.naturalWidth > 0) {
      return { source: img, width: img.naturalWidth, height: img.naturalHeight, close: () => URL.revokeObjectURL(url) };
    }
  } catch {}
  URL.revokeObjectURL(url);
  if (!(await looksLikeHeic(f))) {
    // Some phones hand over photos the <img> path can't read (large or unusual JPEGs,
    // files with an empty type): createImageBitmap reads the bytes directly.
    try {
      const bmp = await createImageBitmap(f, { imageOrientation: 'from-image' });
      return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
    } catch {
      throw new Error(notImg);
    }
  }
  const { heicTo } = await preloadHeic();
  let bmp: ImageBitmap;
  try {
    bmp = await heicTo({ blob: f, type: 'bitmap' });
  } catch (e) {
    console.error(e);
    throw new Error(notImg);
  }
  return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
}
