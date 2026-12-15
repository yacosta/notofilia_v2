// Crawl dist/ and fail the build on the SEO regressions listed in the Oct 2026 audit.
import { readFileSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { createServer } from 'vite';
import { lightboxTriggerAlts, specimenAltFailure } from './image-seo.mjs';

const reportOnly = process.argv.includes('--report-only');
const DIST = 'dist';
const TITLE_WARN = 60;
const TITLE_FAIL = 70;
const DESC_FAIL = 165;
const failures = [];
const warnings = [];

function fail(message) {
  failures.push(message);
}

function warn(message) {
  warnings.push(message);
}

const GLOBAL_OG_IMAGE = '/images/quetzal-billete-cinco-quetzales-guatemala.jpg';
const ogImageWarnings = [];
const COUNTRY_ALIAS = {
  espana: 'spain',
  spain: 'spain',
  'estados-unidos': 'united-states',
  'united-states': 'united-states',
  malasia: 'malaysia',
  malaysia: 'malaysia',
  inglaterra: 'england',
  england: 'england',
  'paises-bajos': 'netherlands',
  netherlands: 'netherlands',
  filipinas: 'philippines',
  philippines: 'philippines',
};
const PAGE_COUNTRY_RULES = [
  [/\/(?:polimero-mundial|world-polymer)\/canada\//, 'canada'],
  [/\/asia\/(?:malasia|malaysia)\//, 'malaysia'],
  [/\/(?:europa\/inglaterra|europe\/england)\//, 'england'],
  [/\/(?:coleccion|collection)\/colombia(?:\/|-)/, 'colombia'],
  [/\/(?:coleccion|collection)\/china\//, 'china'],
  [/\/(?:coleccion|collection)\/ecuador\//, 'ecuador'],
  [/\/(?:coleccion|collection)\/(?:estados-unidos|united-states)(?:\/|-)/, 'united-states'],
  [/\/(?:coleccion|collection)\/puerto-rico/, 'puerto-rico'],
  [/\/(?:coleccion|collection)\/(?:paises-bajos|netherlands)\//, 'netherlands'],
  [/\/(?:coleccion|collection)\/(?:espana|spain)\//, 'spain'],
  [/\/(?:coleccion|collection)\/liberia\//, 'liberia'],
  [/\/(?:coleccion|collection)\/guatemala\//, 'guatemala'],
  [/\/(?:coleccion|collection)\/(?:filipinas|philippines)\//, 'philippines'],
];

function pageCountry(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const [rule, country] of PAGE_COUNTRY_RULES) {
    if (rule.test(path)) return country;
  }
  return '';
}

function imageCountry(urlPath) {
  const folder = urlPath.match(/\/images\/catalog\/([a-z0-9-]+)\//);
  if (!folder) {
    if (urlPath.includes('quetzal-billete-cinco-quetzales-guatemala')) return 'guatemala';
    return '';
  }
  if (folder[1] === 'lazarettos' || folder[1] === 'numismatica') return '';
  return COUNTRY_ALIAS[folder[1]] ?? folder[1];
}

function flagOgImage(pathname, html, indexable) {
  if (!indexable) return;
  const tag = html.match(/<meta\b[^>]*property=["']og:image["'][^>]*>/i);
  const content = tag?.[0].match(/\bcontent=["']([^"']+)["']/i);
  if (!content) return;
  let urlPath = content[1];
  try {
    urlPath = new URL(content[1], 'https://notofilia.com').pathname;
  } catch {
    return;
  }
  const page = pageCountry(pathname);
  const image = imageCountry(urlPath);
  if (urlPath.endsWith(GLOBAL_OG_IMAGE) && page !== 'guatemala') {
    const message = `${pathname} og:image uses the global fallback`;
    ogImageWarnings.push(message);
    warn(message);
    return;
  }
  if (page && image && page !== image) {
    const message = `${pathname} og:image is ${image} on a ${page} page`;
    ogImageWarnings.push(message);
    warn(message);
  }
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

function toPath(file) {
  let rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  if (rel.endsWith('.html')) return `/${rel}`;
  return `/${rel}`;
}

function sectionOf(pathname) {
  if (pathname.includes('/glosario/') || pathname.includes('/glossary/')) return 'glossary';
  if (pathname.includes('/blog/')) return 'blog';
  if (pathname.includes('/noticias/') || pathname.includes('/news/')) return 'news';
  if (pathname.includes('/coleccion/') || pathname.includes('/collection/')) return 'collection';
  return 'other';
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return match ? decodeEntities(match[2] ?? match[3] ?? '') : null;
}

function stripScripts(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
}

const noindexPaths = new Set();
const pages = [];
for await (const file of walk(DIST)) {
  if (file.endsWith('.html')) pages.push(file);
}

const byPath = new Map();
const titles = new Map();
const counts = {
  collection: { pages: 0, titleWarn: 0, titleFail: 0, descFail: 0 },
  blog: { pages: 0, titleWarn: 0, titleFail: 0, descFail: 0 },
  news: { pages: 0, titleWarn: 0, titleFail: 0, descFail: 0 },
  glossary: { pages: 0, titleWarn: 0, titleFail: 0, descFail: 0 },
  other: { pages: 0, titleWarn: 0, titleFail: 0, descFail: 0 },
};

for (const file of pages) {
  const html = await readFile(file, 'utf8');
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const pathname = toPath(file);
  const section = sectionOf(pathname);
  const noindex = /<meta\s+name=["']robots["'][^>]*noindex/i.test(html);
  if (noindex) noindexPaths.add(pathname.endsWith('/') || pathname === '/' ? pathname : `${pathname}/`);
  const is404 = pathname === '/404' || pathname === '/404.html' || pathname === '/en/404' || pathname === '/en/404.html';
  const indexable = !noindex && !is404;
  if (indexable) counts[section].pages += 1;

  const h1s = html.match(/<h1\b/gi) ?? [];
  if (indexable && h1s.length !== 1) fail(`${pathname} has ${h1s.length} <h1>`);

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch?.[1]?.trim() ?? '';
  if (indexable && !title) fail(`${pathname} missing <title>`);
  if (title.length > TITLE_FAIL) {
    fail(`${pathname} title length ${title.length}`);
    counts[section].titleFail += 1;
  } else if (title.length > TITLE_WARN) {
    warn(`${pathname} title length ${title.length}`);
    counts[section].titleWarn += 1;
  }
  if (indexable && title) {
    const prior = titles.get(title);
    if (prior) fail(`duplicate title "${title}" on ${prior} and ${pathname}`);
    else titles.set(title, pathname);
  }

  const descTag = html.match(/<meta\s+name=["']description["'][^>]*>/i)?.[0] ?? '';
  const description = attr(descTag, 'content') ?? '';
  if (indexable && !description) fail(`${pathname} missing meta description`);
  if (description.length > DESC_FAIL) {
    fail(`${pathname} description length ${description.length}`);
    counts[section].descFail += 1;
  }

  if (indexable && section === 'collection' && html.includes('direct-answer')) {
    const answer = html.match(/<p[^>]*class="[^"]*direct-answer[^"]*"[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? '';
    const words = answer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    if (words.length < 40) warn(`${pathname} direct answer has ${words.length} words`);
    const related = html.split('id="related-pieces-heading"')[1]?.split('</section>')[0] ?? '';
    const links = related ? (related.match(/<a\b/gi) ?? []).length : 0;
    if (links < 2) warn(`${pathname} has ${links} related catalogue links`);
  }

  const canonicalTag = html.match(/<link\s+rel=["']canonical["'][^>]*>/i)?.[0] ?? '';
  const canonical = attr(canonicalTag, 'href') ?? '';
  if (indexable && !canonical) fail(`${pathname} missing canonical`);
  if (indexable && canonical) {
    let canonicalPath = '';
    try {
      canonicalPath = new URL(canonical).pathname;
    } catch {
      fail(`${pathname} canonical is not a URL`);
    }
    const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
    const canonicalNorm = canonicalPath.endsWith('/') ? canonicalPath : `${canonicalPath}/`;
    if (canonicalPath && canonicalNorm !== normalized && canonicalPath !== pathname) {
      fail(`${pathname} canonical points at ${canonicalPath}`);
    }
  }

  const lang = html.match(/<html[^>]*\blang=["']([^"']+)["']/i)?.[1] ?? '';
  const expectLang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
  if (indexable && lang !== expectLang) fail(`${pathname} lang=${lang || 'missing'} expected ${expectLang}`);

  const alternates = [...html.matchAll(/<link\s+[^>]*rel=["']alternate["'][^>]*>/gi)].map((match) => match[0]);
  const hreflang = {};
  for (const tag of alternates) {
    const code = attr(tag, 'hreflang');
    const href = attr(tag, 'href');
    if (code && href) hreflang[code] = href;
  }
  if (indexable) {
    if (!hreflang.es || !hreflang.en || !hreflang['x-default']) fail(`${pathname} missing hreflang es/en/x-default`);
    if (hreflang['x-default'] && hreflang.es && hreflang['x-default'] !== hreflang.es) {
      fail(`${pathname} x-default is not the Spanish URL`);
    }
    byPath.set(pathname, hreflang);
  }

  const jsonBlocks = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  let hasBlog = false;
  let blogHasCitation = false;
  for (const block of jsonBlocks) {
    try {
      const data = JSON.parse(block[1]);
      const nodes = data['@graph'] ?? [data];
      for (const node of nodes) {
        const type = node['@type'];
        const types = Array.isArray(type) ? type : [type];
        if (types.includes('BlogPosting')) {
          hasBlog = true;
          if (node.citation) blogHasCitation = true;
        }
      }
    } catch {
      fail(`${pathname} JSON-LD failed to parse`);
    }
  }
  const visible = stripScripts(html);
  if (hasBlog && /id=["']primary-sources-heading["']/i.test(html) && !blogHasCitation) {
    fail(`${pathname} BlogPosting has a sources list and no citation`);
  }
  if (/TODO\(owner\)|\{\{|\[object\b|\bundefined\b/.test(visible)) fail(`${pathname} contains placeholder text`);

  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/.test(img[0])) fail(`${pathname} has <img> without alt`);
  }
  const hasOgImage = /property=["']og:image["']/i.test(html);
  const hasOgAlt = /property=["']og:image:alt["']/i.test(html);
  if (hasOgImage && !hasOgAlt) fail(`${pathname} has og:image without og:image:alt`);
  flagOgImage(pathname, html, indexable);
  for (const alt of lightboxTriggerAlts(html, decodeEntities)) {
    const problem = specimenAltFailure(alt);
    if (problem) fail(`${pathname} catalog scan alt: ${problem} (${alt.slice(0, 80)})`);
  }
}

for (const [pathname, hreflang] of byPath) {
  for (const code of ['es', 'en']) {
    const href = hreflang[code];
    if (!href) continue;
    let otherPath = '';
    try {
      otherPath = new URL(href).pathname;
    } catch {
      continue;
    }
    const other = byPath.get(otherPath);
    if (!other) {
      fail(`${pathname} hreflang ${code} ${otherPath} is not an indexable page`);
      continue;
    }
    if (other[code] !== href) fail(`${pathname} hreflang ${code} is not reciprocal`);
  }
}

const sitemapFile = join(DIST, 'sitemap.xml');
const sitemap = await readFile(sitemapFile, 'utf8');
const sitemapPaths = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname),
);
const sitemapUrlCount = sitemap.match(/<url>/g)?.length ?? 0;
const sitemapLastmodCount = sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)?.length ?? 0;
if (sitemapUrlCount !== sitemapLastmodCount) {
  fail(`sitemap lastmod ${sitemapLastmodCount} of ${sitemapUrlCount} urls`);
}
for (const pathname of sitemapPaths) {
  const file = pathname === '/' ? join(DIST, 'index.html') : join(DIST, pathname.replace(/^\//, ''), 'index.html');
  const direct = pathname === '/' ? join(DIST, 'index.html') : join(DIST, `${pathname.replace(/^\//, '').replace(/\/$/, '')}.html`);
  let found = false;
  try {
    await readFile(file);
    found = true;
  } catch {
    try {
      await readFile(direct);
      found = true;
    } catch {
      found = false;
    }
  }
  if (!found) fail(`sitemap URL missing from dist: ${pathname}`);
}

for (const file of pages) {
  const pathname = toPath(file).endsWith('/') || toPath(file) === '/' ? toPath(file) : `${toPath(file)}/`;
  const html = await readFile(file, 'utf8');
  const noindex = /<meta\s+name=["']robots["'][^>]*noindex/i.test(html);
  const is404 = /\/404\/?$/.test(pathname) || pathname.endsWith('/404.html');
  if (noindex || is404) continue;
  const key = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (!sitemapPaths.has(key) && !sitemapPaths.has(pathname)) fail(`indexable page missing from sitemap: ${key}`);
}

function hasLinkedUrl(text, url) {
  return text.includes(`(${url})`);
}

function loadRedirectSources() {
  const sources = new Set();
  try {
    const data = JSON.parse(readFileSync(join('src/data/gsc-redirects.json'), 'utf8'));
    for (const source of Object.keys(data.redirects ?? {})) sources.add(source);
  } catch {
    fail('src/data/gsc-redirects.json is missing');
  }
  return sources;
}

const vite = await createServer({
  root: process.cwd(),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});
let manifest;
try {
  manifest = await vite.ssrLoadModule('/src/lib/publish-manifest.ts');
} finally {
  await vite.close();
}

const redirects = loadRedirectSources();
const siteUrl = 'https://notofilia.com';

for (const name of ['llms.txt', 'llms-full.txt']) {
  const text = await readFile(join(DIST, name), 'utf8');
  const links = [...text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((match) => match[1]);
  if (name === 'llms.txt' && links.length < 40) {
    fail(`${name} has ${links.length} links`);
  }
  for (const url of links) {
    const path = new URL(url).pathname;
    if (redirects.has(path)) fail(`${name} links to a redirect: ${path}`);
    if (path.endsWith('.xml') || path.endsWith('.txt') || path.endsWith('.json') || path.startsWith('/api/')) {
      const staticFile = join(DIST, path.replace(/^\//, ''));
      try {
        await readFile(staticFile);
      } catch {
        fail(`${name} link missing from dist: ${path}`);
      }
      continue;
    }
    const normalized = path.endsWith('/') ? path : `${path}/`;
    if (noindexPaths.has(normalized) || noindexPaths.has(path)) fail(`${name} links to a noindex URL: ${path}`);
    const file = path === '/' ? join(DIST, 'index.html') : join(DIST, path.replace(/^\//, ''), 'index.html');
    try {
      await readFile(file);
    } catch {
      fail(`${name} link missing from dist: ${path}`);
    }
  }
}

const llms = await readFile(join(DIST, 'llms.txt'), 'utf8');
const optionalHeading = llms.split('## Optional')[1] ?? '';
if (!optionalHeading) fail('llms.txt is missing the Optional section');
if (!hasLinkedUrl(llms, `${siteUrl}/llms-full.txt`)) fail('llms.txt missing /llms-full.txt');
if (!hasLinkedUrl(llms, `${siteUrl}/api/catalogue-summary.json`)) {
  fail('llms.txt missing /api/catalogue-summary.json');
}
for (const path of manifest.llmsRequiredPaths()) {
  if (!hasLinkedUrl(llms, `${siteUrl}${path}`)) fail(`llms.txt missing ${path}`);
}
for (const path of manifest.cataloguePiecePaths()) {
  if (hasLinkedUrl(llms, `${siteUrl}${path}`)) fail(`llms.txt includes catalogue item ${path}`);
}
const newest = manifest.recentNewsArticles();
const ranked = manifest.newsByPublished();
const newsEntries = manifest.llmsEntries().filter((entry) => entry.section === 'news');
if (newest.length !== 5) fail(`recent news count is ${newest.length}, expected 5`);
if (newsEntries.length !== newest.length) fail(`llms Optional lists ${newsEntries.length} news articles`);
const articleLines = optionalHeading
  .split('\n')
  .filter((line) => line.startsWith('- ['))
  .filter(
    (line) =>
      !line.includes(`(${siteUrl}/noticias/)`) &&
      !line.includes(`(${siteUrl}/en/news/)`) &&
      !line.includes('/api/catalogue-summary.json'),
  );
newsEntries.forEach((entry, index) => {
  const article = newest[index];
  const line = articleLines[index] ?? '';
  if (entry.published !== article.published || entry.esPath !== `/noticias/${article.slug}/`) {
    fail(`Optional news item ${index + 1} is not ${article.slug}`);
  }
  if (!line.includes(`(${siteUrl}${entry.esPath})`) || !line.includes(`(${siteUrl}${entry.enPath})`)) {
    fail(`Optional news item ${article.slug} is missing an ES or EN URL`);
  }
  if (index > 0 && article.published.localeCompare(newest[index - 1].published) > 0) {
    fail(`Optional news item ${article.slug} is newer than the item above it`);
  }
});
const dropped = ranked[5];
if (dropped && optionalHeading.includes(`(${siteUrl}/noticias/${dropped.slug}/)`)) {
  fail(`Optional still lists ${dropped.slug}, which is older than the newest 5`);
}
for (const path of sitemapPaths) {
  if (redirects.has(path)) fail(`sitemap links to a redirect: ${path}`);
  const normalized = path.endsWith('/') ? path : `${path}/`;
  if (noindexPaths.has(normalized) || noindexPaths.has(path)) fail(`sitemap links to a noindex URL: ${path}`);
}

console.log('\nSEO audit summary');
console.log('section      pages  titles>60  titles>70  descriptions>165');
for (const name of ['collection', 'blog', 'news', 'glossary', 'other']) {
  const row = counts[name];
  console.log(
    `${name.padEnd(12)} ${String(row.pages).padStart(5)}  ${String(row.titleWarn).padStart(9)}  ${String(row.titleFail).padStart(9)}  ${String(row.descFail).padStart(16)}`,
  );
}
console.log(`og-image flags ${ogImageWarnings.length}`);
for (const message of ogImageWarnings) console.log(`  og ${message}`);
console.log(`warnings ${warnings.length}`);
for (const message of warnings.slice(0, 30)) console.log(`  warn ${message}`);
if (warnings.length > 30) console.log(`  … ${warnings.length - 30} more warnings`);
console.log(`failures ${failures.length}`);
for (const message of failures.slice(0, 40)) console.log(`  fail ${message}`);
if (failures.length > 40) console.log(`  … ${failures.length - 40} more failures`);

if (failures.length && !reportOnly) process.exit(1);
if (reportOnly) console.log('report-only: exit 0');
