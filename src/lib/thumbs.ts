import { renderPage } from './pdfjs';
import { T } from './common';

export interface ThumbGrid {
  items: HTMLElement[];
  destroy(): void;
}

/**
 * Render a grid of page thumbnails. Thumbnails render lazily as they scroll
 * into view to keep memory low on phones.
 */
export function renderThumbs(doc: any, container: HTMLElement, onClick?: (index: number, el: HTMLElement) => void): ThumbGrid {
  container.innerHTML = '';
  const t = T();
  const items: HTMLElement[] = [];
  for (let i = 0; i < doc.numPages; i++) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'thumb';
    el.dataset.index = String(i);
    el.innerHTML = `<div class="tw"><span class="spinner"></span></div><div class="tn">${t.page} ${i + 1}</div>`;
    if (onClick) el.addEventListener('click', () => onClick(i, el));
    container.appendChild(el);
    items.push(el);
  }
  let queue = Promise.resolve();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const i = Number(el.dataset.index);
        queue = queue.then(async () => {
          try {
            const page = await doc.getPage(i + 1);
            const vp = page.getViewport({ scale: 1 });
            const canvas = await renderPage(page, 220 / Math.max(vp.width, vp.height));
            const tw = el.querySelector('.tw')!;
            tw.innerHTML = '';
            tw.appendChild(canvas);
            page.cleanup();
          } catch {
            el.querySelector('.tw')!.textContent = '?';
          }
        });
      }
    },
    { rootMargin: '300px' },
  );
  items.forEach((el) => io.observe(el));
  return { items, destroy: () => io.disconnect() };
}
