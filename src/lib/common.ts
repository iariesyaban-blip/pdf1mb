import type { ToolStrings } from '../i18n/ui';

let _t: ToolStrings | null = null;
/** Tool UI strings for the current language (embedded in the page). */
export function T(): ToolStrings {
  if (!_t) _t = JSON.parse(document.getElementById('t')!.textContent || '{}');
  return _t!;
}

export const $ = <E extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector(sel) as E;

export function fmtBytes(n: number): string {
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
  return (n / 1024 / 1024).toFixed(2) + ' MB';
}

export const baseName = (name: string) => name.replace(/\.[^.]+$/, '');

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function isPdfFile(f: File) {
  return f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
}
export function isImageFile(f: File) {
  return /^image\/(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif|hif)$/i.test(f.name);
}

/** Wire a dropzone: click to choose, drag and drop, and paste. */
export function setupDropzone(zone: HTMLElement, onFiles: (files: File[]) => void) {
  const input = zone.querySelector('input[type=file]') as HTMLInputElement;
  input.addEventListener('change', () => {
    if (input.files?.length) onFiles(Array.from(input.files));
    input.value = '';
  });
  ['dragenter', 'dragover'].forEach((ev) =>
    zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.add('drag'); }),
  );
  ['dragleave', 'drop'].forEach((ev) =>
    zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.remove('drag'); }),
  );
  zone.addEventListener('drop', (e) => {
    const files = Array.from((e as DragEvent).dataTransfer?.files || []);
    if (files.length) onFiles(files);
  });
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export async function makeZip(files: { name: string; blob: Blob }[], onProgress?: (fraction: number) => void): Promise<Blob> {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const used = new Set<string>();
  for (const f of files) {
    let n = f.name;
    let i = 2;
    while (used.has(n)) n = f.name.replace(/(\.[^.]+)$/, ` (${i++})$1`);
    used.add(n);
    zip.file(n, f.blob);
  }
  return zip.generateAsync({ type: 'blob', compression: 'STORE' }, onProgress ? (m) => onProgress(m.percent / 100) : undefined);
}

export const pdfBlob = (bytes: Uint8Array) => new Blob([bytes], { type: 'application/pdf' });

/** Load a PDF with pdf-lib, turning common failures into friendly messages. */
export async function loadPdfLib(bytes: ArrayBuffer | Uint8Array) {
  const { PDFDocument } = await import('pdf-lib');
  const head = new Uint8Array(bytes.slice(0, 1024) as ArrayBuffer);
  const headStr = String.fromCharCode(...head);
  if (!headStr.includes('%PDF')) throw new Error(T().notPdf);
  try {
    return await PDFDocument.load(bytes, { updateMetadata: false });
  } catch (e: any) {
    if (/encrypt/i.test(String(e?.message))) throw new Error(T().encrypted);
    throw e;
  }
}

export function friendlyError(e: any): string {
  const t = T();
  const m = String(e?.message || e || '');
  if (/password|encrypt/i.test(m)) return t.encrypted;
  if (m === t.notPdf || m === t.encrypted || m === t.notImg) return m;
  console.error(e);
  return t.error;
}

/** Yield to the browser so the UI can update during long work. */
export const tick = () => new Promise((r) => setTimeout(r, 0));

export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), type, quality),
  );
}

export function setBusy(btn: HTMLButtonElement, busy: boolean, label?: string) {
  if (busy) {
    btn.dataset.label = btn.innerHTML;
    btn.innerHTML = `<span class="spinner"></span> ${esc(label || T().processing)}`;
    btn.disabled = true;
  } else {
    btn.innerHTML = btn.dataset.label || btn.innerHTML;
    btn.disabled = false;
  }
}

/** Let the browser paint (so a progress update shows) before heavy work. */
export const paint = () =>
  new Promise<void>((r) => {
    // rAF can be paused (hidden tab, some embedded frames), so never wait on it alone.
    let done = false;
    const go = () => { if (!done) { done = true; setTimeout(r, 0); } };
    requestAnimationFrame(go);
    setTimeout(go, 60);
  });

export interface ProgressBar {
  /** Show a real percentage (fraction 0..1) with an optional status line. */
  set(fraction: number, text?: string): void;
  /** Show a moving bar when the work can't be counted. */
  wait(text?: string): void;
  /** Hide at once (on errors or before a fresh start). */
  hide(): void;
  /** Fill to 100%, keep it in view a moment so fast jobs are still seen, then hide. */
  finish(text?: string): void;
}

/** Drive a <Progress> component (or the per-file .progress bar inside `root`). */
export function progressBar(root: HTMLElement): ProgressBar {
  const fill = root.querySelector('.progress > i, :scope > i') as HTMLElement;
  const txt = root.querySelector('.pbar-text') as HTMLElement | null;
  const pct = root.querySelector('.pbar-pct') as HTMLElement | null;
  let last = 0;
  let timer = 0;
  let shownAt = 0;
  const show = () => {
    clearTimeout(timer);
    if (root.hidden) { root.hidden = false; shownAt = performance.now(); }
  };
  const api: ProgressBar = {
    set(f, text) {
      const p = Math.max(0, Math.min(100, Math.round(f * 100)));
      show();
      root.classList.remove('ind');
      // never jump backwards inside one run
      if (p >= last || p === 0) { fill.style.width = p + '%'; last = p; }
      root.setAttribute('aria-valuenow', String(last));
      if (pct) pct.textContent = last + '%';
      if (txt && text !== undefined) txt.textContent = text;
    },
    wait(text) {
      show();
      root.classList.add('ind');
      fill.style.width = '';
      root.removeAttribute('aria-valuenow');
      if (pct) pct.textContent = '';
      if (txt && text !== undefined) txt.textContent = text;
    },
    hide() {
      clearTimeout(timer);
      root.hidden = true;
      root.classList.remove('ind');
      fill.style.width = '0%';
      last = 0;
      if (txt) txt.textContent = '';
      if (pct) pct.textContent = '';
    },
    finish(text) {
      if (root.hidden) return;
      api.set(1, text ?? T().done);
      // stay at least ~1.2 s on screen in total, and at least 0.8 s at 100%
      const wait = Math.max(800, 1200 - (performance.now() - shownAt));
      timer = window.setTimeout(api.hide, wait);
    },
  };
  return api;
}

/** "Page 3 of 10" style label. */
export const stepLabel = (what: string, i: number, n: number) => `${what} ${i} ${T().of} ${n}`;
