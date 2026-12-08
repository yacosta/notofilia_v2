import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  allowCspReport,
  compactCspReports,
  handleCspReport,
  resetCspRateForTests,
  stripUrlQuery,
} from './csp-report.ts';

describe('csp report compaction', () => {
  it('drops query strings from legacy and reporting-api bodies', () => {
    assert.equal(stripUrlQuery('https://notofilia.com/contacto/?email=a@b.com'), 'https://notofilia.com/contacto/');
    assert.equal(stripUrlQuery('inline'), 'inline');
    assert.equal(stripUrlQuery('data:text/html,secret'), 'data:');
    const legacy = compactCspReports(
      JSON.stringify({
        'csp-report': {
          'document-uri': 'https://notofilia.com/buscar/?q=secret',
          'violated-directive': 'script-src-elem',
          'blocked-uri': 'https://evil.example/a.js?token=1',
        },
      }),
    );
    assert.deepEqual(legacy, [
      {
        directive: 'script-src-elem',
        blocked: 'https://evil.example/a.js',
        document: 'https://notofilia.com/buscar/',
      },
    ]);
    const modern = compactCspReports(
      JSON.stringify([
        {
          type: 'csp-violation',
          url: 'https://notofilia.com/?utm=1',
          body: {
            documentURL: 'https://notofilia.com/?utm=1',
            effectiveDirective: 'script-src',
            blockedURL: 'inline',
          },
        },
      ]),
    );
    assert.equal(modern[0].directive, 'script-src');
    assert.equal(modern[0].blocked, 'inline');
    assert.equal(modern[0].document, 'https://notofilia.com/');
  });
});

describe('csp report endpoint', () => {
  it('returns 204 for a small report and rejects the wrong method, type, and size', async () => {
    resetCspRateForTests();
    const ok = await handleCspReport(
      new Request('https://notofilia-v2.yacosta.workers.dev/csp-report', {
        method: 'POST',
        headers: { 'content-type': 'application/csp-report', 'cf-connecting-ip': '203.0.113.8' },
        body: JSON.stringify({
          'csp-report': {
            'document-uri': 'https://notofilia.com/',
            'violated-directive': 'script-src',
            'blocked-uri': 'inline',
          },
        }),
      }),
    );
    assert.equal(ok.status, 204);
    assert.equal(ok.headers.get('cache-control'), 'no-store');
    assert.equal(ok.headers.get('x-robots-tag'), 'noindex');

    const get = await handleCspReport(new Request('https://notofilia.com/csp-report/'));
    assert.equal(get.status, 405);

    const type = await handleCspReport(
      new Request('https://notofilia.com/csp-report', {
        method: 'POST',
        headers: { 'content-type': 'text/plain', 'cf-connecting-ip': '203.0.113.9' },
        body: 'nope',
      }),
    );
    assert.equal(type.status, 415);

    const huge = await handleCspReport(
      new Request('https://notofilia.com/csp-report', {
        method: 'POST',
        headers: {
          'content-type': 'application/reports+json',
          'content-length': '20000',
          'cf-connecting-ip': '203.0.113.10',
        },
        body: 'x'.repeat(11000),
      }),
    );
    assert.equal(huge.status, 413);
  });

  it('rate-limits a single address', async () => {
    resetCspRateForTests();
    const key = 'test-client';
    for (let i = 0; i < 30; i++) assert.equal(allowCspReport(key, 1_000), true);
    assert.equal(allowCspReport(key, 1_000), false);
    assert.equal(allowCspReport(key, 1_000 + 60_000), true);
  });
});
