import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { handleConsentRequest, hashVisitorId } from './consent.ts';

const VID = '22222222-2222-4222-8222-222222222222';

function createEnv(inserted) {
  return {
    CONSENT_HASH_SALT: 'test-salt',
    COMMENTS_DB: {
      prepare(sql) {
        return {
          bind(...args) {
            return {
              async run() {
                inserted.push({ sql, args });
              },
            };
          },
        };
      },
    },
  };
}

function post(body, headers = {}) {
  return new Request('https://notofilia.com/api/consent', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin: 'https://notofilia.com',
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

describe('consent log', () => {
  it('stores a hash and the category choices, not the raw id or an email', async () => {
    const inserted = [];
    const response = await handleConsentRequest(
      post({
        visitorId: VID,
        analytics: true,
        advertising: false,
        version: 1,
        language: 'es',
        source: 'banner',
        email: 'person@example.com',
        ip: '203.0.113.5',
      }),
      createEnv(inserted),
    );
    assert.equal(response.status, 204);
    assert.equal(inserted.length, 1);
    const args = inserted[0].args;
    const expected = await hashVisitorId(VID, 'test-salt');
    assert.equal(args[0], expected);
    assert.notEqual(args[0], VID);
    assert.deepEqual(args.slice(1), [1, 0, 1, 'es', 'banner']);
    assert.equal(JSON.stringify(args).includes('person@example.com'), false);
    assert.equal(JSON.stringify(args).includes('203.0.113.5'), false);
    assert.match(inserted[0].sql, /necessary/);
  });

  it('rejects a cross-origin post and a non-POST', async () => {
    const inserted = [];
    const env = createEnv(inserted);
    const cross = await handleConsentRequest(
      post({ visitorId: VID, analytics: false, advertising: false, version: 1, language: 'en', source: 'gpc' }, {
        origin: 'https://example.com',
      }),
      env,
    );
    assert.equal(cross.status, 403);
    const get = await handleConsentRequest(new Request('https://notofilia.com/api/consent'), env);
    assert.equal(get.status, 405);
    assert.equal(inserted.length, 0);
  });
});
