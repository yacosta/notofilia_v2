import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { additions, catalogAdditions } from './holdings.ts';
import { seriesCopy, colombiaChapters } from './colombia.ts';
import { localizePath } from '../lib/locale-paths.ts';
import { errorNoteCards } from './colombia-errors.ts';
import {
  noteById,
  notePieces,
  noteSerialLine,
  seriesCardGroupsForChapter,
  seriesCardHref,
  seriesCardsForChapter,
} from './colombia-notes.ts';

const notePageSource = readFileSync(
  new URL('../components/catalog/ColombiaNotePage.astro', import.meta.url),
  'utf8',
);

describe('Colombia Emberá 1994 series card grouping', () => {
  it('keeps two physical pieces and one type-level serial line', () => {
    const note = noteById('10000-pesos-1994');
    assert.ok(note);
    const pieces = notePieces(note);
    assert.equal(pieces.length, 2);
    assert.equal(pieces[0].serial, '00113227');
    assert.equal(pieces[1].serial, '00249902');
    assert.equal(noteSerialLine(note), '00113227 / 00249902');
    assert.equal(
      additions.filter((row) => row.id.startsWith('co-1994-10000-pesos-')).length,
      2,
    );
    assert.equal(
      catalogAdditions.filter((row) => row.id === 'co-1994-10000-pesos-p437a-b980az').length,
      1,
    );
  });

  it('emits one BanRep series card for Emberá and two for dated 2-pesos pieces', () => {
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const embera = cards.filter((card) => card.note.id === '10000-pesos-1994');
    assert.equal(embera.length, 1);
    assert.equal(embera[0].piece.serial, '00113227 / 00249902');
    assert.equal(embera[0].piece.title.es, '10.000 pesos · reposición estrella · 1994');
    assert.equal(seriesCardHref(embera[0].note, embera[0].piece, 'es'), '/coleccion/colombia/10000-pesos-1994/');
    assert.equal(
      seriesCardHref(embera[0].note, embera[0].piece, 'en'),
      '/en/collection/colombia/10000-pesos-1994/',
    );

    const twoPesos = cards.filter((card) => card.note.id === '2-pesos-oro-1944');
    assert.equal(twoPesos.length, 2);
    assert.equal(twoPesos[0].piece.id, '2-pesos-oro-1944');
    assert.equal(twoPesos[1].piece.id, '2-pesos-oro-1955');
    assert.match(seriesCardHref(twoPesos[0].note, twoPesos[0].piece, 'es'), /#2-pesos-oro-1944$/);
    assert.match(seriesCardHref(twoPesos[1].note, twoPesos[1].piece, 'es'), /#2-pesos-oro-1955$/);
  });

  it('shares one facts block and stacked image ids on the Emberá piece page', () => {
    assert.match(notePageSource, /shareType \? \(/);
    assert.match(notePageSource, /id="facts-heading"/);
    assert.match(notePageSource, /t\.serialsLabel/);
    assert.match(notePageSource, /id=\{piece\.id\}/);
    assert.match(notePageSource, /t\.exampleHeading\} \{piece\.serial\}/);
    assert.doesNotMatch(notePageSource, /shareType && index > 0 && 'mt-14 border-t/);
  });

  it('describes one Emberá ficha with two serials in BanRep chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /una ficha con seriales estrella 00113227 y 00249902/);
    assert.match(chapter.body.en, /one record with star serials 00113227 and 00249902/);
    assert.doesNotMatch(chapter.body.es, /dos reposiciones estrella/);
    assert.doesNotMatch(chapter.body.en, /star replacements 00113227 and 00249902/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /una ficha con seriales estrella 00113227 y 00249902/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /one record with star serials 00113227 and 00249902/);
  });
});

describe('Colombia Dirección Liberal Nacional reconquest bond', () => {
  it('is a political-bond holding, serial 2380, with no invented Pick', () => {
    const note = noteById('bono-reconquista-del-poder-10-pesos-serie-c-2380');
    assert.ok(note);
    assert.equal(note.chapterId, 'bonos-politicos');
    assert.equal(note.serial, '2380');
    assert.equal(note.pick, 'DLN · Serie C');
    assert.match(note.description.es, /talón/);
    assert.match(note.description.es, /CEDULAOS/);
    assert.match(note.description.en, /counterfoil/);
    assert.doesNotMatch(note.pick, /P#|Pick/);
    assert.doesNotMatch(note.scarcity.es, /R\d/);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
    const chapter = colombiaChapters.find((entry) => entry.id === 'bonos-politicos');
    assert.ok(chapter);
    assert.match(chapter.body.es, /N\.º 2380/);
    const cards = seriesCardsForChapter('bonos-politicos');
    assert.equal(cards.length, 1);
    assert.equal(cards[0].note.id, note.id);
  });
});

describe('Colombia MEN 15 centavos student-transport ticket', () => {
  it('is a tiquetes-chapter holding with no serial and no invented Pick', () => {
    const note = noteById('tiquete-estudiantil-15-centavos');
    assert.ok(note);
    assert.equal(note.chapterId, 'tiquetes');
    assert.equal(note.serial, '—');
    assert.match(note.no_serial_reason ?? '', /no serial/i);
    assert.equal(note.pick, 'MEN · 15¢');
    const pieces = notePieces(note);
    assert.equal(pieces.length, 2);
    assert.equal(pieces[0].id, 'tiquete-estudiantil-15-centavos-verde');
    assert.equal(pieces[1].id, 'tiquete-estudiantil-15-centavos-rojo');
    assert.equal(pieces[0].pick, 'MEN · 15¢ verde');
    assert.equal(pieces[1].pick, 'MEN · 15¢ rojo');
    assert.equal(pieces[0].serial, '—');
    assert.equal(pieces[1].serial, '—');
    assert.doesNotMatch(note.description.es, /Decreto 188 de 1969/);
    assert.doesNotMatch(note.description.en, /Decree 188 of 1969/);
    assert.doesNotMatch(pieces[1].description.es, /Decreto 188 de 1969/);
    assert.match(pieces[1].description.es, /EXTERNADO NACIONAL/);
    assert.match(pieces[1].description.es, /Pick 390/);
    assert.match(note.scarcity.es, /tinta roja/);
    assert.match(note.scarcity.en, /red/);
    assert.equal(additions.some((row) => row.id === 'co-men-tiquete-estudiantil-15-centavos-verde'), true);
    assert.equal(additions.some((row) => row.id === 'co-men-tiquete-estudiantil-15-centavos-rojo'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-men-tiquete-estudiantil-15c-verde'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-men-tiquete-estudiantil-15c-rojo'), true);
  });

  it('lists green and red on one page and as two series cards', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'tiquetes');
    assert.ok(chapter);
    assert.match(chapter.body.es, /Esta vitrina no es un billete del Banco de la República ni de la banca libre/);
    assert.match(chapter.body.en, /This case is not a Banco de la República banknote, nor a free-banking banknote/);
    assert.doesNotMatch(chapter.body.es, /Esta vitrina no es papel del Banco/);
    assert.match(chapter.body.es, /tinta verde y la variedad en tinta roja/);
    const cards = seriesCardsForChapter('tiquetes');
    assert.equal(cards.length, 2);
    assert.equal(cards[0].note.id, 'tiquete-estudiantil-15-centavos');
    assert.equal(cards[0].piece.id, 'tiquete-estudiantil-15-centavos-verde');
    assert.equal(cards[1].piece.id, 'tiquete-estudiantil-15-centavos-rojo');
    assert.equal(
      seriesCardHref(cards[0].note, cards[0].piece, 'es'),
      '/coleccion/colombia/tiquete-estudiantil-15-centavos/#tiquete-estudiantil-15-centavos-verde',
    );
    assert.equal(
      seriesCardHref(cards[1].note, cards[1].piece, 'es'),
      '/coleccion/colombia/tiquete-estudiantil-15-centavos/#tiquete-estudiantil-15-centavos-rojo',
    );
    assert.equal(
      seriesCardHref(cards[0].note, cards[0].piece, 'en'),
      '/en/collection/colombia/tiquete-estudiantil-15-centavos/#tiquete-estudiantil-15-centavos-verde',
    );
    assert.match(seriesCopy.es.intro.join(' '), /tinta verde y en tinta roja/);
    assert.match(seriesCopy.en.intro.join(' '), /in green ink and in red ink/);
  });
});

describe('Colombia BanRep 1 peso oro 1959 Boyacá type', () => {
  it('is a distinct Pick 398 circulation note, not Pick 380 or Pick 404', () => {
    const note = noteById('1-peso-oro-1959');
    const note1954 = noteById('1-peso-oro-1954');
    const note1973 = noteById('1-peso-oro-1959-1977');
    assert.ok(note);
    assert.ok(note1954);
    assert.ok(note1973);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 398 · TBB B938');
    assert.equal(note.serial, 'A 60870843');
    assert.notEqual(note.serial, note1954.serial);
    assert.notEqual(note.pick, note1954.pick);
    assert.notEqual(note.pick, note1973.pick);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /BG# 043/);
    assert.match(note.printed.es, /9 de agosto de 1959/);
    assert.match(note.printed.es, /no inventa un BG#/);
    assert.match(note.printed.es, /anverso y reverso/);
    assert.match(note.description.es, /WATERLOW & SONS LIMITED/);
    assert.match(note.description.es, /El pie del anverso y el del reverso/);
    assert.match(note.description.es, /Pick 380/);
    assert.match(note.description.es, /Pick 404/);
    assert.doesNotMatch(note.printed.es, /American Bank Note/);
    assert.doesNotMatch(note.printed.en, /American Bank Note/);
    assert.doesNotMatch(note.description.es, /AMERICAN BANK NOTE COMPANY/);
    assert.doesNotMatch(note.description.en, /AMERICAN BANK NOTE COMPANY/);
    assert.doesNotMatch(note.kicker.es, /ABNC/);
    assert.doesNotMatch(note.scarcity.es, /mixt/);
    assert.doesNotMatch(note.scarcity.en, /mixed/);
    assert.doesNotMatch(note.signatures.es, /Luis Ángel Arango/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.doesNotMatch(publicCopy, /ESTIMADO/);
    assert.equal(additions.some((row) => row.id === 'co-1959-1-peso-oro-60870843'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1959-1-peso-oro-p398'), true);
  });

  it('lists the 1959 1 peso oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /1 peso oro de 1959 \(Pick 398\), serial 60870843/);
    assert.match(chapter.body.en, /1959 1 peso oro \(Pick 398\), serial 60870843/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /1 peso oro de 1959 \(Pick 398\), serial 60870843/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1959 1 peso oro \(Pick 398\), serial 60870843/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const peso1959 = cards.filter((card) => card.note.id === '1-peso-oro-1959');
    assert.equal(peso1959.length, 1);
    assert.equal(peso1959[0].piece.serial, 'A 60870843');
    assert.equal(
      seriesCardHref(peso1959[0].note, peso1959[0].piece, 'es'),
      '/coleccion/colombia/1-peso-oro-1959/',
    );
    assert.equal(
      seriesCardHref(peso1959[0].note, peso1959[0].piece, 'en'),
      '/en/collection/colombia/1-peso-oro-1959/',
    );
  });
});

describe('Colombia BanRep 1 peso Imprenta 1959–1977 (Pick 404e)', () => {
  it('keeps two Pick 404e dated pieces on one page, not the ABNC 1 pesos', () => {
    const note = noteById('1-peso-oro-1959-1977');
    const note1945 = noteById('1-peso-oro-1945');
    const note1954 = noteById('1-peso-oro-1954');
    assert.ok(note);
    assert.ok(note1945);
    assert.ok(note1954);
    assert.equal(noteById('1-peso-oro-1973'), undefined);
    assert.equal(noteById('1-peso-oro-1974'), undefined);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 404e');
    assert.equal(note.serial, '26530968');
    assert.match(note.title.es, /1959–1977/);
    assert.match(note.title.en, /1959–1977/);
    assert.notEqual(note.serial, note1945.serial);
    assert.notEqual(note.serial, note1954.serial);
    assert.notEqual(note.pick, note1945.pick);
    assert.notEqual(note.pick, note1954.pick);
    const pieces = notePieces(note);
    assert.equal(pieces.length, 2);
    assert.equal(pieces[0].id, '1-peso-oro-1973');
    assert.equal(pieces[0].serial, '26530968');
    assert.equal(pieces[1].id, '1-peso-oro-1974');
    assert.equal(pieces[1].serial, '47550075');
    assert.equal(pieces[0].pick, pieces[1].pick);
    assert.doesNotMatch(pieces[0].printed.es, /BG#\s*\d+/);
    assert.match(pieces[0].printed.es, /no publica un BG# adivinado/);
    assert.match(pieces[0].printed.es, /68,3 millones/);
    assert.match(pieces[0].printed.es, /denominación ese año/);
    assert.match(pieces[0].printed.es, /no la tirada de esta fecha/);
    assert.match(pieces[0].scarcity.es, /68,3 millones/);
    assert.match(pieces[0].scarcity.es, /denominación-año/);
    assert.match(pieces[0].description.es, /No hay asterisco/);
    assert.match(pieces[0].description.es, /no es reposición/);
    assert.match(pieces[0].description.es, /47550075/);
    assert.match(pieces[0].printed.es, /Cód\. 76/);
    assert.match(pieces[0].printed.en, /Cód\. 76/);
    assert.match(pieces[0].printed.es, /Cód\. 81/);
    assert.match(pieces[0].description.es, /Cód\. 76/);
    assert.match(pieces[0].description.en, /Hernández 76/);
    assert.match(pieces[0].scarcity.es, /Cód\. 76/);
    assert.match(pieces[0].scarcity.es, /No se publican columnas de precios/);
    assert.match(pieces[1].printed.es, /47,2 millones/);
    assert.match(pieces[1].printed.es, /26530968/);
    assert.match(pieces[1].description.es, /47550075/);
    assert.match(pieces[1].printed.es, /Cód\. 79/);
    assert.match(pieces[1].printed.en, /Cód\. 79/);
    assert.match(pieces[1].description.es, /Cód\. 79/);
    assert.match(pieces[1].description.en, /Hernández 79/);
    assert.match(pieces[1].scarcity.es, /Cód\. 79/);
    assert.match(pieces[1].scarcity.es, /20 %/);
    assert.match(pieces[1].scarcity.en, /20%/);
    assert.match(pieces[1].scarcity.es, /No se publican columnas de precios/);
    assert.equal(
      pieces[0].sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    assert.equal(
      pieces[1].sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const hernandez1973 = pieces[0].sources.find((source) => source.href === 'https://en.numista.com/L100183');
    const hernandez1974 = pieces[1].sources.find((source) => source.href === 'https://en.numista.com/L100183');
    assert.ok(hernandez1973?.note);
    assert.ok(hernandez1974?.note);
    assert.match(hernandez1973.note.es, /Cód\. 76/);
    assert.match(hernandez1974.note.es, /Cód\. 79/);
    const publicCopy = [
      ...pieces.flatMap((piece) => [
        piece.printed.es,
        piece.printed.en,
        piece.description.es,
        piece.description.en,
        piece.scarcity.es,
        piece.scarcity.en,
        ...piece.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
      ]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1973-1-peso-oro-26530968'), true);
    assert.equal(additions.some((row) => row.id === 'co-1974-1-peso-oro-47550075'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1973-1-peso-oro-p404e'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1974-1-peso-oro-p404e'), true);
  });

  it('lists both 1973 and 1974 cards on the BanRep series page with hash links', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /1 peso oro de 1973 \(Pick 404e\) y el de 1974 \(Pick 404e\)/);
    assert.match(chapter.body.en, /1973 1 peso oro \(Pick 404e\) and the 1974 \(Pick 404e\)/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /1 peso oro de 1973 \(Pick 404e\) y el de 1974 \(Pick 404e\)/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1973 1 peso oro \(Pick 404e\) and the 1974 \(Pick 404e\)/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const peso = cards.filter((card) => card.note.id === '1-peso-oro-1959-1977');
    assert.equal(peso.length, 2);
    assert.equal(peso[0].piece.id, '1-peso-oro-1973');
    assert.equal(peso[0].piece.serial, '26530968');
    assert.equal(peso[1].piece.id, '1-peso-oro-1974');
    assert.equal(peso[1].piece.serial, '47550075');
    assert.match(seriesCardHref(peso[0].note, peso[0].piece, 'es'), /\/coleccion\/colombia\/1-peso-oro-1959-1977\/#1-peso-oro-1973$/);
    assert.match(seriesCardHref(peso[1].note, peso[1].piece, 'es'), /\/coleccion\/colombia\/1-peso-oro-1959-1977\/#1-peso-oro-1974$/);
    assert.match(seriesCardHref(peso[0].note, peso[0].piece, 'en'), /\/en\/collection\/colombia\/1-peso-oro-1959-1977\/#1-peso-oro-1973$/);
    assert.match(seriesCardHref(peso[1].note, peso[1].piece, 'en'), /\/en\/collection\/colombia\/1-peso-oro-1959-1977\/#1-peso-oro-1974$/);
  });
});

describe('Colombia BanRep 500 pesos oro 1977 ABNC Santander', () => {
  it('is the ordinary Pick 420a of 20 July 1977, serial 038064123', () => {
    const note = noteById('500-pesos-oro-1977');
    assert.ok(note);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 420a · TBB B962a');
    assert.equal(note.serial, '038064123');
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /BG# 389/);
    assert.match(note.printed.en, /BG# 389/);
    assert.match(note.printed.es, /44\.500\.000/);
    assert.match(note.printed.es, /no registra piezas de 500 pesos en 1977/);
    assert.match(note.printed.es, /sustituye la emisión BG# 389/);
    assert.match(note.scarcity.es, /denominación-año|columna empieza en 1988/);
    assert.match(note.description.es, /038064123/);
    assert.match(note.description.es, /Santander/);
    assert.match(note.description.es, /Zipaquirá/);
    assert.match(note.description.en, /Zipaquirá/);
    assert.match(note.description.es, /420b/);
    assert.match(note.printed.es, /Hernández 386|Cód\. 386/);
    assert.match(note.population.es, /2307574-005/);
    assert.match(note.population.es, /sin la designación EPQ/);
    assert.match(note.grade.es, /PMG 64 Choice Uncirculated/);
    assert.doesNotMatch(note.grade.es, /EPQ/);
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      note.population.es,
      note.population.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.doesNotMatch(publicCopy, /€/);
    assert.equal(additions.some((row) => row.id === 'co-1977-500-pesos-oro-038064123'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1977-500-pesos-oro-p420a'), true);
  });

  it('lists the 1977 500 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /500 pesos oro de 1977 \(Pick 420a \/ TBB B962a\), serial 038064123/);
    assert.match(chapter.body.en, /1977 500 pesos oro \(Pick 420a \/ TBB B962a\), serial 038064123/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /500 pesos oro de 1977 \(Pick 420a \/ TBB B962a\), serial 038064123/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1977 500 pesos oro \(Pick 420a \/ TBB B962a\), serial 038064123/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const noteCards = cards.filter((card) => card.note.id === '500-pesos-oro-1977');
    assert.equal(noteCards.length, 1);
    assert.equal(noteCards[0].piece.serial, '038064123');
    assert.equal(noteCards[0].denomination, 500);
    assert.equal(noteCards[0].year, 1977);
    assert.equal(
      seriesCardHref(noteCards[0].note, noteCards[0].piece, 'es'),
      '/coleccion/colombia/500-pesos-oro-1977/',
    );
    assert.equal(
      seriesCardHref(noteCards[0].note, noteCards[0].piece, 'en'),
      '/en/collection/colombia/500-pesos-oro-1977/',
    );
  });
});

describe('Colombia BanRep 2 pesos oro 1976 Imprenta de Billetes', () => {
  it('is the ordinary 20 July 1976 Pick 413b, not the asterisk replacement or the 1977 note', () => {
    const note = noteById('2-pesos-oro-1976');
    const note1977 = noteById('2-pesos-oro-1977');
    assert.ok(note);
    assert.ok(note1977);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 413b');
    assert.equal(note.serial, '00194674');
    assert.notEqual(note.serial, note1977.serial);
    assert.notEqual(note.path, note1977.path);
    assert.equal(notePieces(note).length, 1);
    assert.equal(note.images.width, 1774);
    assert.equal(note.images.height, 887);
    assert.match(note.printed.es, /BG# 096/);
    assert.match(note.printed.en, /BG# 096/);
    assert.match(note.printed.es, /50\.000\.000/);
    assert.match(note.printed.es, /31,1 millones/);
    assert.match(note.printed.es, /no la tirada de esta fecha/);
    assert.match(note.printed.es, /BG# 097/);
    assert.match(note.printed.es, /00108202–00200360/);
    assert.match(note.description.es, /No hay asterisco/);
    assert.match(note.description.es, /no la reposición/);
    assert.match(note.description.es, /00194674/);
    assert.match(note.description.es, /Policarpa/);
    assert.match(note.description.en, /Policarpa/);
    assert.match(note.description.es, /22214695/);
    assert.match(note.description.es, /Pick 390b/);
    assert.match(note.scarcity.es, /31,1 millones/);
    assert.match(note.scarcity.es, /denominación-año/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.match(note.scarcity.es, /B948d/);
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1976-2-pesos-oro-00194674'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1976-2-pesos-oro-p413b'), true);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
  });

  it('lists the 1976 2 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /2 pesos oro de 1976 \(Pick 413b\), serial 00194674/);
    assert.match(chapter.body.en, /1976 2 pesos oro \(Pick 413b\), serial 00194674/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /2 pesos oro de 1976 \(Pick 413b\), serial 00194674/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1976 2 pesos oro \(Pick 413b\), serial 00194674/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const twoPesos1976 = cards.filter((card) => card.note.id === '2-pesos-oro-1976');
    assert.equal(twoPesos1976.length, 1);
    assert.equal(twoPesos1976[0].piece.serial, '00194674');
    assert.equal(twoPesos1976[0].denomination, 2);
    assert.equal(twoPesos1976[0].year, 1976);
    assert.equal(
      seriesCardHref(twoPesos1976[0].note, twoPesos1976[0].piece, 'es'),
      '/coleccion/colombia/2-pesos-oro-1976/',
    );
    assert.equal(
      seriesCardHref(twoPesos1976[0].note, twoPesos1976[0].piece, 'en'),
      '/en/collection/colombia/2-pesos-oro-1976/',
    );
  });
});

describe('Colombia BanRep 2 pesos oro 1977 Imprenta de Billetes', () => {
  it('is a distinct Pick 413b circulation note, not the 1944 or 1955 ABNC 2 pesos', () => {
    const note = noteById('2-pesos-oro-1977');
    const note1944 = noteById('2-pesos-oro-1944');
    assert.ok(note);
    assert.ok(note1944);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 413b');
    assert.equal(note.serial, '22214695');
    assert.notEqual(note.serial, note1944.serial);
    assert.notEqual(note.pick, note1944.pick);
    assert.notEqual(note.path, note1944.path);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /BG# 100/);
    assert.match(note.printed.en, /BG# 100/);
    assert.match(note.printed.es, /50\.000\.000/);
    assert.match(note.printed.es, /118,9 millones/);
    assert.match(note.printed.es, /denominación ese año/);
    assert.match(note.printed.es, /no la tirada de esta fecha/);
    assert.match(note.scarcity.es, /118,9 millones/);
    assert.match(note.scarcity.es, /denominación-año/);
    assert.match(note.description.es, /No hay asterisco/);
    assert.match(note.description.es, /no es reposición/);
    assert.match(note.description.es, /22214695/);
    assert.match(note.description.es, /Policarpa/);
    assert.match(note.description.en, /Policarpa/);
    assert.match(note.description.es, /Pick 390b/);
    assert.match(note.printed.es, /Hernández 104/);
    assert.match(note.printed.en, /Hernández 104/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const hernandez = note.sources.find((source) => source.href === 'https://en.numista.com/L100183');
    assert.ok(hernandez);
    assert.ok(hernandez.note);
    assert.match(hernandez.es, /L100183/);
    assert.match(hernandez.en, /L100183/);
    assert.match(hernandez.note.es, /Hernández 104/);
    assert.match(hernandez.note.en, /Hernández 104/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1977-2-pesos-oro-22214695'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1977-2-pesos-oro-p413b'), true);
  });

  it('lists the 1977 2 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /2 pesos oro de 1977 \(Pick 413b\)/);
    assert.match(chapter.body.en, /1977 2 pesos oro \(Pick 413b\)/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /2 pesos oro de 1977 \(Pick 413b\)/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1977 2 pesos oro \(Pick 413b\)/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const twoPesos1977 = cards.filter((card) => card.note.id === '2-pesos-oro-1977');
    assert.equal(twoPesos1977.length, 1);
    assert.equal(twoPesos1977[0].piece.serial, '22214695');
    assert.equal(
      seriesCardHref(twoPesos1977[0].note, twoPesos1977[0].piece, 'es'),
      '/coleccion/colombia/2-pesos-oro-1977/',
    );
    assert.equal(
      seriesCardHref(twoPesos1977[0].note, twoPesos1977[0].piece, 'en'),
      '/en/collection/colombia/2-pesos-oro-1977/',
    );
  });
});

describe('Colombia Tesorería medio peso oro 1953 Lleritas', () => {
  it('is a distinct Pick 345b Treasury note, not BanRep Pick 384 or the 1948 345a', () => {
    const note = noteById('medio-peso-oro-1953');
    assert.ok(note);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 345b');
    assert.equal(note.serial, 'C 5256707');
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /BG# 012/);
    assert.match(note.printed.en, /BG# 012/);
    assert.match(note.printed.es, /10\.000\.000/);
    assert.match(note.printed.es, /C5256707/);
    assert.match(note.printed.es, /Tesorería/);
    assert.match(note.printed.en, /Treasury/);
    assert.match(note.printed.es, /no hay un total de denominación para 1953/);
    assert.match(note.description.es, /Nariño/);
    assert.match(note.description.en, /Nariño/);
    assert.match(note.description.es, /C5256707/);
    assert.match(note.description.es, /una sola vez/);
    assert.match(note.description.en, /appears once/);
    assert.match(note.description.es, /Pick 384/);
    assert.match(note.description.es, /Pick 397/);
    assert.match(note.description.es, /Pick 345a/);
    assert.match(note.description.es, /DECRETO 404 DE 1953/);
    assert.match(note.kicker.es, /Tesorería/);
    assert.match(note.kicker.en, /Treasury/);
    assert.match(note.scarcity.es, /10\.000\.000/);
    assert.match(note.scarcity.es, /Cód\. 12/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.match(note.scarcity.es, /denominación-año/);
    assert.equal(
      note.sources.some((source) => source.href === 'http://www.banknote.ws/COLLECTION/countries/AME/COL/COL0345.htm'),
      true,
    );
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/catalogue/note205254.html'),
      true,
    );
    assert.equal(note.sources.some((source) => source.href === 'https://en.numista.com/L100183'), true);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1953-medio-peso-oro-c5256707'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1953-medio-peso-oro-p345b'), true);
  });

  it('lists the 1953 medio peso oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /medio peso oro de 1953 de la Tesorería \(Pick 345b\), serial C5256707/);
    assert.match(chapter.body.en, /1953 Treasury ½ peso oro \(Pick 345b\), serial C5256707/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /serial C5256707/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /serial C5256707/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === 'medio-peso-oro-1953');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, 'C 5256707');
    assert.equal(holding[0].denomination, 0.5);
    assert.equal(holding[0].year, 1953);
    assert.ok(cards[0].denomination <= holding[0].denomination);
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/medio-peso-oro-1953/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/medio-peso-oro-1953/',
    );
  });
});

describe('Colombia BanRep 5 pesos oro 1960 TDLR specimen', () => {
  it('is a distinct BanRep specimen with all-zero serials, not the 1983 2.000 pesos', () => {
    const note = noteById('5-pesos-oro-1960');
    const other = noteById('2000-pesos-oro-1983');
    assert.ok(note);
    assert.ok(other);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 405s');
    assert.equal(note.serial, '00000000');
    assert.notEqual(note.serial, other.serial);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.kicker.es, /Espécimen/);
    assert.match(note.kicker.en, /specimen/i);
    assert.match(note.description.es, /BG# 125/);
    assert.match(note.description.en, /BG# 125/);
    assert.doesNotMatch(note.description.es, /murallas de Cartagena/);
    assert.doesNotMatch(note.description.es, /2\.000 pesos oro de 1983/);
    assert.doesNotMatch(note.description.en, /walls of Cartagena/);
    assert.doesNotMatch(note.description.en, /1983 2,000 pesos/);
    assert.doesNotMatch(note.printed.es, /30\.000\.000 de especímenes/);
    assert.match(note.printed.es, /no da una tirada de especímenes/);
    assert.match(note.scarcity.es, /no da tirada de especímenes/);
    assert.match(note.scarcity.es, /82,6 millones|no registra 5 pesos|tabla BanRep de 1960|denominación-año/);
    assert.equal(additions.some((row) => row.id === 'co-1960-5-pesos-oro-specimen-00000000'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1960-5-pesos-oro-p405s'), true);
  });

  it('lists the 1960 specimen on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /espécimen de 5 pesos oro de 1960 \(Pick 405s\)/);
    assert.match(chapter.body.en, /1960 5 pesos oro specimen \(Pick 405s\)/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /espécimen de 5 pesos oro de 1960 \(Pick 405s\)/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1960 5 pesos oro specimen \(Pick 405s\)/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const specimen = cards.filter((card) => card.note.id === '5-pesos-oro-1960');
    assert.equal(specimen.length, 1);
    assert.equal(specimen[0].piece.serial, '00000000');
    assert.equal(
      seriesCardHref(specimen[0].note, specimen[0].piece, 'es'),
      '/coleccion/colombia/5-pesos-oro-1960/',
    );
    assert.equal(
      seriesCardHref(specimen[0].note, specimen[0].piece, 'en'),
      '/en/collection/colombia/5-pesos-oro-1960/',
    );
  });
});

describe('Colombia BanRep 5 pesos oro 1979 IBB asterisk replacement', () => {
  it('is a distinct Cartagena replacement with serial 00141180, not the 1980 ordinary note', () => {
    const note = noteById('5-pesos-oro-1979');
    const ordinary = noteById('5-pesos-oro-1980');
    assert.ok(note);
    assert.ok(ordinary);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 406f · Hernández 156');
    assert.equal(note.serial, '00141180');
    assert.notEqual(note.serial, ordinary.serial);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /Cód\. 156/);
    assert.match(note.printed.en, /Cód\. 156/);
    assert.match(note.printed.es, /00100731–00135113/);
    assert.match(note.printed.es, /no cae en ese intervalo/);
    assert.match(note.printed.es, /109,5 millones de piezas de 5 pesos/);
    assert.match(note.printed.es, /denominación-año/);
    assert.match(note.description.es, /00141180/);
    assert.match(note.description.en, /00141180/);
    assert.match(note.description.es, /asterisco a la izquierda del título GERENTE/);
    assert.match(note.description.en, /asterisk to the left of the title GERENTE/);
    assert.match(note.description.es, /Cód\. 155/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    assert.equal(additions.some((row) => row.id === 'co-1979-5-pesos-oro-00141180'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1979-5-pesos-oro-p406f-h156'), true);
  });

  it('lists the 1979 replacement on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(
      chapter.body.es,
      /reposición de 5 pesos oro de 1979 \(Pick 406f; Hernández 156\), serial 00141180/,
    );
    assert.match(
      chapter.body.en,
      /1979 5 pesos oro replacement \(Pick 406f; Hernández 156\), serial 00141180/,
    );
    assert.doesNotMatch(
      seriesCopy.es.intro.join(' '),
      /reposición de 5 pesos oro de 1979 \(Pick 406f; Hernández 156\), serial 00141180/,
    );
    assert.doesNotMatch(
      seriesCopy.en.intro.join(' '),
      /1979 5 pesos oro replacement \(Pick 406f; Hernández 156\), serial 00141180/,
    );
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '5-pesos-oro-1979');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '00141180');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/5-pesos-oro-1979/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/5-pesos-oro-1979/',
    );
  });
});

describe('Colombia BanRep 5 pesos oro 1980 IBB circulation', () => {
  it('is a distinct Cartagena type with ordinary serial 94658896, not the 1960 Pick 405s specimen', () => {
    const note = noteById('5-pesos-oro-1980');
    const specimen = noteById('5-pesos-oro-1960');
    assert.ok(note);
    assert.ok(specimen);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 406f · TBB B949p');
    assert.equal(note.serial, '94658896');
    assert.notEqual(note.serial, specimen.serial);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /p\. 60/);
    assert.match(note.printed.en, /p\. 60/);
    assert.match(note.description.es, /94658896/);
    assert.match(note.description.en, /94658896/);
    assert.match(note.description.es, /murallas de Cartagena/);
    assert.match(note.description.en, /walls of Cartagena/);
    assert.match(note.description.es, /Rafael Gama Quijano/);
    assert.match(note.description.en, /Rafael Gama Quijano/);
    assert.match(note.description.es, /No hay asterisco entre GERENTE y SECRETARIO/);
    assert.match(note.description.en, /There is no asterisk between GERENTE and SECRETARIO/);
    assert.doesNotMatch(note.printed.es, /49,5 millones de ejemplares para el 1/);
    assert.match(note.printed.es, /50\.000\.000 de ejemplares/);
    assert.match(note.printed.es, /49,5 millones de piezas de 5 pesos/);
    assert.match(note.printed.es, /denominación-año/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    assert.equal(additions.some((row) => row.id === 'co-1980-5-pesos-oro-94658896'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1980-5-pesos-oro-p406f-b949p'), true);
  });

  it('lists the 1980 5 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /5 pesos oro de 1980 \(Pick 406f \/ TBB B949p\), serial 94658896/);
    assert.match(chapter.body.en, /1980 5 pesos oro \(Pick 406f \/ TBB B949p\), serial 94658896/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /5 pesos oro de 1980 \(Pick 406f \/ TBB B949p\), serial 94658896/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1980 5 pesos oro \(Pick 406f \/ TBB B949p\), serial 94658896/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '5-pesos-oro-1980');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '94658896');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/5-pesos-oro-1980/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/5-pesos-oro-1980/',
    );
  });
});

describe('Colombia BanRep 5 pesos oro 1980 IBB asterisk replacement', () => {
  it('is Hernández 158, serial 00011943, not the ordinary 94658896 note', () => {
    const note = noteById('5-pesos-oro-1980-00011943');
    const ordinary = noteById('5-pesos-oro-1980');
    assert.ok(note);
    assert.ok(ordinary);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 406f · Hernández 158');
    assert.equal(note.serial, '00011943');
    assert.notEqual(note.serial, ordinary.serial);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.printed.es, /Cód\. 158/);
    assert.match(note.printed.en, /Cód\. 158/);
    assert.match(note.printed.es, /00000004–00021090/);
    assert.match(note.printed.es, /cae en ese intervalo/);
    assert.match(note.printed.es, /49,5 millones de piezas de 5 pesos/);
    assert.match(note.printed.es, /denominación-año/);
    assert.match(note.description.es, /00011943/);
    assert.match(note.description.en, /00011943/);
    assert.match(note.description.es, /asterisco en el anverso/);
    assert.match(note.description.en, /asterisk on the face/);
    assert.match(note.description.es, /Cód\. 157/);
    assert.match(note.description.es, /San Felipe de Barajas/);
    assert.match(note.description.en, /San Felipe de Barajas/);
    assert.match(note.description.es, /monedas de cobre/);
    assert.match(note.description.en, /copper coins/);
    assert.match(note.description.es, /sin filigrana/);
    assert.match(note.description.en, /no watermark/);
    assert.match(note.description.es, /1,2 millones en 1981/);
    assert.doesNotMatch(note.description.es, /cuproníquel/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    assert.doesNotMatch(note.scarcity.es, /US\$|USD|\$2\.50/);
    assert.equal(additions.some((row) => row.id === 'co-1980-5-pesos-oro-00011943'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1980-5-pesos-oro-p406f-h158'), true);
  });

  it('lists the 1980 replacement on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(
      chapter.body.es,
      /reposición de 5 pesos oro de 1980 \(Pick 406f; Hernández 158\), serial 00011943/,
    );
    assert.match(
      chapter.body.en,
      /1980 5 pesos oro replacement \(Pick 406f; Hernández 158\), serial 00011943/,
    );
    assert.doesNotMatch(
      seriesCopy.es.intro.join(' '),
      /reposición de 5 pesos oro de 1980 \(Pick 406f; Hernández 158\), serial 00011943/,
    );
    assert.doesNotMatch(
      seriesCopy.en.intro.join(' '),
      /1980 5 pesos oro replacement \(Pick 406f; Hernández 158\), serial 00011943/,
    );
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '5-pesos-oro-1980-00011943');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '00011943');
    assert.equal(holding[0].denomination, 5);
    assert.equal(holding[0].year, 1980);
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/5-pesos-oro-1980-00011943/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/5-pesos-oro-1980-00011943/',
    );
  });
});

describe('Colombia BanRep 5 pesos oro 1977 asterisk replacement', () => {
  it('is Hernández 150, serial 00120856, not ordinary B949m', () => {
    const note = noteById('5-pesos-oro-1977');
    const later = noteById('5-pesos-oro-1979');
    const ordinary1980 = noteById('5-pesos-oro-1980');
    const replacement1980 = noteById('5-pesos-oro-1980-00011943');
    const specimen = noteById('5-pesos-oro-1960');
    assert.ok(note);
    assert.ok(later);
    assert.ok(ordinary1980);
    assert.ok(replacement1980);
    assert.ok(specimen);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 406e · Hernández 150');
    assert.equal(note.serial, '00120856');
    assert.notEqual(note.serial, later.serial);
    assert.notEqual(note.serial, ordinary1980.serial);
    assert.notEqual(note.serial, replacement1980.serial);
    assert.notEqual(note.serial, specimen.serial);
    assert.equal(notePieces(note).length, 1);
    assert.ok(note.lead.es.length <= 155);
    assert.ok(note.lead.en.length <= 155);
    assert.equal(note.images.width, 3000);
    assert.equal(note.images.height, 1600);
    assert.match(note.printed.es, /Cód\. 150/);
    assert.match(note.printed.en, /Cód\. 150/);
    assert.match(note.printed.es, /THOMAS DE LA RUE & COMPANY LIMITED/);
    assert.match(note.printed.en, /THOMAS DE LA RUE & COMPANY LIMITED/);
    assert.match(note.printed.es, /Impresos por IBB/);
    assert.match(note.printed.es, /00104171–00194009/);
    assert.match(note.printed.es, /bajo dos pesos/);
    assert.match(note.printed.es, /50 millones de piezas de 5 pesos/);
    assert.match(note.printed.es, /denominación-año/);
    assert.match(note.printed.es, /no inventa una tirada/);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.description.es, /00120856/);
    assert.match(note.description.en, /00120856/);
    assert.match(note.description.es, /asterisco negro dentro de un círculo/);
    assert.match(note.description.en, /asterisk inside a circle/);
    assert.match(note.description.es, /Cód\. 149/);
    assert.match(note.description.es, /Cód\. 151/);
    assert.match(note.description.es, /Hernández 153/);
    assert.match(note.description.es, /BOGOTA COLOMBIA/);
    assert.match(note.description.es, /no se leyó un pie de nombre/);
    assert.match(note.description.es, /Las rúbricas de esta pieza no se leyeron aparte/);
    assert.match(note.description.en, /handwriting on this piece was not read separately/);
    assert.match(note.description.es, /San Felipe de Barajas/);
    assert.match(note.scarcity.es, /0,09 %/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    assert.doesNotMatch(note.scarcity.es, /US\$|USD|\$2\.50|£2/);
    assert.doesNotMatch(note.printed.es, /\$2\.50/);
    assert.equal(additions.some((row) => row.id === 'co-1977-5-pesos-oro-00120856'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1977-5-pesos-oro-p406e-h150'), true);
  });

  it('lists the 1977 replacement on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(
      chapter.body.es,
      /reposición de 5 pesos oro de 1977 \(Pick 406e; Hernández 150\), serial 00120856/,
    );
    assert.match(
      chapter.body.en,
      /1977 5 pesos oro replacement \(Pick 406e; Hernández 150\), serial 00120856/,
    );
    assert.doesNotMatch(
      seriesCopy.es.intro.join(' '),
      /reposición de 5 pesos oro de 1977 \(Pick 406e; Hernández 150\), serial 00120856/,
    );
    assert.doesNotMatch(
      seriesCopy.en.intro.join(' '),
      /1977 5 pesos oro replacement \(Pick 406e; Hernández 150\), serial 00120856/,
    );
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '5-pesos-oro-1977');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '00120856');
    assert.equal(holding[0].denomination, 5);
    assert.equal(holding[0].year, 1977);
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/5-pesos-oro-1977/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/5-pesos-oro-1977/',
    );
  });
});

describe('Colombia BanRep 10 pesos oro 1979 Imprenta de Billetes', () => {
  it('is a distinct Pick 407g circulation note, not the 1976 replacement or the 1943 ABNC 10 pesos', () => {
    const note = noteById('10-pesos-oro-1979');
    const replacement = noteById('10-pesos-oro-1976');
    const note1943 = noteById('10-pesos-oro-1943');
    assert.ok(note);
    assert.ok(replacement);
    assert.ok(note1943);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 407g · TBB B950m');
    assert.equal(note.serial, '98040194');
    assert.notEqual(note.serial, replacement.serial);
    assert.notEqual(note.serial, note1943.serial);
    assert.notEqual(note.pick, replacement.pick);
    assert.notEqual(note.pick, note1943.pick);
    assert.notEqual(note.path, replacement.path);
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no publica un BG# adivinado/);
    assert.match(note.printed.es, /58,75 millones/);
    assert.match(note.printed.es, /denominación ese año/);
    assert.match(note.printed.es, /no la tirada de esta fecha/);
    assert.match(note.scarcity.es, /58,75 millones/);
    assert.match(note.scarcity.es, /denominación-año/);
    assert.match(note.description.es, /No hay asterisco/);
    assert.match(note.description.es, /no es reposición/);
    assert.match(note.description.es, /98040194/);
    assert.match(note.description.es, /Nariño/);
    assert.match(note.description.en, /Nariño/);
    assert.match(note.description.es, /San Agustín/);
    assert.match(note.description.es, /407f/);
    assert.match(note.description.es, /Pick 389b/);
    assert.match(note.printed.es, /Cód\. 205/);
    assert.match(note.printed.en, /Cód\. 205/);
    assert.match(note.printed.es, /Cód\. 206/);
    assert.match(note.description.es, /Cód\. 206/);
    assert.match(note.description.en, /Cód\. 206/);
    assert.match(note.scarcity.es, /Cód\. 205/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const hernandez = note.sources.find((source) => source.href === 'https://en.numista.com/L100183');
    assert.ok(hernandez);
    assert.ok(hernandez.note);
    assert.match(hernandez.es, /L100183/);
    assert.match(hernandez.en, /L100183/);
    assert.match(hernandez.note.es, /Hernández 205/);
    assert.match(hernandez.note.en, /Hernández 205/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1979-10-pesos-oro-98040194'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1979-10-pesos-oro-p407g'), true);
  });

  it('lists the 1979 10 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /10 pesos oro de 1979 \(Pick 407g\), serial 98040194/);
    assert.match(chapter.body.en, /1979 10 pesos oro \(Pick 407g\), serial 98040194/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /10 pesos oro de 1979 \(Pick 407g\), serial 98040194/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1979 10 pesos oro \(Pick 407g\), serial 98040194/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '10-pesos-oro-1979');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '98040194');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/10-pesos-oro-1979/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/10-pesos-oro-1979/',
    );
  });
});

describe('Colombia BanRep 10 pesos oro 1980 Serie AZ Imprenta de Billetes', () => {
  it('is a distinct Pick 407h Serie AZ note with low serial 00000100, not the 1979 407g or asterisk replacement', () => {
    const note = noteById('10-pesos-oro-1980-00000100');
    const ordinary1979 = noteById('10-pesos-oro-1979');
    const replacement1976 = noteById('10-pesos-oro-1976');
    assert.ok(note);
    assert.ok(ordinary1979);
    assert.ok(replacement1976);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 407h · TBB B950o');
    assert.equal(note.serial, '00000100');
    assert.notEqual(note.serial, ordinary1979.serial);
    assert.notEqual(note.serial, replacement1976.serial);
    assert.notEqual(note.pick, ordinary1979.pick);
    assert.notEqual(note.path, ordinary1979.path);
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no publica un BG# adivinado/);
    assert.match(note.printed.es, /65,45 millones/);
    assert.match(note.printed.es, /Serie AZ/);
    assert.match(note.printed.es, /Cód\. 208/);
    assert.match(note.printed.en, /Cód\. 208/);
    assert.match(note.printed.es, /Hernández 207/);
    assert.match(note.printed.es, /Hernández 209/);
    assert.match(note.description.es, /No hay asterisco/);
    assert.match(note.description.es, /sin atribuir reposición/);
    assert.match(note.description.en, /without calling it a replacement/);
    assert.match(note.description.es, /00000100/);
    assert.match(note.description.es, /serial 00000100 es bajo/);
    assert.match(note.scarcity.es, /23 %/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const hernandez = note.sources.find((source) => source.href === 'https://en.numista.com/L100183');
    assert.ok(hernandez);
    assert.ok(hernandez.note);
    assert.match(hernandez.note.es, /Hernández 208/);
    assert.match(hernandez.note.en, /Hernández 208/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1980-10-pesos-oro-00000100'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1980-10-pesos-oro-p407h'), true);
  });

  it('lists the 1980 Serie AZ 10 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /10 pesos oro Serie AZ de 1980 \(Pick 407h\), serial bajo 00000100/);
    assert.match(chapter.body.en, /1980 Series AZ 10 pesos oro \(Pick 407h\), low serial 00000100/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /10 pesos oro Serie AZ de 1980 \(Pick 407h\), serial bajo 00000100/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1980 Series AZ 10 pesos oro \(Pick 407h\), low serial 00000100/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '10-pesos-oro-1980-00000100');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '00000100');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/10-pesos-oro-1980-00000100/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/10-pesos-oro-1980-00000100/',
    );
  });
});

describe('Colombia BanRep 50 pesos oro 1974 Thomas de la Rue', () => {
  it('is a distinct Pick 414a circulation note with serial 2467354822, not the 1984 IBB type', () => {
    const note = noteById('50-pesos-oro-1974');
    const later = noteById('50-pesos-oro-1984');
    assert.ok(note);
    assert.ok(later);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 414a · TBB B953b');
    assert.equal(note.serial, '2467354822');
    assert.notEqual(note.serial, later.serial);
    assert.notEqual(note.pick, later.pick);
    assert.notEqual(note.path, later.path);
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no se publica aquí un BG# adivinado/);
    assert.match(note.printed.es, /100\.000\.000 de ejemplares/);
    assert.match(note.printed.es, /diez dígitos/);
    assert.match(note.printed.es, /no se fuerza a la banda de nueve dígitos/);
    assert.match(note.description.es, /2467354822/);
    assert.match(note.description.es, /THOMAS DE LA RUE/);
    assert.match(note.description.es, /No hay prefijo R/);
    assert.match(note.description.es, /Pick 425/);
    assert.match(note.description.en, /Thomas De La Rue/);
    assert.match(note.scarcity.es, /Hernández 265/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1974-50-pesos-oro-2467354822'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1974-50-pesos-oro-p414a-b953b'), true);
  });

  it('lists the 1974 50 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /50 pesos oro de 1974 \(Pick 414a \/ TBB B953b\), serial 2467354822/);
    assert.match(chapter.body.en, /1974 50 pesos oro \(Pick 414a \/ TBB B953b\), serial 2467354822/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /50 pesos oro de 1974 \(Pick 414a \/ TBB B953b\), serial 2467354822/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1974 50 pesos oro \(Pick 414a \/ TBB B953b\), serial 2467354822/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '50-pesos-oro-1974');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '2467354822');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/50-pesos-oro-1974/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/50-pesos-oro-1974/',
    );
  });
});

describe('Colombia BanRep 50 pesos oro 1984 Imprenta de Billetes', () => {
  it('is a distinct Pick 425a circulation note with ordinary serial 0001806322', () => {
    const note = noteById('50-pesos-oro-1984');
    const twoPesos = noteById('2-pesos-oro-1944');
    assert.ok(note);
    assert.ok(twoPesos);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 425a');
    assert.equal(note.serial, '0001806322');
    assert.notEqual(note.serial, twoPesos.serial);
    assert.notEqual(note.path, twoPesos.path);
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no se publica aquí un BG# adivinado/);
    assert.match(note.printed.es, /100\.000\.000 de ejemplares/);
    assert.match(note.printed.es, /no registra piezas de 50 pesos/);
    assert.match(note.printed.es, /denominación-año/);
    assert.match(note.description.es, /0001806322/);
    assert.match(note.description.en, /0001806322/);
    assert.match(note.description.es, /Camilo Torres/);
    assert.match(note.description.en, /Camilo Torres/);
    assert.match(note.description.es, /ORQUÍDEAS COLOMBIANAS/);
    assert.match(note.description.es, /IMPRENTA DE BILLETES - BOGOTÁ/);
    assert.match(note.description.es, /No hay asterisco entre GERENTE y ABOGADO-SUBGERENTE/);
    assert.match(note.description.en, /There is no asterisk between GERENTE and ABOGADO-SUBGERENTE/);
    assert.match(note.description.es, /Hugo Palacios Mejía/);
    assert.match(note.description.es, /Roberto Salazar Manrique/);
    assert.match(note.description.es, /Pick 390/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1984-50-pesos-oro-0001806322'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1984-50-pesos-oro-p425a'), true);
  });

  it('lists the 1984 50 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /50 pesos oro de 1984 \(Pick 425a\), serial 0001806322/);
    assert.match(chapter.body.en, /1984 50 pesos oro \(Pick 425a\), serial 0001806322/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /50 pesos oro de 1984 \(Pick 425a\), serial 0001806322/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1984 50 pesos oro \(Pick 425a\), serial 0001806322/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '50-pesos-oro-1984');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '0001806322');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/50-pesos-oro-1984/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/50-pesos-oro-1984/',
    );
  });
});

describe('Colombia BanRep 5.000 pesos oro 1992 Imprenta de Billetes', () => {
  it('is a distinct Pick 436A circulation note with ordinary serial 46772124', () => {
    const note = noteById('5000-pesos-oro-1992');
    const later = noteById('5000-pesos-oro-1993');
    assert.ok(note);
    assert.ok(later);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 436A · TBB B974b');
    assert.equal(note.serial, '46772124');
    assert.notEqual(note.serial, later.serial);
    assert.notEqual(note.path, later.path);
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no se publica aquí un BG# adivinado/);
    assert.match(note.printed.es, /96\.500\.000 de ejemplares/);
    assert.match(note.printed.es, /96,9 millones/);
    assert.match(note.printed.es, /denominación/);
    assert.match(note.description.es, /46772124/);
    assert.match(note.description.en, /46772124/);
    assert.match(note.description.es, /Rafael Núñez/);
    assert.match(note.description.es, /Ermita del Cabrero/);
    assert.match(note.description.es, /IMPRENTA DE BILLETES - SANTA FE DE BOGOTÁ/);
    assert.match(note.description.es, /No hay estrella de reposición/);
    assert.match(note.description.en, /There is no replacement star/);
    assert.match(note.description.es, /Francisco José Ortega/);
    assert.match(note.description.es, /Antonio Cerón del Hierro/);
    assert.match(note.description.es, /1914923-003/);
    assert.match(note.description.es, /82210365/);
    assert.match(note.grade.es, /PMG 66 Gem Uncirculated EPQ/);
    assert.match(note.scarcity.es, /Hernández 530/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      note.history?.es,
      note.history?.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1992-5000-pesos-oro-46772124'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1992-5000-pesos-oro-p436a-b974b'), true);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
  });

  it('lists the 1992 5.000 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /5\.000 pesos oro de 1992 \(Pick 436A \/ TBB B974b\), serial 46772124/);
    assert.match(chapter.body.en, /1992 5,000 pesos oro \(Pick 436A \/ TBB B974b\), serial 46772124/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /5\.000 pesos oro de 1992 \(Pick 436A \/ TBB B974b\), serial 46772124/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1992 5,000 pesos oro \(Pick 436A \/ TBB B974b\), serial 46772124/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '5000-pesos-oro-1992');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '46772124');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/5000-pesos-oro-1992/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/5000-pesos-oro-1992/',
    );
  });
});

describe('Colombia BanRep 5.000 pesos oro 1993 Imprenta de Billetes', () => {
  it('is a distinct Pick 436A circulation note with ordinary serial 82210365', () => {
    const note = noteById('5000-pesos-oro-1993');
    const twoThousand = noteById('2000-pesos-oro-1983');
    const tenThousand = noteById('10000-pesos-1994');
    assert.ok(note);
    assert.ok(twoThousand);
    assert.ok(tenThousand);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 436A · TBB B974c');
    assert.equal(note.serial, '82210365');
    assert.notEqual(note.serial, twoThousand.serial);
    assert.notEqual(note.path, twoThousand.path);
    assert.notEqual(note.path, tenThousand.path);
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no se publica aquí un BG# adivinado/);
    assert.match(note.printed.es, /93\.600\.000 de ejemplares/);
    assert.match(note.printed.es, /120,25 millones/);
    assert.match(note.printed.es, /denominación/);
    assert.match(note.description.es, /82210365/);
    assert.match(note.description.en, /82210365/);
    assert.match(note.description.es, /Rafael Núñez/);
    assert.match(note.description.en, /Rafael Núñez/);
    assert.match(note.description.es, /Ermita del Cabrero/);
    assert.match(note.description.es, /IMPRENTA DE BILLETES - SANTA FE DE BOGOTÁ/);
    assert.match(note.description.es, /No hay estrella de reposición/);
    assert.match(note.description.en, /There is no replacement star/);
    assert.match(note.description.es, /Francisco José Ortega/);
    assert.match(note.description.es, /Antonio Cerón del Hierro/);
    assert.match(note.description.es, /Pick 434/);
    assert.match(note.description.es, /José Asunción Silva/);
    assert.match(note.scarcity.es, /no inventa una tirada/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1993-5000-pesos-oro-82210365'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1993-5000-pesos-oro-p436a-b974c'), true);
  });

  it('lists the 1993 5.000 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /5\.000 pesos oro de 1993 \(Pick 436A \/ TBB B974c\), serial 82210365/);
    assert.match(chapter.body.en, /1993 5,000 pesos oro \(Pick 436A \/ TBB B974c\), serial 82210365/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /5\.000 pesos oro de 1993 \(Pick 436A \/ TBB B974c\), serial 82210365/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1993 5,000 pesos oro \(Pick 436A \/ TBB B974c\), serial 82210365/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '5000-pesos-oro-1993');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '82210365');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/5000-pesos-oro-1993/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/5000-pesos-oro-1993/',
    );
  });
});

describe('Colombia BanRep 100 pesos oro 1980 TDLR specimen', () => {
  it('is a distinct BanRep specimen with SPECIMEN Nº 027, not the 1960 or 1983 zero-serial notes', () => {
    const note = noteById('100-pesos-oro-1980');
    const five = noteById('5-pesos-oro-1960');
    const twoThousand = noteById('2000-pesos-oro-1983');
    assert.ok(note);
    assert.ok(five);
    assert.ok(twoThousand);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 418s');
    assert.equal(note.serial, '00000000 · SPECIMEN Nº 027');
    assert.notEqual(note.serial, five.serial);
    assert.notEqual(note.serial, twoThousand.serial);
    assert.notEqual(note.path, five.path);
    assert.notEqual(note.path, twoThousand.path);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.kicker.es, /Espécimen/);
    assert.match(note.kicker.en, /specimen/i);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no se publica aquí un BG# adivinado/);
    assert.match(note.printed.es, /100\.000\.000 de ejemplares/);
    assert.match(note.printed.es, /no da una tirada de especímenes/);
    assert.match(note.printed.es, /no registra producción de 100 pesos/);
    assert.match(note.description.es, /SPECIMEN Nº 027/);
    assert.match(note.description.en, /SPECIMEN Nº 027/);
    assert.match(note.description.es, /418b/);
    assert.match(note.description.es, /Capitolio Nacional/);
    assert.match(note.description.en, /National Capitol/);
    assert.match(note.description.es, /Pick 405s/);
    assert.match(note.description.es, /Pick 430as/);
    assert.match(note.scarcity.es, /no inventa una tirada de especímenes/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1980-100-pesos-oro-specimen-027'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1980-100-pesos-oro-p418s'), true);
  });

  it('lists the 1980 100 pesos oro specimen on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /espécimen de 100 pesos oro de 1980 \(Pick 418s\), SPECIMEN Nº 027/);
    assert.match(chapter.body.en, /1980 100 pesos oro specimen \(Pick 418s\), SPECIMEN Nº 027/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /espécimen de 100 pesos oro de 1980 \(Pick 418s\), SPECIMEN Nº 027/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1980 100 pesos oro specimen \(Pick 418s\), SPECIMEN Nº 027/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const specimen = cards.filter((card) => card.note.id === '100-pesos-oro-1980');
    assert.equal(specimen.length, 1);
    assert.equal(specimen[0].piece.serial, '00000000 · SPECIMEN Nº 027');
    assert.equal(
      seriesCardHref(specimen[0].note, specimen[0].piece, 'es'),
      '/coleccion/colombia/100-pesos-oro-1980/',
    );
    assert.equal(
      seriesCardHref(specimen[0].note, specimen[0].piece, 'en'),
      '/en/collection/colombia/100-pesos-oro-1980/',
    );
  });


  it('records the circulating 1980 100 pesos oro serial 08648220 beside the specimen', () => {
    const note = noteById('100-pesos-oro-1980-08648220');
    assert.ok(note);
    assert.equal(note.serial, '08648220');
    assert.equal(note.pick, 'P# 418b · TBB B958a');
    assert.equal(note.path, '/coleccion/colombia/100-pesos-oro-1980-08648220/');
    assert.notEqual(note.id, '100-pesos-oro-1980');
    assert.equal(additions.some((row) => row.id === 'co-1980-100-pesos-oro-08648220'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1980-100-pesos-oro-p418b-b958a'), true);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const circulating = cards.filter((card) => card.note.id === '100-pesos-oro-1980-08648220');
    assert.equal(circulating.length, 1);
    assert.equal(circulating[0].piece.serial, '08648220');
  });
});

describe('Colombia BanRep 200 pesos oro 1989 IBB specimen', () => {
  it('is a distinct BanRep specimen with control 499, not the 1960, 1980, or 1983 zero-serial notes', () => {
    const note = noteById('200-pesos-oro-1989');
    const five = noteById('5-pesos-oro-1960');
    const hundred = noteById('100-pesos-oro-1980');
    const twoThousand = noteById('2000-pesos-oro-1983');
    assert.ok(note);
    assert.ok(five);
    assert.ok(hundred);
    assert.ok(twoThousand);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 429ds');
    assert.equal(note.serial, '00000000 · 499');
    assert.notEqual(note.serial, five.serial);
    assert.notEqual(note.serial, hundred.serial);
    assert.notEqual(note.serial, twoThousand.serial);
    assert.notEqual(note.path, five.path);
    assert.notEqual(note.path, hundred.path);
    assert.notEqual(note.path, twoThousand.path);
    assert.equal(notePieces(note).length, 1);
    assert.match(note.kicker.es, /Espécimen/);
    assert.match(note.kicker.en, /specimen/i);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no se publica aquí un BG# adivinado/);
    assert.match(note.printed.es, /no da una tirada de especímenes/);
    assert.match(note.printed.es, /122 millones/);
    assert.match(note.description.es, /MUESTRA SIN VALOR/);
    assert.match(note.description.en, /MUESTRA SIN VALOR/);
    assert.match(note.description.es, /499/);
    assert.match(note.description.es, /429d/);
    assert.match(note.description.es, /Mutis/);
    assert.match(note.description.en, /Mutis/);
    assert.match(note.description.es, /LA BORDADITA/);
    assert.match(note.description.es, /techo corto/);
    assert.match(note.description.en, /techo corto/);
    assert.match(note.description.es, /techo largo/);
    assert.match(note.description.en, /techo largo/);
    assert.match(note.description.es, /Pick 428/);
    assert.match(note.description.en, /Pick 428/);
    assert.match(note.description.es, /348/);
    assert.match(note.description.en, /349/);
    assert.match(note.backCaption.es, /tejado corto del ala izquierda/);
    assert.match(note.backCaption.en, /short left-wing roof/);
    assert.match(note.scarcity.es, /tejado corto/);
    assert.match(note.scarcity.en, /short roof/);
    assert.match(note.description.es, /IMPRENTA DE BILLETES/);
    assert.match(note.description.es, /Pick 405s/);
    assert.match(note.description.es, /418s Nº 027/);
    assert.match(note.description.es, /430as Nº 030/);
    assert.match(note.scarcity.es, /no inventa una tirada de especímenes/);
    assert.equal(
      note.sources.some(
        (source) => source.href === 'http://www.banknote.ws/COLLECTION/countries/AME/COL/COL0428.htm',
      ),
      true,
    );
    const hernandezRoof = note.sources.find((source) => source.href === 'https://en.numista.com/L100183');
    assert.ok(hernandezRoof?.note);
    assert.match(hernandezRoof.note.es, /348/);
    assert.match(hernandezRoof.note.en, /349/);
    assert.doesNotMatch(note.description.es, /Decreto 188/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1989-200-pesos-oro-specimen-499'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1989-200-pesos-oro-p429ds'), true);
  });

  it('lists the 1989 200 pesos oro specimen on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /espécimen de 200 pesos oro de 1989 \(Pick 429ds\), control 499/);
    assert.match(chapter.body.en, /1989 200 pesos oro specimen \(Pick 429ds\), control 499/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /espécimen de 200 pesos oro de 1989 \(Pick 429ds\), control 499/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1989 200 pesos oro specimen \(Pick 429ds\), control 499/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const specimen = cards.filter((card) => card.note.id === '200-pesos-oro-1989');
    assert.equal(specimen.length, 1);
    assert.equal(specimen[0].piece.serial, '00000000 · 499');
    assert.equal(
      seriesCardHref(specimen[0].note, specimen[0].piece, 'es'),
      '/coleccion/colombia/200-pesos-oro-1989/',
    );
    assert.equal(
      seriesCardHref(specimen[0].note, specimen[0].piece, 'en'),
      '/en/collection/colombia/200-pesos-oro-1989/',
    );
  });
});

describe('Colombia BanRep 20 pesos oro 1983 Imprenta de Billetes', () => {
  it('is a distinct Pick 409d circulation note, not an asterisk replacement', () => {
    const note = noteById('20-pesos-oro-1983');
    assert.ok(note);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 409d · TBB B951l');
    assert.equal(note.serial, '056462955');
    assert.equal(notePieces(note).length, 1);
    assert.doesNotMatch(note.printed.es, /BG#\s*\d+/);
    assert.match(note.printed.es, /no publica un BG# ni una emisión adivinados/);
    assert.match(note.printed.es, /60,5 millones/);
    assert.match(note.printed.es, /denominación ese año/);
    assert.match(note.printed.es, /no la tirada de esta fecha/);
    assert.match(note.scarcity.es, /60,5 millones/);
    assert.match(note.scarcity.es, /denominación-año/);
    assert.match(note.description.es, /No hay asterisco/);
    assert.match(note.description.es, /no es reposición/);
    assert.match(note.description.es, /056462955/);
    assert.match(note.description.es, /Caldas/);
    assert.match(note.description.en, /Caldas/);
    assert.match(note.description.es, /Museo del Oro/);
    assert.match(note.description.es, /409a/);
    assert.match(note.printed.es, /Cód\. 243/);
    assert.match(note.printed.en, /Cód\. 243/);
    assert.match(note.printed.es, /Cód\. 244/);
    assert.match(note.description.es, /Cód\. 244/);
    assert.match(note.description.en, /Cód\. 244/);
    assert.match(note.scarcity.es, /Cód\. 243/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.equal(
      note.sources.some((source) => source.href === 'https://en.numista.com/L100183'),
      true,
    );
    const hernandez = note.sources.find((source) => source.href === 'https://en.numista.com/L100183');
    assert.ok(hernandez);
    assert.ok(hernandez.note);
    assert.match(hernandez.es, /L100183/);
    assert.match(hernandez.en, /L100183/);
    assert.match(hernandez.note.es, /Hernández 243/);
    assert.match(hernandez.note.en, /Hernández 243/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.equal(additions.some((row) => row.id === 'co-1983-20-pesos-oro-056462955'), true);
    assert.equal(catalogAdditions.some((row) => row.id === 'co-1983-20-pesos-oro-p409d'), true);
  });

  it('lists the 1983 20 pesos oro on the BanRep series page and in chapter copy', () => {
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /20 pesos oro de 1983 \(Pick 409d\), serial 056462955/);
    assert.match(chapter.body.en, /1983 20 pesos oro \(Pick 409d\), serial 056462955/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /20 pesos oro de 1983 \(Pick 409d\), serial 056462955/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1983 20 pesos oro \(Pick 409d\), serial 056462955/);
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const holding = cards.filter((card) => card.note.id === '20-pesos-oro-1983');
    assert.equal(holding.length, 1);
    assert.equal(holding[0].piece.serial, '056462955');
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'es'),
      '/coleccion/colombia/20-pesos-oro-1983/',
    );
    assert.equal(
      seriesCardHref(holding[0].note, holding[0].piece, 'en'),
      '/en/collection/colombia/20-pesos-oro-1983/',
    );
  });
});

describe('Colombia 1 peso Tolima 1901 (Cód. 1242)', () => {
  it('distinguishes the 1901 Ibagué treasury cédula from Banco del Tolima of Neiva', () => {
    const note = noteById('1-peso-tolima-1901');
    assert.ok(note);
    assert.equal(note.serial, '060.416');
    assert.equal(note.historyHeading?.es, 'Tesorería y banca libre');
    assert.equal(note.historyHeading?.en, 'Treasury and free banking');
    assert.ok(note.history);
    assert.match(note.description.es, /escritura de 23 de junio de 1881/);
    assert.match(note.description.en, /deed of 23 June 1881/);
    assert.match(note.history.es, /sede en Neiva, no en Ibagué/);
    assert.match(note.history.en, /seated in Neiva, not Ibagué/);
    assert.match(note.history.es, /capital autorizado de 200\.000 pesos/);
    assert.match(note.history.en, /authorized capital of 200,000 pesos/);
    assert.match(note.history.es, /79\.600 pesos suscritos/);
    assert.match(note.history.en, /79,600 pesos subscribed/);
    assert.match(note.history.es, /cuarenta y dos bancos/);
    assert.match(note.history.en, /forty-two banks/);
    assert.match(note.history.es, /1883 —no en 1881/);
    assert.match(note.history.en, /1883 — not 1881/);
    assert.match(note.history.es, /letras de cambio/);
    assert.match(note.history.en, /bills of exchange/);
    assert.match(note.history.es, /no se fusionó/);
    assert.match(note.history.en, /did not merge/);
    assert.doesNotMatch(note.history.es, /Tocaima/);
    assert.doesNotMatch(note.history.en, /Tocaima/);
    assert.doesNotMatch(`${note.history.es}\n${note.description.es}`, /Tocaima/);
    assert.doesNotMatch(`${note.history.en}\n${note.description.en}`, /Tocaima/);
    const hrefs = note.sources.map((source) => source.href);
    assert.equal(hrefs.includes('https://www.mascoleccionismo.com/publicaciones/JAG/JAG-083.pdf'), true);
    assert.equal(
      hrefs.includes('https://repositorio.banrep.gov.co/bitstreams/b82e02f1-24fd-41fa-bc0f-bbe70a0d1671/download'),
      true,
    );
    assert.equal(
      hrefs.includes('https://www.interciencia.net/wp-content/uploads/2022/10/02_6886_A_Andrade_Navia_v47n9_9.pdf'),
      true,
    );
    assert.equal(
      hrefs.includes('https://digitalcollections.library.vanderbilt.edu/islandora/object/islandora%3A10267'),
      true,
    );
    assert.equal(
      hrefs.includes('http://www.scielo.org.co/scielo.php?pid=S0120-25962024000100049&script=sci_arttext'),
      true,
    );
    assert.equal(hrefs.includes('http://hdl.handle.net/10784/7647'), true);
  });
});

describe('Colombia Silva 2010 butterfly-cut error series grouping', () => {
  it('keeps two physical pieces and one type-level serial line', () => {
    const note = noteById('5000-pesos-error-2010');
    assert.ok(note);
    const pieces = notePieces(note);
    assert.equal(pieces.length, 2);
    assert.equal(pieces[0].id, '5000-pesos-error-2010-09629901');
    assert.equal(pieces[1].id, '5000-pesos-error-2010-09636101');
    assert.equal(pieces[0].serial, '09629901');
    assert.equal(pieces[1].serial, '09636101');
    assert.equal(note.serial, '09629901');
    assert.equal(note.shareTypeNarrative, true);
    assert.equal(noteSerialLine(note), '09629901 / 09636101');
    assert.equal(
      additions.filter((row) => row.id.startsWith('co-2010-5000-pesos-error-')).length,
      2,
    );
    assert.equal(additions.some((row) => row.id === 'co-2010-5000-pesos-error-09629901'), true);
    assert.equal(additions.some((row) => row.id === 'co-2010-5000-pesos-error-09636101'), true);
    assert.ok(
      additions.findIndex((row) => row.id === 'co-2010-5000-pesos-error-09629901') >
        additions.findIndex((row) => row.id === 'co-2010-5000-pesos-error-09636101'),
    );
    assert.equal(
      catalogAdditions.filter((row) => row.id === 'co-2010-5000-pesos-error-p452l').length,
      1,
    );
    assert.match(note.lead.es, /09629901 y 09636101/);
    assert.match(note.lead.en, /09629901 and 09636101/);
    assert.match(note.description.es, /09629901 no es 09636101/);
    assert.match(note.description.en, /09629901 is not 09636101/);
    assert.doesNotMatch(note.description.es, /Elvira/);
    assert.doesNotMatch(note.description.en, /Elvira/);
    const publicCopy = [
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      note.lead.es,
      note.lead.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.doesNotMatch(publicCopy, /1[,.]5\s*millon/);
  });

  it('emits two error-grid cards, not one BanRep-style card', () => {
    const cards = errorNoteCards().filter((card) => card.note.id === '5000-pesos-error-2010');
    assert.equal(cards.length, 2);
    assert.equal(cards[0].piece.serial, '09629901');
    assert.equal(cards[1].piece.serial, '09636101');
    assert.equal(cards[0].piece.title.es, '5.000 pesos · error mariposa · 2010 · 09629901');
    assert.equal(cards[1].piece.title.es, '5.000 pesos · error mariposa · 2010 · 09636101');
    const banRepCards = seriesCardsForChapter('banco-de-la-republica').filter(
      (card) => card.note.id === '5000-pesos-error-2010',
    );
    assert.equal(banRepCards.length, 0);
    const note = noteById('5000-pesos-error-2010');
    assert.ok(note);
    assert.equal(seriesCardHref(note, cards[0].piece, 'es'), '/coleccion/colombia/5000-pesos-error-2010/');
    assert.equal(
      seriesCardHref(note, cards[0].piece, 'en'),
      '/en/collection/colombia/5000-pesos-error-2010/',
    );
  });
});

describe('Colombia Banco Hipotecario 1881 ABNC proofs', () => {
  it('records uniface card proofs and does not invent millimetres', () => {
    const note = noteById('5-pesos-banco-hipotecario-1881');
    assert.ok(note);
    assert.equal(note.serial, 'Y 00000');
    assert.ok(note.support);
    assert.ok(note.dimensions);
    assert.match(note.support.es, /cartulina \(card proofs\)/);
    assert.match(note.support.en, /card proofs/);
    assert.match(note.lead.es, /pruebas unifaces sobre cartulina/);
    assert.match(note.lead.en, /uniface card proofs/);
    assert.match(note.description.es, /AMERICAN BANK NOTE COMPANY, NEW YORK/);
    assert.match(note.description.en, /AMERICAN BANK NOTE COMPANY, NEW YORK/);
    assert.match(note.description.es, /cartulina rígida de presentación/);
    assert.match(note.dimensions.es, /no inventa una medida/);
    assert.match(note.dimensions.en, /does not invent a measurement/);
    assert.doesNotMatch(note.dimensions.es, /\d+\s*×\s*\d+/);
    assert.doesNotMatch(note.dimensions.en, /\d+\s*[x×]\s*\d+/);
    assert.match(notePageSource, /t\.supportLabel/);
    assert.match(notePageSource, /t\.dimensionsLabel/);
  });
});

describe('Colombia BanRep 1 peso oro 1940 (Pick 380b)', () => {
  it('records the red Series R note and keeps it distinct from 1945 and 1954', () => {
    const note = noteById('1-peso-oro-1940');
    const note1945 = noteById('1-peso-oro-1945');
    const note1954 = noteById('1-peso-oro-1954');
    assert.ok(note);
    assert.ok(note1945);
    assert.ok(note1954);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 380b · TBB B922b');
    assert.equal(note.serial, 'R 35555693');
    assert.notEqual(note.serial, note1945.serial);
    assert.notEqual(note.serial, note1954.serial);
    assert.match(note.printed.es, /BG# 021/);
    assert.match(note.printed.es, /24\.000\.000/);
    assert.match(note.printed.es, /22\.000\.001–46\.000\.000/);
    assert.match(note.printed.es, /Numista imprime 22\.000\.000/);
    assert.match(note.printed.en, /follows the book/);
    assert.match(note.description.es, /serie R en rojo|describen en rojo/);
    assert.match(note.description.es, /Julio Caro/);
    assert.match(note.description.es, /Mariano Ospina Vásquez/);
    assert.match(note.description.es, /20 DE JULIO DE 1940/);
    assert.match(note.description.es, /cuatro cincos seguidos/);
    assert.match(note.description.en, /four 5s in a row/);
    assert.match(note.scarcity.es, /No se publican columnas de precios/);
    assert.match(note.lead.es, /Pick 380b/);
    assert.match(note.lead.en, /Pick 380b/);
    assert.equal(note.images.front.includes('r35555693-front'), true);
    assert.equal(note.images.back.includes('r35555693-back'), true);
    assert.equal(note.images.composite.includes('r35555693-composite'), true);
    assert.equal(note.images.width, 1672);
    assert.equal(note.images.height, 941);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
    const publicCopy = [
      note.lead.es,
      note.lead.en,
      note.printed.es,
      note.printed.en,
      note.description.es,
      note.description.en,
      note.scarcity.es,
      note.scarcity.en,
      ...note.sources.flatMap((source) => [source.es, source.en, source.note?.es, source.note?.en]),
    ].join('\n');
    assert.doesNotMatch(publicCopy, /US\s*\$/);
    assert.doesNotMatch(publicCopy, /\$\s*\d/);
    assert.doesNotMatch(publicCopy, /ESTIMADO/);
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /1 peso oro de 1940 \(Pick 380b\), serial 35555693/);
    assert.match(chapter.body.en, /1940 1 peso oro \(Pick 380b\), serial 35555693/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /1 peso oro de 1940 \(Pick 380b\), serial 35555693/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /1940 1 peso oro \(Pick 380b\), serial 35555693/);
  });
});

describe('Banco de la República denomination headings', () => {
  const seriesPage = readFileSync(
    new URL('../components/catalog/ColombiaSeriesPage.astro', import.meta.url),
    'utf8',
  );
  const eraPage = readFileSync(
    new URL('../components/catalog/ColombiaEraPage.astro', import.meta.url),
    'utf8',
  );

  it('groups every BanRep ficha under a face-value heading and leaves other chapters flat', () => {
    const cards = seriesCardsForChapter('banco-de-la-republica');
    const groups = seriesCardGroupsForChapter('banco-de-la-republica');
    const grouped = groups.flatMap((group) => group.cards);
    assert.equal(grouped.length, cards.length);
    assert.deepEqual(
      grouped.map((card) => card.piece.id),
      cards.map((card) => card.piece.id),
    );

    const half = groups[0];
    assert.equal(half.heading?.es, 'Billetes de ½ peso (1923 - 1953)');
    assert.equal(half.heading?.en, '½ peso notes (1923 - 1953)');
    assert.equal(half.cards.length, 1);
    assert.equal(half.cards[0].note.id, 'medio-peso-oro-1953');

    const one = groups.find((group) => group.id === 'banrep-1-peso');
    assert.ok(one);
    assert.equal(one.heading?.es, 'Billetes de 1 peso (1923 - 1977)');
    assert.equal(one.heading?.en, '1 peso notes (1923 - 1977)');
    assert.deepEqual(
      one.cards.map((card) => card.piece.id),
      ['1-peso-oro-1940', '1-peso-oro-1945', '1-peso-oro-1954', '1-peso-oro-1959', '1-peso-oro-1973', '1-peso-oro-1974'],
    );

    const expected = [
      ['banrep-2-pesos', 'Billetes de 2 pesos (1923 - 1983)', '2 peso notes (1923 - 1983)', 4],
      ['banrep-5-pesos', 'Billetes de 5 pesos (1923 - 1981)', '5 peso notes (1923 - 1981)', 5],
      ['banrep-10-pesos', 'Billetes de 10 pesos (1923 - 1980)', '10 peso notes (1923 - 1980)', 4],
      ['banrep-20-pesos', 'Billetes de 20 pesos (1927 - 1983)', '20 peso notes (1927 - 1983)', 1],
      ['banrep-50-pesos', 'Billetes de 50 pesos (1923 - 1986)', '50 peso notes (1923 - 1986)', 2],
      ['banrep-100-pesos', 'Billetes de 100 pesos (1923 - 1991)', '100 peso notes (1923 - 1991)', 2],
      ['banrep-200-pesos', 'Billetes de 200 pesos (1974 - 1992)', '200 peso notes (1974 - 1992)', 1],
      ['banrep-1000-pesos', 'Billetes de 1.000 pesos (finales de los años 1990 - 2012)', '1,000 peso notes (late 1990s - 2012)', 3],
      ['banrep-2000-pesos', 'Billetes de 2.000 pesos (desde los años 1990)', '2,000 peso notes (from the 1990s)', 3],
      ['banrep-5000-pesos', 'Billetes de 5.000 pesos (desde 1995)', '5,000 peso notes (from 1995)', 2],
      ['banrep-10000-pesos', 'Billetes de 10.000 pesos (desde 1995)', '10,000 peso notes (from 1995)', 1],
    ];
    for (const [id, es, en, count] of expected) {
      const group = groups.find((entry) => entry.id === id);
      assert.ok(group, id);
      assert.equal(group.heading?.es, es);
      assert.equal(group.heading?.en, en);
      assert.equal(group.cards.length, count, id);
      assert.ok(group.cards.every((card) => card.note.chapterId === 'banco-de-la-republica'));
    }

    const libre = seriesCardGroupsForChapter('banca-libre');
    assert.equal(libre.length, 1);
    assert.equal(libre[0].heading, null);
    assert.equal(libre[0].cards.length, seriesCardsForChapter('banca-libre').length);

    const fiveHundred = groups.find((group) => group.id === 'banrep-500-pesos');
    assert.ok(fiveHundred);
    assert.equal(fiveHundred.heading?.es, 'Billetes de 500 pesos (1923 - 1993)');
    assert.equal(fiveHundred.heading?.en, '500 peso notes (1923 - 1993)');
    assert.equal(fiveHundred.cards.length, 1);
    assert.equal(fiveHundred.cards[0].note.id, '500-pesos-oro-1977');
    assert.equal(fiveHundred.cards[0].piece.serial, '038064123');

    const modern = seriesCardGroupsForChapter('familias-modernas');
    assert.equal(modern.length, 2);
    assert.equal(modern[0].heading?.es, 'Billetes de 2.000 pesos (desde los años 1990)');
    assert.equal(modern[0].cards[0].note.id, '2000-pesos-2015');
    assert.equal(modern[1].heading?.es, 'Billetes de 20.000 pesos (desde finales de los años 1990)');
    assert.equal(modern[1].heading?.en, '20,000 peso notes (from the late 1990s)');
    assert.equal(modern[1].cards[0].note.id, '20000-pesos-2017');
  });

  it('renders the denomination headings on the Colombia series and era pages', () => {
    assert.match(seriesPage, /seriesCardGroupsForChapter\(chapter\.id\)/);
    assert.match(seriesPage, /ColombiaHoldingGrid/);
    assert.match(eraPage, /seriesCardGroupsForChapter\(chapter\.id\)/);
    assert.match(eraPage, /ColombiaHoldingGrid/);
  });
});

describe('Colombia Gaitán 1,000 pesos, 23 November 2010 (Pick 456m)', () => {
  it('records radar serial 42222224 once, with the Uribe–Tolosa date', () => {
    const note = noteById('1000-pesos-2010');
    assert.ok(note);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 456m / TBB B986m');
    assert.equal(note.serial, '42222224');
    assert.equal(note.images.width, 1448);
    assert.equal(note.images.height, 1086);
    assert.match(note.printed.es, /BG# 439-r\/13/);
    assert.match(note.printed.es, /246,7 millones/);
    assert.match(note.printed.es, /196,1 millones/);
    assert.match(note.printed.en, /246\.7 million/);
    assert.match(note.description.es, /capicúa/);
    assert.match(note.description.en, /radar/i);
    assert.match(note.description.es, /José Tolosa Buitrago/);
    assert.match(note.lead.es, /23 de noviembre de 2010/);
    assert.match(note.lead.en, /23 November 2010/);
    assert.doesNotMatch(note.lead.es, /\$\s*\d/);
    assert.doesNotMatch(note.scarcity.es, /US\s*\$/);
    assert.equal(
      localizePath('/coleccion/colombia/1000-pesos-2010/', 'en'),
      '/en/collection/colombia/1000-pesos-2010/',
    );
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
    const thousand = seriesCardGroupsForChapter('banco-de-la-republica').find(
      (group) => group.id === 'banrep-1000-pesos',
    );
    assert.ok(thousand);
    assert.deepEqual(
      thousand.cards.map((card) => card.note.id),
      ['1000-pesos-oro-1979', '1000-pesos-2009', '1000-pesos-2010'],
    );
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /1\.000 pesos de Gaitán de 2010 \(Pick 456m \/ TBB B986m\), serial capicúa 42222224/);
    assert.match(chapter.body.en, /2010 Gaitán 1,000 pesos \(Pick 456m \/ TBB B986m\) with radar serial 42222224/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /serial capicúa 42222224/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /radar serial 42222224/);
  });
});

describe('Colombia Gaitán 1,000 pesos, 18 August 2009 (Pick 456l)', () => {
  it('records radar serial 78400487 once, on a date already catalogued', () => {
    const note = noteById('1000-pesos-2009');
    assert.ok(note);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 456l / TBB B986l');
    assert.equal(note.serial, '78400487');
    assert.equal(note.images.width, 1440);
    assert.equal(note.images.height, 800);
    assert.match(note.printed.es, /BG# 439-r\/12/);
    assert.match(note.printed.es, /209,2 millones/);
    assert.match(note.printed.en, /209\.2 million/);
    assert.match(note.description.es, /capicúa/);
    assert.match(note.description.en, /radar/i);
    assert.match(note.description.es, /Gerardo Hernández Correa/);
    assert.match(note.description.es, /42222224/);
    assert.doesNotMatch(note.description.es, /binario: solo|es además binario/);
    assert.match(note.lead.es, /18 de agosto de 2009/);
    assert.match(note.lead.en, /18 August 2009/);
    assert.doesNotMatch(note.lead.es, /\$\s*\d/);
    assert.doesNotMatch(note.scarcity.es, /US\s*\$|£/);
    assert.equal(
      localizePath('/coleccion/colombia/1000-pesos-2009/', 'en'),
      '/en/collection/colombia/1000-pesos-2009/',
    );
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
    const prior = noteById('1000-pesos-2010');
    assert.ok(prior);
    assert.notEqual(prior.serial, note.serial);
    assert.match(prior.description.es, /78400487/);
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /serial capicúa 78400487/);
    assert.match(chapter.body.en, /radar serial 78400487/);
  });
});

describe('Colombia Santander 2,000 pesos, 19 August 2009 (Pick 457k)', () => {
  it('records radar serial 70200207 once, distinct from the 2008 binary radar', () => {
    const note = noteById('2000-pesos-2009');
    assert.ok(note);
    assert.equal(note.chapterId, 'banco-de-la-republica');
    assert.equal(note.pick, 'P# 457k / TBB B988j');
    assert.equal(note.serial, '70200207');
    assert.equal(note.images.width, 1448);
    assert.equal(note.images.height, 1086);
    assert.match(note.printed.es, /BG# 490 r\/10/);
    assert.match(note.printed.es, /235,4 millones/);
    assert.match(note.printed.en, /235\.4 million/);
    assert.match(note.description.es, /capicúa/);
    assert.match(note.description.en, /radar/i);
    assert.match(note.description.es, /Gerardo Hernández Correa/);
    assert.match(note.description.es, /10000001/);
    assert.doesNotMatch(note.description.es, /binario: solo|es además binario/);
    assert.match(note.lead.es, /19 de agosto de 2009/);
    assert.match(note.lead.en, /19 August 2009/);
    assert.doesNotMatch(note.lead.es, /\$\s*\d/);
    assert.doesNotMatch(note.scarcity.es, /US\s*\$|£/);
    assert.doesNotMatch(`${note.population.es} ${note.grade.es}`, /ChatGPT|proceso posterior|no certifican/);
    assert.equal(
      localizePath('/coleccion/colombia/2000-pesos-2009/', 'en'),
      '/en/collection/colombia/2000-pesos-2009/',
    );
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    assert.equal(catalogAdditions.at(-1)?.id, 'us-sc-1934a-yellow-seal-fr2309-star');
    const twoThousand = seriesCardGroupsForChapter('banco-de-la-republica').find(
      (group) => group.id === 'banrep-2000-pesos',
    );
    assert.ok(twoThousand);
    assert.deepEqual(
      twoThousand.cards.map((card) => card.note.id),
      ['2000-pesos-oro-1983', '2000-pesos-2008', '2000-pesos-2009'],
    );
    const chapter = colombiaChapters.find((entry) => entry.id === 'banco-de-la-republica');
    assert.ok(chapter);
    assert.match(chapter.body.es, /serial capicúa 70200207/);
    assert.match(chapter.body.en, /radar serial 70200207/);
    assert.doesNotMatch(seriesCopy.es.intro.join(' '), /serial capicúa 70200207/);
    assert.doesNotMatch(seriesCopy.en.intro.join(' '), /radar serial 70200207/);
    const prior = noteById('2000-pesos-2008');
    assert.ok(prior);
    assert.notEqual(prior.serial, note.serial);
  });
});
