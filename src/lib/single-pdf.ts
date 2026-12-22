// Shared loader for tools that work on one PDF with page thumbnails.
import { $, T, esc, fmtBytes, isPdfFile, setupDropzone, friendlyError, loadPdfLib, paint, type ProgressBar } from './common';
import { openPdf } from './pdfjs';
import { renderThumbs, type ThumbGrid } from './thumbs';
import type { PDFDocument } from 'pdf-lib';

export interface Loaded {
  file: File;
  bytes: ArrayBuffer;
  lib: PDFDocument;
  view: any; // pdf.js document
  grid: ThumbGrid;
  count: number;
}

export function singlePdfTool(opts: {
  zone: string;
  work: string; // element shown after a file is loaded
  thumbs: string;
  info: string;
  msg: string;
  bar?: ProgressBar; // shown while the file is read
  onThumbClick?: (i: number, el: HTMLElement) => void;
  onLoad: (l: Loaded) => void;
  onReset?: () => void;
}) {
  const t = T();
  const zone = $(opts.zone);
  const work = $(opts.work);
  const msg = $(opts.msg);
  let current: Loaded | null = null;

  async function load(files: File[]) {
    const file = files[0];
    msg.innerHTML = '';
    if (!file) return;
    if (!isPdfFile(file)) { msg.innerHTML = `<div class="notice err">${esc(t.notPdf)}</div>`; return; }
    if (current) { current.grid.destroy(); current.view.destroy(); current = null; }
    $(opts.info).innerHTML = `<span class="spinner"></span> ${esc(t.loading)}`;
    work.hidden = false;
    opts.bar?.wait(t.progReading);
    await paint();
    try {
      const bytes = await file.arrayBuffer();
      const lib = await loadPdfLib(bytes);
      const view = await openPdf(bytes);
      const grid = renderThumbs(view, $(opts.thumbs), opts.onThumbClick);
      current = { file, bytes, lib, view, grid, count: lib.getPageCount() };
      $(opts.info).innerHTML = `<strong>${esc(file.name)}</strong> · ${current.count} ${esc(t.pages)} · ${fmtBytes(file.size)}`;
      zone.classList.add('compact');
      opts.onLoad(current);
    } catch (e) {
      work.hidden = true;
      msg.innerHTML = `<div class="notice err">${esc(friendlyError(e))}</div>`;
    }
    opts.bar?.hide();
  }
  setupDropzone(zone, load);
  return { get: () => current };
}
