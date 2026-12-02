import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { PRIVACY_UPDATED, privacyCopy, privacyPath } from './privacy.ts';

describe('privacy policy', () => {
  it('pairs the same sections in Spanish and English and stays inside the meta limits', () => {
    assert.deepEqual(
      privacyCopy.es.sections.map((section) => section.id),
      privacyCopy.en.sections.map((section) => section.id),
    );
    assert.equal(privacyPath('es'), '/politica-privacidad-cookies/');
    assert.equal(privacyPath('en'), '/en/privacy-cookies/');
    assert.equal(PRIVACY_UPDATED, '2026-12-01');
    for (const locale of ['es', 'en']) {
      const copy = privacyCopy[locale];
      assert.ok(copy.metaDescription.length <= 165, `${locale} description ${copy.metaDescription.length}`);
      assert.ok(copy.metaTitle.length <= 70, `${locale} title ${copy.metaTitle.length}`);
      const text = JSON.stringify(copy.sections);
      assert.match(text, /TODO\(yezid\)/);
      assert.equal(text.includes('TODO(owner)'), false);
      assert.equal(/@[a-z0-9.-]+\.(com|co)/i.test(text), false);
    }
  });

  it('gives the cookie table five columns in both languages', () => {
    for (const locale of ['es', 'en']) {
      const table = privacyCopy[locale].sections.find((section) => section.id === 'cookies')?.table;
      assert.ok(table);
      assert.equal(table.headers.length, 5);
      for (const row of table.rows) assert.equal(row.length, 5);
    }
  });

  it('publishes a GPC well-known file dated with the policy', () => {
    const file = JSON.parse(readFileSync(new URL('../../public/.well-known/gpc.json', import.meta.url), 'utf8'));
    assert.equal(file.gpc, true);
    assert.equal(file.lastUpdate, PRIVACY_UPDATED);
  });
});
