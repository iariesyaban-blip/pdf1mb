// Runs after `astro build`: writes dist/sitemap.xml and dist/sw.js.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';

const DIST = 'dist';
const SITE = 'https://pdf1mb.com';

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DIST).map((p) => '/' + relative(DIST, p).split(sep).join('/'));

// ---- sitemap.xml (with hreflang alternates)
const pages = files
  .filter((f) => f.endsWith('/index.html') || f === '/index.html')
  .map((f) => f.replace(/index\.html$/, ''))
  .filter((p) => !p.startsWith('/404'));
const enPages = pages.filter((p) => !p.startsWith('/id/')).sort();
const priority = (p) => (p === '/' || p === '/id/' ? '1.0' : /about|contact|privacy|terms/.test(p) ? '0.3' : /\/guides\//.test(p) ? '0.7' : '0.8');
const today = new Date().toISOString().slice(0, 10);
let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for (const en of enPages) {
  const id = '/id' + en;
  const alts = `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/>\n    <xhtml:link rel="alternate" hreflang="id" href="${SITE}${id}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${en}"/>\n`;
  for (const p of [en, id]) {
    if (!pages.includes(p)) continue;
    xml += `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(p)}</priority>\n${alts}  </url>\n`;
  }
}
xml += '</urlset>\n';
writeFileSync(join(DIST, 'sitemap.xml'), xml);

// ---- service worker precache list
const skip = /^\/(sw\.js|sitemap\.xml|robots\.txt|_headers|_redirects|og\.jpg|404\.html)$|\.map$/;
const precache = files
  .filter((f) => !skip.test(f))
  // The HEIC decoder (~3 MB) is cached the first time someone uses it, not on install.
  .filter((f) => !/\/assets\/heic-to[^/]*\.js$/.test(f))
  .map((f) => f.replace(/index\.html$/, ''))
  .sort();
const hash = createHash('sha256');
for (const f of files.sort()) if (!f.endsWith('sw.js')) hash.update(f + ':' + readFileSync(join(DIST, f)).length + ':' + createHash('md5').update(readFileSync(join(DIST, f))).digest('hex'));
const version = hash.digest('hex').slice(0, 10);
const sw = readFileSync('scripts/sw-template.js', 'utf8')
  .replace('__VERSION__', version)
  .replace('__PRECACHE__', JSON.stringify(precache, null, 2));
writeFileSync(join(DIST, 'sw.js'), sw);
console.log(`postbuild: sitemap (${pages.length} urls), sw.js (${precache.length} files, v${version})`);
