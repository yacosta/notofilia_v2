import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { stagingRobotsHeaders } from './staging-headers.ts';

describe('staging robots headers', () => {
  it('noindexes every host that is not production', () => {
    assert.deepEqual(stagingRobotsHeaders('notofilia-v2.yacosta.workers.dev'), {
      'X-Robots-Tag': 'noindex, nofollow',
    });
    assert.deepEqual(stagingRobotsHeaders('dev.notofilia.com'), { 'X-Robots-Tag': 'noindex, nofollow' });
    assert.deepEqual(stagingRobotsHeaders('preview.pages.dev'), { 'X-Robots-Tag': 'noindex, nofollow' });
    assert.deepEqual(stagingRobotsHeaders('localhost'), { 'X-Robots-Tag': 'noindex, nofollow' });
    assert.deepEqual(stagingRobotsHeaders('notofilia.com'), {});
    assert.deepEqual(stagingRobotsHeaders('www.notofilia.com'), {});
  });
});
