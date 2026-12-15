import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { localizePath } from './locale-paths.ts';

const articles = JSON.parse(readFileSync(new URL('../data/blog-articles.json', import.meta.url), 'utf8'));
const layout = readFileSync(new URL('../layouts/Layout.astro', import.meta.url), 'utf8');
const errorPage = readFileSync(new URL('../pages/404.astro', import.meta.url), 'utf8');
const enErrorPage = readFileSync(new URL('../pages/en/404.astro', import.meta.url), 'utf8');
const wrangler = readFileSync(new URL('../../wrangler.jsonc', import.meta.url), 'utf8');
const seoSource = readFileSync(new URL('./seo.ts', import.meta.url), 'utf8');
const manifestSource = readFileSync(new URL('./publish-manifest.ts', import.meta.url), 'utf8');
const robots = readFileSync(new URL('../../public/robots.txt', import.meta.url), 'utf8');

describe('robots.txt AI and search crawlers', () => {
  it('allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended, OAI-SearchBot, and Bingbot', () => {
    for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'OAI-SearchBot', 'Bingbot']) {
      assert.match(robots, new RegExp(`User-agent: ${bot}`));
    }
    assert.match(robots, /User-agent: \*\s+Allow: \//m);
    assert.doesNotMatch(robots, /^\s*Disallow:/m);
    assert.doesNotMatch(robots, /Disallow:\s*\/buscar/);
    assert.doesNotMatch(robots, /Disallow:\s*\/en\/search/);
  });
});

describe('llms.txt and grading-guide SEO copy', () => {
  const grading = articles.find((article) => article.slug === 'mejores-empresas-certificacion-monedas-billetes');

  it('keeps the grading guide in llms.txt and lists glossary, guides, and country catalogues', () => {
    assert.ok(grading);
    assert.match(manifestSource, /'Glossary'/);
    assert.match(manifestSource, /sectionBlock\('Guides'/);
    assert.match(manifestSource, /## Optional/);
    assert.match(manifestSource, /RECENT_NEWS_LIMIT = 5/);
    assert.match(manifestSource, /newsArticles/);
    assert.match(manifestSource, /Private bilingual catalogue of historic banknotes/);
    assert.match(manifestSource, /\$\{SITE_URL\}\/sitemap\.txt/);
    assert.match(manifestSource, /llms-full\.txt/);
    assert.match(seoSource, /llmsCountryCatalogues/);
    assert.match(seoSource, /export \{ llmsTxt \}/);
    assert.match(grading.seoTitle.es, /PMG, PCGS y NGC/);
    assert.match(grading.seoTitle.en, /PMG, PCGS, and NGC/);
    assert.equal(articles.some((article) => article.slug === 'como-se-valora-un-billete-colombiano'), true);
  });

  it('maps the grading-guide href pair used in llms.txt and the sitemap', () => {
    assert.ok(grading);
    assert.equal(
      localizePath(grading.href, 'en'),
      '/en/blog/best-coin-and-banknote-grading-companies/',
    );
  });
});

describe('self-canonical and real HTTP 404', () => {
  it('emits a self-referencing canonical in Layout for every page type', () => {
    assert.match(layout, /<link rel="canonical" href=\{canonical\} \/>/);
    assert.match(layout, /const canonical = new URL\(pathname, SITE_URL\)\.href/);
  });

  it('serves locale 404 pages through Cloudflare not_found_handling', () => {
    assert.match(errorPage, /ErrorPage locale="es"/);
    assert.match(enErrorPage, /ErrorPage locale="en"/);
    assert.match(wrangler, /"not_found_handling": "404-page"/);
  });
});
