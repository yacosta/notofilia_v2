import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { jsonForScript } from './json-script.ts';

describe('json for a non-executable script', () => {
  it('escapes characters that would close a script tag', () => {
    const encoded = jsonForScript({ note: '</script><img alt="&">' });
    assert.equal(encoded.includes('<'), false);
    assert.equal(encoded.includes('>'), false);
    assert.equal(encoded.includes('&'), false);
    assert.equal(JSON.parse(encoded).note, '</script><img alt="&">');
  });
});
