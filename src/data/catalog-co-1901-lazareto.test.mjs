import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { localizePath } from '../lib/locale-paths.ts';
import { additions, catalogAdditions } from './holdings.ts';

const pieces = readFileSync(new URL('./colombia-coinage-pieces.ts', import.meta.url), 'utf8');

function slicePiece(id, nextId) {
  const start = pieces.indexOf(`id: '${id}'`);
  const end = pieces.indexOf(`id: '${nextId}'`, start);
  assert.ok(start >= 0 && end > start, id);
  return pieces.slice(start, end);
}

describe('Lazaretto 1901 5 and 10 centavos', () => {
  it('registers the unslabbed 5 centavos without a serial or a price', () => {
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/5-centavos-lazareto-1901/', 'en'),
      '/en/collection/colombia-numismatics/5-centavos-lazareto-1901/',
    );
    const piece = slicePiece('5-centavos-lazareto-1901', '10-centavos-lazareto-1901');
    assert.match(piece, /KM# L2 · Restrepo 364 · Hernández Cód\. 304 · Numista N#24866/);
    assert.match(piece, /CINCO CENTAVOS/);
    assert.match(piece, /BOGOTÁ/);
    assert.match(piece, /Numista publica 15\.000/);
    assert.match(piece, /decreto 300/);
    assert.match(piece, /no se pesó ni se midió/);
    assert.match(piece, /Numista llama anverso/);
    assert.doesNotMatch(piece, /cert_number/);
    assert.doesNotMatch(piece, /serial: '/);
    assert.doesNotMatch(piece, /\$\s*\d/);
    assert.doesNotMatch(piece, /US\s*\$/);
    assert.equal(
      additions.filter((row) => row.id === 'co-1901-5-centavos-lazareto').length,
      1,
    );
    assert.equal(
      catalogAdditions.filter((row) => row.id === 'co-1901-5-centavos-lazareto-km-l2').length,
      1,
    );
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/colombia/colombia-lazareto-5-centavos-1901-${side}.jpg`,
          import.meta.url,
        ),
      );
    }
  });

  it('registers the unslabbed 10 centavos as the newest holding', () => {
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/10-centavos-lazareto-1901/', 'en'),
      '/en/collection/colombia-numismatics/10-centavos-lazareto-1901/',
    );
    const piece = slicePiece('10-centavos-lazareto-1901', '2-centavos-lazareto-1921');
    assert.match(piece, /KM# L3 · Restrepo 374 · Hernández Cód\. 305 · Numista N#24880/);
    assert.match(piece, /DIEZ CENTAVOS/);
    assert.match(piece, /BOGOTA/);
    assert.match(piece, /Numista publica 10\.000/);
    assert.match(piece, /sin tilde visible/);
    assert.match(piece, /no se pesó ni se midió/);
    assert.doesNotMatch(piece, /cert_number/);
    assert.doesNotMatch(piece, /serial: '/);
    assert.doesNotMatch(piece, /\$\s*\d/);
    assert.doesNotMatch(piece, /US\s*\$/);
    assert.equal(additions.at(-2)?.id, 'co-1901-5-centavos-lazareto');
    assert.equal(additions.at(-1)?.id, 'co-1901-10-centavos-lazareto');
    assert.equal(additions.at(-1)?.kind, 'coin');
    assert.equal(catalogAdditions.at(-1)?.id, 'co-1901-10-centavos-lazareto-km-l3');
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/colombia/colombia-lazareto-10-centavos-1901-${side}.jpg`,
          import.meta.url,
        ),
      );
    }
  });
});
