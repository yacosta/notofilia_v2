import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { createServer } from 'vite';

const SITE = 'https://notofilia.com';
let vite;
let manifest;

before(async () => {
  vite = await createServer({
    root: process.cwd(),
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });
  manifest = await vite.ssrLoadModule('/src/lib/publish-manifest.ts');
});

after(async () => {
  await vite?.close();
});

describe('llms.txt and sitemap share one page list', () => {
  it('keeps the newest 5 news articles and drops the next one', () => {
    const ranked = manifest.newsByPublished();
    const recent = manifest.recentNewsArticles();
    assert.equal(recent.length, 5);
    assert.deepEqual(
      recent.map((article) => article.slug),
      ranked.slice(0, 5).map((article) => article.slug),
    );
    const llms = manifest.llmsTxt();
    const section = llms.split('## Optional')[1];
    assert.ok(section);
    const entries = manifest.llmsEntries().filter((entry) => entry.section === 'news');
    assert.equal(entries.length, 5);
    entries.forEach((entry) => {
      assert.ok(section.includes(`(${SITE}${entry.esPath})`));
      assert.ok(section.includes(`(${SITE}${entry.enPath})`));
    });
    const dropped = ranked[5];
    assert.ok(dropped);
    assert.equal(section.includes(`(${SITE}/noticias/${dropped.slug}/)`), false);
    assert.match(llms, /## Collection/);
    assert.match(llms, /## Optional/);
    assert.match(llms, /llms-full\.txt/);
    assert.match(llms, /api\/catalogue-summary\.json/);
    assert.match(llms, /Spanish is the default and canonical/);
    assert.match(llms, /Nothing for sale/);
  });

  it('lists guides and the glossary hub, and leaves terms and pieces to other files', () => {
    const llms = manifest.llmsTxt();
    const sitemap = manifest.sitemapXml();
    const piece = manifest.cataloguePiecePaths().find((path) => path.startsWith('/coleccion/colombia/'));
    assert.ok(piece);
    assert.equal(llms.includes(`(${SITE}${piece})`), false);
    assert.match(sitemap, new RegExp(piece.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.match(sitemap, /hreflang="es"/);
    assert.match(sitemap, /hreflang="en"/);
    assert.match(sitemap, /hreflang="x-default"/);
    assert.doesNotMatch(manifest.sitemapTxt(), /\/buscar\//);
    assert.match(llms, /\/en\/blog\/best-coin-and-banknote-grading-companies\//);
    assert.match(llms, /\/en\/glossary\//);
    assert.doesNotMatch(llms, /\/glosario\/notafilia\//);
    assert.doesNotMatch(llms, /\/en\/glossary\/notaphily\//);
    for (const path of ['/acerca-de/', '/editorial/', '/contacto/', '/herramientas/numeracion-especial/', '/coleccion/']) {
      assert.equal(manifest.llmsRequiredPaths().includes(path), true, path);
    }
    assert.equal(manifest.llmsRequiredPaths().includes('/glosario/notafilia/'), false);
  });
});
