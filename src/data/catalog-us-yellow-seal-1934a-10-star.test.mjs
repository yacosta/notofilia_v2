import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { localizePath } from '../lib/locale-paths.ts';
import { additions, catalogAdditions } from './holdings.ts';

const data = readFileSync(new URL('./estados-unidos.ts', import.meta.url), 'utf8');
const faq = readFileSync(new URL('./page-faq.ts', import.meta.url), 'utf8');
const glossary = readFileSync(new URL('./glossary.ts', import.meta.url), 'utf8');
const wwii = readFileSync(new URL('./wwii-emergency-banknotes.ts', import.meta.url), 'utf8');
const esPiece = readFileSync(
  new URL('../pages/coleccion/estados-unidos/10-dolares-sello-amarillo-1934a-estrella/index.astro', import.meta.url),
  'utf8',
);
const enPiece = readFileSync(
  new URL('../pages/en/collection/united-states/10-dollars-yellow-seal-1934a-star/index.astro', import.meta.url),
  'utf8',
);

const noteStart = data.indexOf("id: '10-dolares-sello-amarillo-1934a-estrella'");
const noteEnd = data.indexOf("id: '1-dolar-certificado-plata-1935a'");
const note = data.slice(noteStart, noteEnd);
const printedStart = note.indexOf('printed:');
const printed = note.slice(printedStart, note.indexOf('facts:', printedStart));

describe('US Series 1934A yellow-seal $10 star Fr. 2309★', () => {
  it('records Fr. 2309★ / P#415Y with ordinary replacement serial ★01160539A', () => {
    assert.ok(noteStart > 0);
    assert.ok(noteEnd > noteStart);
    assert.match(note, /chapterId: 'us-silver'/);
    assert.match(note, /pick: 'Fr\. 2309★'/);
    assert.match(note, /friedberg: 'Fr\. 2309★'/);
    assert.match(note, /scwpm: 'P#415Y'/);
    assert.match(note, /serial: '★01160539A'/);
    assert.match(note, /serial_display: '★ 01160539 A'/);
    assert.match(note, /William Alexander Julian/);
    assert.match(note, /Henry Morgenthau Jr\./);
    assert.match(note, /bloque ★–A/);
    assert.match(note, /★–A block/);
    assert.match(note, /★01008001A–★01284000A/);
    assert.match(note, /276\.000/);
    assert.match(note, /276,000/);
    assert.match(note, /21\.860\.000/);
    assert.match(note, /21,860,000/);
    assert.match(note, /no son solo el Fr\. 2309★/);
    assert.match(note, /they are not Fr\. 2309★ alone/);
    assert.match(note, /no es un serial bajo/);
    assert.match(note, /not a low serial/);
    assert.match(note, /no se asigna un grado numérico/i);
    assert.match(note, /No numerical grade is assigned/);
    assert.match(note, /Plancha de anverso/);
    assert.match(note, /Face plate/);
    assert.match(note, /164/);
    assert.match(note, /807/);
    assert.match(printed, /★01160539A/);
    assert.match(printed, /★01008001A–★01284000A/);
    assert.doesNotMatch(note, /\$\d{3,}|\$\d+\.\d/);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(additions.at(-1)?.kind, 'banknote');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-sello-amarillo-1934a-estrella/', 'en'),
      '/en/collection/united-states/10-dollars-yellow-seal-1934a-star/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('10-dolares-sello-amarillo-1934a-estrella'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
    assert.match(
      note,
      /united-states-treasury-10-dollars-series-1934a-silver-certificate-north-africa-star-01160539a-front\.jpg/,
    );
    assert.match(
      note,
      /united-states-treasury-10-dollars-series-1934a-silver-certificate-north-africa-star-01160539a-back\.jpg/,
    );
    assert.match(
      note,
      /united-states-treasury-10-dollars-series-1934a-silver-certificate-north-africa-star-01160539a-composite\.jpg/,
    );
    assert.match(note, /width: 1400/);
    assert.match(note, /height: 592/);
  });

  it('names the holding in the Silver Certificates chapter, glossary, FAQ, and WWII case', () => {
    assert.match(data, /10 dólares de sello amarillo serie 1934 A con estrella \(Fr\. 2309★\), serial ★01160539A/);
    assert.match(data, /Series 1934A yellow-seal \$10 star \(Fr\. 2309★\), serial ★01160539A/);
    assert.match(faq, /¿Qué es el 10 dólares de sello amarillo serie 1934 A con estrella\?/);
    assert.match(faq, /What is the Series 1934A yellow-seal \$10 star note\?/);
    assert.match(faq, /serial ★01160539A/);
    assert.match(glossary, /10 dólares Fr\. 2309★, serial ★01160539A/);
    assert.match(glossary, /\$10 Fr\. 2309★, serial ★01160539A/);
    assert.match(wwii, /WWII_YELLOW_SEAL_10_STAR_NOTE_ID/);
    assert.match(wwii, /10-dolares-sello-amarillo-1934a-estrella/);
    assert.match(wwii, /★01160539A/);
  });
});
