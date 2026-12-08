import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

/**
 * Mirrors the branch in current gtag.js: a real array is not a gtag command.
 * An Arguments object is. See Nb() and the dataLayer message loop.
 */
function gtagQueueKind(item) {
  if (Array.isArray(item)) return 'array';
  const isArguments =
    Object.prototype.toString.call(item) === '[object Arguments]' ||
    Object.prototype.hasOwnProperty.call(item, 'callee');
  return isArguments ? 'command' : 'message';
}

describe('gtag consent queue', () => {
  it('pushes arguments objects so gtag.js runs consent, set, and config', async () => {
    const w = {};
    globalThis.window = w;
    await import('./gtag-consent-default.ts');
    const layer = w.dataLayer;
    assert.equal(layer.length, 2);
    for (const item of layer) {
      assert.equal(gtagQueueKind(item), 'command');
    }
    assert.equal(layer[0][0], 'consent');
    assert.equal(layer[0][1], 'default');
    assert.equal(layer[0][2].analytics_storage, 'denied');
    assert.equal(layer[0][2].ad_storage, 'denied');
    assert.equal(layer[0][2].ad_user_data, 'denied');
    assert.equal(layer[0][2].ad_personalization, 'denied');
    assert.equal(layer[0][2].wait_for_update, 500);
    assert.deepEqual([layer[1][0], layer[1][1], layer[1][2]], ['set', 'ads_data_redaction', true]);

    w.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });
    w.gtag('js', new Date());
    w.gtag('config', 'G-M5T95FWH2Z');
    assert.equal(layer.length, 5);
    for (const item of layer) {
      assert.equal(gtagQueueKind(item), 'command');
    }
    assert.equal(layer[2][0], 'consent');
    assert.equal(layer[2][1], 'update');
    assert.equal(layer[2][2].analytics_storage, 'granted');
    assert.equal(layer[3][0], 'js');
    assert.equal(layer[4][0], 'config');
    assert.equal(layer[4][1], 'G-M5T95FWH2Z');
  });
});
