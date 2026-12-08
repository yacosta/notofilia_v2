import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

function astroFiles(dir, found = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) astroFiles(path, found);
    else if (name.endsWith('.astro')) found.push(path);
  }
  return found;
}

describe('executable inline scripts', () => {
  it('keeps is:inline only on external script tags and does not use define:vars', () => {
    const root = new URL('../', import.meta.url);
    const files = astroFiles(root.pathname);
    const offenders = [];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      if (text.includes('define:vars')) offenders.push(`${file} define:vars`);
      for (const tag of text.matchAll(/<script\b[^>]*>/g)) {
        const open = tag[0];
        if (!open.includes('is:inline')) continue;
        if (!/\ssrc=/.test(open)) offenders.push(`${file} ${open}`);
      }
    }
    assert.deepEqual(offenders, []);
  });
});
