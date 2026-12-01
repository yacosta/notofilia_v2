import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { handleConsentRequest, hashVisitorId, resetConsentRateForTests, CONSENT_ISOLATE_LIMIT } from './consent.ts';

const VID = '22222222-2222-4222-8222-222222222222';

function createEnv(inserted, state = {}) {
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
              async first() {
                if (sql.includes('WHERE visitor_hash') && sql.includes('ORDER BY id DESC')) return state.latest ?? null;
                if (sql.includes('COUNT(*)') && sql.includes('visitor_hash')) return { n: state.visitorCount ?? 0 };
                if (sql.includes('COUNT(*)')) return { n: state.minuteCount ?? 0 };
                if (sql.includes('ORDER BY id DESC')) return state.newest ?? null;
                return null;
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
    resetConsentRateForTests();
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

  it('does not insert a repeat of the same decision', async () => {
    resetConsentRateForTests();
    const inserted = [];
    const env = createEnv(inserted, {
      latest: { analytics: 1, advertising: 0, config_version: 1, language: 'es', source: 'banner' },
    });
    const response = await handleConsentRequest(
      post({ visitorId: VID, analytics: true, advertising: false, version: 1, language: 'es', source: 'banner' }),
      env,
    );
    assert.equal(response.status, 204);
    assert.equal(inserted.length, 0);
  });

  it('stops a burst before it writes, and stops when the visitor or the table is full', async () => {
    resetConsentRateForTests();
    const inserted = [];
    const body = { visitorId: VID, analytics: false, advertising: false, version: 1, language: 'en', source: 'banner' };
    const fullVisitor = await handleConsentRequest(post(body), createEnv(inserted, { visitorCount: 20 }));
    assert.equal(fullVisitor.status, 429);
    const hotMinute = await handleConsentRequest(post(body), createEnv(inserted, { minuteCount: 40 }));
    assert.equal(hotMinute.status, 429);
    const fullTable = await handleConsentRequest(post(body), createEnv(inserted, { newest: { id: 20000 } }));
    assert.equal(fullTable.status, 429);
    assert.equal(inserted.length, 0);

    resetConsentRateForTests();
    const flooded = [];
    for (let i = 0; i < CONSENT_ISOLATE_LIMIT + 1; i++) {
      flooded.push(
        await handleConsentRequest(
          post(body, { 'cf-connecting-ip': '203.0.113.9' }),
          createEnv(inserted),
        ),
      );
    }
    assert.equal(flooded[CONSENT_ISOLATE_LIMIT].status, 429);
    assert.equal(JSON.stringify(await flooded[CONSENT_ISOLATE_LIMIT].json()).includes('203.0.113.9'), false);
  });

  it('rejects a cross-origin post and a non-POST', async () => {
    resetConsentRateForTests();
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
