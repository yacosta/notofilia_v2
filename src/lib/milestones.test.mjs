import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { additions } from '../data/holdings.ts';
import { noteById, notePath, notePieces } from '../data/colombia-notes.ts';
import {
  catalogPieceForHolding,
  HOME_MILESTONE_LIMIT,
  milestonesFromHoldings,
} from './milestone-match.ts';

const siteSource = readFileSync(new URL('./site.ts', import.meta.url), 'utf8');
const homeSource = readFileSync(new URL('../components/HomePage.astro', import.meta.url), 'utf8');
const holdingsSource = readFileSync(new URL('../data/holdings.ts', import.meta.url), 'utf8');
const milestonesSource = readFileSync(new URL('./milestones.ts', import.meta.url), 'utf8');

function colombiaPieces() {
  return ['10-pesos-oro-1979', '2-pesos-oro-1977', '1-peso-oro-1959-1977'].flatMap((id) => {
    const note = noteById(id);
    assert.ok(note, id);
    return notePieces(note).map((piece) => ({
      id: `co-${piece.id}`,
      country: 'CO',
      href: notePath(note, 'es'),
      title: piece.title,
      dek: piece.lead,
      pick: piece.pick,
      serial: piece.serial,
      cert: '',
      image: piece.images.composite || piece.images.front,
      imageAlt: piece.frontCaption,
    }));
  });
}

describe('homepage milestones from catalog holdings', () => {
  it('does not keep a handwritten country-case list in site.ts', () => {
    assert.doesNotMatch(siteSource, /Filipinas · Periodo estadounidense/);
    assert.match(milestonesSource, /milestonesFromHoldings\(additions/);
    assert.match(homeSource, /emptyMilestones/);
    assert.match(holdingsSource, /newest last/);
  });

  it('matches a Colombia holding by serial to its note page', () => {
    const holding = additions.find((row) => row.id === 'co-1979-10-pesos-oro-98040194');
    assert.ok(holding);
    const piece = catalogPieceForHolding(holding, colombiaPieces());
    assert.ok(piece);
    assert.match(piece.href, /10-pesos-oro-1979/);
    assert.equal(piece.serial, '98040194');
  });

  it('matches the North Africa yellow-seal holding by its serial', () => {
    const holding = additions.find((row) => row.id === 'us-sc-1935a-yellow-seal-b52497547c');
    assert.ok(holding);
    const piece = catalogPieceForHolding(holding, [
      {
        id: 'us-1-dolar-hawaii-1935a',
        country: 'US',
        href: '/coleccion/estados-unidos/1-dolar-hawaii-1935a/',
        title: { es: '1 dólar · HAWAII', en: '$1 · HAWAII' },
        dek: { es: 'Fr. 2300', en: 'Fr. 2300' },
        pick: 'Fr. 2300',
        serial: 'S40499058C',
        cert: '',
        image: '/images/catalog/united-states/hawaii-front.jpg',
        imageAlt: { es: 'Anverso', en: 'Face' },
      },
      {
        id: 'us-1-dolar-sello-amarillo-1935a',
        country: 'US',
        href: '/coleccion/estados-unidos/1-dolar-sello-amarillo-1935a/',
        title: { es: '1 dólar · Sello amarillo · Serie 1935 A', en: '$1 · Yellow seal · Series 1935A' },
        dek: { es: 'Fr. 2306, serial B52497547C', en: 'Fr. 2306, serial B52497547C' },
        pick: 'Fr. 2306',
        serial: 'B52497547C',
        cert: '',
        image:
          '/images/catalog/united-states/united-states-treasury-1-dollar-series-1935a-silver-certificate-north-africa-b52497547c-front.jpg',
        imageAlt: { es: 'Anverso', en: 'Face' },
      },
    ]);
    assert.ok(piece);
    assert.equal(piece.id, 'us-1-dolar-sello-amarillo-1935a');
    const [card] = milestonesFromHoldings(additions, [piece]);
    assert.equal(card.holdingId, holding.id);
    assert.match(card.href, /1-dolar-sello-amarillo-1935a/);
  });

  it('matches a US serial when the holding id omits the block letter', () => {
    const holding = {
      id: 'us-frn-1934a-1000-new-york-b00411221',
      kind: 'banknote',
      country: 'US',
    };
    const piece = catalogPieceForHolding(holding, [
      {
        id: 'us-1000-dolares-serie-1934a-nueva-york',
        country: 'US',
        href: '/coleccion/estados-unidos/1000-dolares-serie-1934a-nueva-york/',
        title: { es: '$1000', en: '$1000' },
        dek: { es: 'Serial B00411221A', en: 'Serial B00411221A' },
        pick: 'P#435a',
        serial: 'B00411221A',
        cert: '',
        image: '/images/catalog/estados-unidos/1000-dolares-serie-1934a-nueva-york-composite.jpg',
        imageAlt: { es: 'Anverso', en: 'Obverse' },
      },
    ]);
    assert.ok(piece);
    assert.match(piece.href, /1000-dolares-serie-1934a-nueva-york/);
  });

  it('keeps later catalogued holdings after earlier ones in additions', () => {
    const stLouis = additions.findIndex((row) => row.id === 'us-frn-2003-2-st-louis-h00010418');
    const minneapolis = additions.findIndex((row) => row.id === 'us-frn-2003-2-minneapolis-i00011690');
    const fractional = additions.findIndex((row) => row.id === 'us-10-centavos-fraccional-1874');
    const peso1959 = additions.findIndex((row) => row.id === 'co-1959-1-peso-oro-60870843');
    assert.ok(stLouis >= 0 && peso1959 >= 0 && minneapolis >= 0 && fractional >= 0);
    assert.ok(
      stLouis > peso1959,
      'append when catalogued; do not insert beside other FRNs',
    );
    assert.ok(minneapolis > stLouis, 'append the Minneapolis star after earlier holdings');
    assert.ok(fractional > minneapolis, 'append the Fractional Currency 10¢ after earlier holdings');
  });

  it('matches the 1977 500 pesos oro holding by its serial', () => {
    const holding = additions.find((row) => row.id === 'co-1977-500-pesos-oro-038064123');
    assert.ok(holding);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    const note = noteById('500-pesos-oro-1977');
    assert.ok(note);
    const pieces = notePieces(note).map((piece) => ({
      id: `co-${piece.id}`,
      country: 'CO',
      href: notePath(note, 'es'),
      title: piece.title,
      dek: piece.lead,
      pick: piece.pick,
      serial: piece.serial,
      cert: '',
      image: piece.images.composite || piece.images.front,
      imageAlt: piece.frontCaption,
    }));
    const piece = catalogPieceForHolding(holding, pieces);
    assert.ok(piece);
    assert.match(piece.href, /500-pesos-oro-1977/);
    assert.equal(piece.serial, '038064123');
    const [card] = milestonesFromHoldings([holding], pieces, 1);
    assert.equal(card.holdingId, holding.id);
    assert.match(card.href, /500-pesos-oro-1977/);
  });

  it('still matches the 1820 Bogotá NR–JF 1 escudo after newer holdings', () => {
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    const holding = additions.find((row) => row.id === 'co-1820-1-escudo-bogota-nr-jf');
    assert.ok(holding);
    const piece = {
      id: 'co-1-escudo-bogota-1820-nr-jf',
      country: 'CO',
      href: '/coleccion/colombia-numismatica/1-escudo-bogota-1820-nr-jf/',
      title: { es: '1 escudo · Bogotá NR–JF · 1820', en: '1 escudo · Bogotá NR–JF · 1820' },
      dek: { es: 'lead', en: 'lead' },
      pick: 'KM# 64.1',
      serial: '',
      cert: '',
      image: '/images/catalog/colombia/colombia-bogota-1-escudo-1820-ferdinand-vii-charles-iv-nr-jf-composite.jpg',
      imageAlt: { es: 'Anverso', en: 'Obverse' },
    };
    const cards = milestonesFromHoldings(additions, [piece], HOME_MILESTONE_LIMIT);
    assert.equal(cards[0].holdingId, 'co-1820-1-escudo-bogota-nr-jf');
    assert.match(cards[0].href, /1-escudo-bogota-1820-nr-jf/);
    assert.ok(cards.length <= HOME_MILESTONE_LIMIT);
  });

  it('lists newly appended holdings first', () => {
    const pieces = colombiaPieces();
    const newest = { id: 'co-1977-2-pesos-oro-22214695', kind: 'banknote', country: 'CO' };
    const older = { id: 'co-1979-10-pesos-oro-98040194', kind: 'banknote', country: 'CO' };
    const cards = milestonesFromHoldings([older, newest], pieces, HOME_MILESTONE_LIMIT);
    assert.equal(cards[0].holdingId, newest.id);
    assert.equal(cards[1].holdingId, older.id);
    assert.equal(cards.length, 2);
    assert.match(cards[0].es.title, /2 pesos oro/);
    assert.match(cards[0].en.title, /2 pesos oro/);
  });

  it('includes catalog image and localized alt on each milestone card', () => {
    assert.match(homeSource, /CardImage[\s\S]*?src=\{item\.image\}/);
    const pieces = colombiaPieces();
    const holding = { id: 'co-1979-10-pesos-oro-98040194', kind: 'banknote', country: 'CO' };
    const [card] = milestonesFromHoldings([holding], pieces, HOME_MILESTONE_LIMIT);
    assert.ok(card.image.startsWith('/images/catalog/'));
    assert.ok(card.imageAlt.es.length > 0);
    assert.ok(card.imageAlt.en.length > 0);
  });

  it('keeps the newest Silva butterfly-cut holding’s fragment on the homepage card', () => {
    const note = noteById('5000-pesos-error-2010');
    assert.ok(note);
    const holding = additions.find((row) => row.id === 'co-2010-5000-pesos-error-09629901');
    assert.ok(holding);
    assert.equal(additions.at(-1)?.id, 'us-sc-1934a-yellow-seal-star-01160539a');
    const pieces = notePieces(note).map((piece) => ({
      id: `co-${piece.id}`,
      country: 'CO',
      href: `${notePath(note, 'es')}${piece.id !== note.id ? `#${piece.id}` : ''}`,
      title: piece.title,
      dek: piece.lead,
      pick: piece.pick,
      serial: piece.serial,
      cert: '',
      image: piece.images.front,
      imageAlt: piece.frontCaption,
    }));
    const card = catalogPieceForHolding(holding, pieces);
    assert.ok(card);
    assert.match(card.href, /\/coleccion\/colombia\/5000-pesos-error-2010\/#5000-pesos-error-2010-09629901$/);
  });

  it('matches the Bogotá 1821 8 reales holding to its card after it leaves Logros del Mes', () => {
    const holding = additions.find((row) => row.id === 'co-1821-8-reales-bogota-ba-jf');
    assert.ok(holding);
    const fromEnd = additions.length - 1 - additions.findIndex((row) => row.id === holding.id);
    assert.equal(fromEnd, 78);
    assert.ok(fromEnd >= HOME_MILESTONE_LIMIT);
    const piece = {
      id: 'co-8-reales-bogota-1821-ba-jf',
      country: 'CO',
      href: '/coleccion/colombia-numismatica/8-reales-bogota-1821-ba-jf/',
      title: { es: '8 reales · Bogotá BA–JF · 1821', en: '8 reales · Bogotá BA–JF · 1821' },
      dek: { es: 'India y granada', en: 'Indian and pomegranate' },
      pick: 'KM# C6',
      serial: '',
      cert: '',
      image: '/images/catalog/colombia/colombia-bogota-8-reales-1821-indian-head-ba-jf-composite.jpg',
      imageAlt: { es: 'Anverso', en: 'Obverse' },
    };
    const [card] = milestonesFromHoldings(additions, [piece]);
    assert.equal(card.holdingId, 'co-1821-8-reales-bogota-ba-jf');
    assert.match(card.href, /8-reales-bogota-1821-ba-jf/);
  });

  it('matches the Popayán 1801 8 escudos holding to its card after the Puerto Rico coins push it out of Logros del Mes', () => {
    const holding = additions.find((row) => row.id === 'co-1801-8-escudos-popayan-p-jf');
    assert.ok(holding);
    const fromEnd = additions.length - 1 - additions.findIndex((row) => row.id === holding.id);
    assert.equal(fromEnd, 77);
    assert.ok(fromEnd >= HOME_MILESTONE_LIMIT);
    const piece = {
      id: 'co-8-escudos-popayan-1801-p-jf',
      country: 'CO',
      href: '/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/',
      title: { es: '8 escudos · Popayán P–JF · 1801', en: '8 escudos · Popayán P–JF · 1801' },
      dek: { es: 'Onza de oro', en: 'Gold onza' },
      pick: 'KM# 62.2',
      serial: '',
      cert: '',
      image: '/images/catalog/colombia/colombia-popayan-8-escudos-1801-charles-iv-p-jf-composite.jpg',
      imageAlt: { es: 'Anverso', en: 'Obverse' },
    };
    const [card] = milestonesFromHoldings(additions, [piece]);
    assert.equal(card.holdingId, 'co-1801-8-escudos-popayan-p-jf');
    assert.match(card.href, /8-escudos-popayan-1801-p-jf/);
  });

  it('still matches the Cartagena 2 reales after newer holdings fill Logros del Mes', () => {
    const holding = additions.find((row) => row.id === 'co-2-reales-cartagena-1812-1814');
    assert.ok(holding);
    const fromEnd = additions.length - 1 - additions.findIndex((row) => row.id === holding.id);
    assert.ok(fromEnd > HOME_MILESTONE_LIMIT);
    const piece = catalogPieceForHolding(holding, [
      {
        id: 'co-2-reales-cartagena-1812-1814',
        country: 'CO',
        href: '/coleccion/colombia-numismatica/2-reales-cartagena-1812-1814/',
        title: { es: '2 reales · Cartagena · ca. 1812–1814', en: '2 reales · Cartagena · ca. 1812–1814' },
        dek: { es: 'Cobre de sitio', en: 'Siege copper' },
        pick: 'KM# D1',
        serial: '',
        cert: '',
        image: '/images/catalog/colombia/colombia-cartagena-2-reales-1812-1814-composite.jpg',
        imageAlt: { es: 'Anverso', en: 'Obverse' },
      },
    ]);
    assert.ok(piece);
    const [card] = milestonesFromHoldings(additions, [
      {
        id: 'co-2-reales-cartagena-1812-1814',
        country: 'CO',
        href: '/coleccion/colombia-numismatica/2-reales-cartagena-1812-1814/',
        title: { es: '2 reales · Cartagena · ca. 1812–1814', en: '2 reales · Cartagena · ca. 1812–1814' },
        dek: { es: 'Cobre de sitio', en: 'Siege copper' },
        pick: 'KM# D1',
        serial: '',
        cert: '',
        image: '/images/catalog/colombia/colombia-cartagena-2-reales-1812-1814-composite.jpg',
        imageAlt: { es: 'Anverso', en: 'Obverse' },
      },
    ]);
    assert.equal(card.holdingId, 'co-2-reales-cartagena-1812-1814');
    assert.match(card.href, /2-reales-cartagena-1812-1814/);
  });
});
