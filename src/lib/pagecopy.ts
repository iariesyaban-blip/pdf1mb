// Copy pages between PDFs without the side effects of pdf-lib's copyPages:
//  - links and form fields that point at a page which is not copied used to
//    drag a hidden copy of that page (and its images) into the output, so a
//    1-page split could be as big as the whole file;
//  - links between copied pages pointed at those hidden copies and did nothing;
//  - the form (/AcroForm) was dropped, so form fields could not be filled in
//    Acrobat any more.
import {
  PDFArray, PDFDict, PDFDocument, PDFName, PDFNull, PDFObjectCopier, PDFPage, PDFRef, PDFStream,
} from 'pdf-lib';

const N = (s: string) => PDFName.of(s);

/** Copy pages `indices` of `src` to the end of `out`, in that order. */
export async function appendPages(out: PDFDocument, src: PDFDocument, indices: number[]): Promise<void> {
  await src.flush();
  const copier = PDFObjectCopier.for(src.context, out.context);
  // pdf-lib 1.17 keeps its ref map private; pre-filling it is how we make
  // references to pages resolve to the real output pages.
  const map: Map<PDFRef, PDFRef> = (copier as any).traversedObjects;
  const srcPages = src.getPages();
  const dummy = out.context.register(PDFNull as any);
  const chosen = new Set(indices);
  srcPages.forEach((p, i) => { if (!chosen.has(i)) map.set(p.ref, dummy); });
  const newRefs = indices.map((i) => {
    const r = out.context.nextRef();
    map.set(srcPages[i].ref, r);
    return r;
  });

  const roots = new Set<PDFRef>();
  indices.forEach((i, k) => {
    const node = copier.copy(srcPages[i].node);
    out.context.assign(newRefs[k], node);
    const page = PDFPage.of(node, newRefs[k], out);
    out.addPage(page);
    fixAnnots(out, node, newRefs[k], dummy, roots);
  });

  if (roots.size) {
    const srcForm = src.catalog.lookupMaybe(N('AcroForm'), PDFDict);
    const form = acroForm(out);
    const fields = form.lookup(N('Fields'), PDFArray);
    const have = new Set(fields.asArray().map(String));
    for (const r of roots) if (!have.has(String(r))) fields.push(r);
    if (srcForm) {
      for (const key of ['DA', 'DR', 'NeedAppearances', 'Q']) {
        const v = srcForm.get(N(key));
        if (v !== undefined && !form.has(N(key))) form.set(N(key), copier.copy(v));
      }
    }
  }
}

function acroForm(doc: PDFDocument): PDFDict {
  let form = doc.catalog.lookupMaybe(N('AcroForm'), PDFDict);
  if (!form) {
    form = doc.context.obj({ Fields: [] }) as PDFDict;
    doc.catalog.set(N('AcroForm'), doc.context.register(form));
  }
  if (!form.lookupMaybe(N('Fields'), PDFArray)) form.set(N('Fields'), doc.context.obj([]));
  return form;
}

const isDummy = (v: unknown, dummy: PDFRef) => v instanceof PDFRef && v === dummy;

function fixAnnots(doc: PDFDocument, page: PDFDict, pageRef: PDFRef, dummy: PDFRef, roots: Set<PDFRef>) {
  const annots = page.lookupMaybe(N('Annots'), PDFArray);
  if (!annots) return;
  const keep: (PDFRef | PDFDict)[] = [];
  for (let i = 0; i < annots.size(); i++) {
    const raw = annots.get(i);
    const a = doc.context.lookup(raw);
    if (!(a instanceof PDFDict)) continue;
    if (a.get(N('P')) !== undefined) a.set(N('P'), pageRef);
    // A link to a page that was left out goes nowhere: drop it.
    const dest = a.lookup(N('Dest'));
    const action = a.lookupMaybe(N('A'), PDFDict);
    const d = action?.lookup(N('D'));
    if ((dest instanceof PDFArray && isDummy(dest.get(0), dummy)) || (d instanceof PDFArray && isDummy(d.get(0), dummy))) continue;
    keep.push(raw as PDFRef);
    if (a.lookup(N('Subtype')) === N('Widget') && raw instanceof PDFRef) {
      // Climb to the top-level field; it goes in the form's /Fields.
      let ref: PDFRef = raw;
      let node: PDFDict = a;
      for (let guard = 0; guard < 32; guard++) {
        const parent = node.get(N('Parent'));
        if (!(parent instanceof PDFRef)) break;
        const pd = doc.context.lookup(parent);
        if (!(pd instanceof PDFDict)) break;
        ref = parent;
        node = pd;
      }
      pruneKids(doc, node, dummy);
      roots.add(ref);
    }
  }
  page.set(N('Annots'), doc.context.obj(keep));
}

/** Remove widgets of left-out pages from a field tree. */
function pruneKids(doc: PDFDocument, field: PDFDict, dummy: PDFRef) {
  const kids = field.lookupMaybe(N('Kids'), PDFArray);
  if (!kids) return;
  const keep = kids.asArray().filter((k) => {
    const kd = doc.context.lookup(k);
    if (!(kd instanceof PDFDict)) return false;
    if (kd.lookup(N('Subtype')) === N('Widget') && isDummy(kd.get(N('P')), dummy)) return false;
    pruneKids(doc, kd, dummy);
    return true;
  });
  field.set(N('Kids'), doc.context.obj(keep));
}

/**
 * Delete objects nothing points to (leftovers of copying) so they are not
 * written to the file.
 */
export function pruneUnreachable(doc: PDFDocument) {
  const ctx = doc.context;
  const seen = new Set<PDFRef>();
  const stack: unknown[] = [ctx.trailerInfo.Root, ctx.trailerInfo.Info];
  while (stack.length) {
    const o = stack.pop();
    if (o instanceof PDFRef) {
      if (seen.has(o)) continue;
      seen.add(o);
      stack.push(ctx.lookup(o));
    } else if (o instanceof PDFDict) {
      for (const [, v] of o.entries()) stack.push(v);
    } else if (o instanceof PDFStream) {
      for (const [, v] of o.dict.entries()) stack.push(v);
    } else if (o instanceof PDFArray) {
      for (const v of o.asArray()) stack.push(v);
    }
  }
  for (const [ref] of ctx.enumerateIndirectObjects()) if (!seen.has(ref)) ctx.delete(ref);
}
