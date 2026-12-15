import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { register } from 'node:module';
import { describe, it } from 'node:test';
import { additions, catalogAdditions } from './holdings.ts';
import { localizePath } from '../lib/locale-paths.ts';
import { META_DESCRIPTION_MAX } from '../lib/piece-seo.ts';

register(new URL('../lib/resolve-ts-hook.mjs', import.meta.url));

const { noteById } = await import('./estados-unidos.ts');

const note = noteById('15-centavos-fraccional-1869');
const data = readFileSync(new URL('./estados-unidos.ts', import.meta.url), 'utf8');
const chapterStart = data.indexOf("id: 'us-fractional'");
const chapter = data.slice(chapterStart, data.indexOf("id: 'us-national'"));
const faq = readFileSync(new URL('./page-faq.ts', import.meta.url), 'utf8');
const esPiece = readFileSync(
  new URL('../pages/coleccion/estados-unidos/15-centavos-fraccional-1869/index.astro', import.meta.url),
  'utf8',
);
const enPiece = readFileSync(
  new URL(
    '../pages/en/collection/united-states/15-cents-fractional-currency-1869/index.astro',
    import.meta.url,
  ),
  'utf8',
);
const stem = 'united-states-fractional-15-cents-fourth-issue-columbia-fr1269';

describe('US Fourth Issue Fractional Currency 15¢ Fr. 1269', () => {
  it('records Fr. 1269 / P#116c with no invented serial and the violet-fiber fingerprint', () => {
    assert.ok(note);
    assert.equal(note.chapterId, 'us-fractional');
    assert.equal(note.serial, '—');
    assert.match(note.no_serial_reason, /not printed with a serial/i);
    assert.equal(note.pick, 'P#116c · N#213520');
    assert.equal(note.friedberg, 'Fr. 1269');
    assert.equal(note.cert_number, undefined);
    assert.match(note.signatures.es, /Allison/);
    assert.match(note.signatures.en, /Spinner/);
    assert.match(note.description.es, /Columbia/);
    assert.match(note.description.en, /AMERICAN BANK NOTE/);
    assert.match(note.description.es, /Fr\. 1269 provisional|Friedberg 1269 provisional|provisional/);
    assert.match(note.description.en, /Friedberg 1269 provisional|Fr\. 1269 provisional/);
    assert.match(note.printed.es, /368\.720\.079/);
    assert.match(note.printed.en, /368,720,079/);
    assert.match(note.unclaimed.map((item) => item.es).join('\n'), /provisional/);
    assert.match(note.unclaimed.map((item) => item.en).join('\n'), /provisional/);
    assert.match(note.unclaimed.map((item) => item.es).join('\n'), /No se publica un precio/);
    assert.match(note.unclaimed.map((item) => item.en).join('\n'), /No price/);
    const prose = [
      note.lead.es,
      note.lead.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      note.population.es,
      note.population.en,
    ].join('\n');
    assert.doesNotMatch(prose, /\b(hammer|realized|asking)\b/i);
    assert.equal(note.metaDescription.es.length <= META_DESCRIPTION_MAX, true);
    assert.equal(note.metaDescription.en.length <= META_DESCRIPTION_MAX, true);
    assert.match(chapter, /Ya tiene ficha el 15 centavos/);
    assert.match(chapter, /Fourth Issue 15¢/);
    assert.match(faq, /¿Qué es el 15 centavos Fractional Currency Fr\. 1269\?/);
    assert.match(faq, /What is the Fractional Currency 15¢ Fr\. 1269\?/);
    assert.equal(additions.filter((row) => row.id === 'us-15-centavos-fraccional-1869').length, 1);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(additions.at(-1)?.kind, 'banknote');
    assert.equal(catalogAdditions.filter((row) => row.id === 'us-15-centavos-fraccional-1869').length, 1);
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
  });

  it('names the scans for search and keeps the supplied frame', () => {
    for (const side of ['front', 'back', 'composite']) {
      const file = new URL(`../../catalog-src/catalog/united-states/${stem}-${side}.jpg`, import.meta.url);
      assert.equal(existsSync(file), true, side);
      assert.match(note.images[side], new RegExp(`${stem}-${side}\\.jpg$`));
    }
    assert.equal(note.images.width, 1024);
    assert.equal(note.images.height, 768);
  });

  it('keeps thin ES and EN routes', () => {
    assert.equal(
      localizePath(note.path, 'en'),
      '/en/collection/united-states/15-cents-fractional-currency-1869/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('15-centavos-fraccional-1869'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
    assert.match(note.description.es, /No es el scrip de Baraboo/);
    assert.match(note.description.en, /It is not the Baraboo/);
  });
});
