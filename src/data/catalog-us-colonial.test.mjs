import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import sharp from 'sharp';
import { localizePath } from '../lib/locale-paths.ts';

const data = readFileSync(new URL('./estados-unidos.ts', import.meta.url), 'utf8');
const holdings = readFileSync(new URL('./holdings.ts', import.meta.url), 'utf8');
const esPiece = readFileSync(
  new URL('../pages/coleccion/estados-unidos/5-dolares-continental-1779/index.astro', import.meta.url),
  'utf8',
);
const enPiece = readFileSync(
  new URL('../pages/en/collection/united-states/5-dollars-continental-1779/index.astro', import.meta.url),
  'utf8',
);

describe('US colonial Continental Currency $5 of 14 January 1779', () => {
  it('records CC-91 without inventing a serial', () => {
    assert.match(data, /id: '5-dolares-continental-1779'/);
    assert.match(data, /chapterId: 'us-colonial'/);
    assert.match(data, /pick: 'Fr\. CC-91'/);
    assert.match(data, /serial: '—'/);
    assert.match(
      data,
      /no_serial_reason:\n      'The manuscript No\. field was numbered in red at issue; it is illegible on this photograph and is not invented here\.'/,
    );
    assert.match(data, /Watkins \(ángulo inferior derecho\)/);
    assert.match(data, /Watkins \(lower right\)/);
    assert.match(data, /Hall and Sellers, Filadelfia, 1779/);
    assert.match(data, /Hall and Sellers, Philadelphia, 1779/);
    assert.match(data, /SUSTINE VEL ABSTINE/);
    assert.match(data, /95\.051\.695/);
    assert.match(data, /\$95,051,695/);
    assert.match(data, /Esta ficha no inventa una tirada para el 5 dólares/);
    assert.match(data, /This record does not invent a printage for the \$5/);
    assert.match(data, /Numista N#335875/);
    assert.match(data, /ni el 30 dólares CC-93/);
    assert.match(data, /nor the \$30 CC-93/);
    assert.doesNotMatch(data.slice(data.indexOf("id: '5-dolares-continental-1779'"), data.indexOf("id: '5-chelines-pensilvania-1773'")), /serial: '\d/);
    assert.doesNotMatch(data.slice(data.indexOf("id: '5-dolares-continental-1779'"), data.indexOf("id: '5-chelines-pensilvania-1773'")), /cert_number:/);
    assert.match(holdings, /us-cc-91-5-1779/);
    assert.match(holdings, /id: 'us-cc-91-5-1779', kind: 'banknote', country: 'US'/);
    assert.match(holdings, /us-cc-91-1779-5/);
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-continental-1779/', 'en'),
      '/en/collection/united-states/5-dollars-continental-1779/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('5-dolares-continental-1779'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
    assert.match(data, /united-states-continental-congress-5-dollars-1779-cc-91-composite\.jpg/);
    assert.match(data, /united-states-continental-congress-5-dollars-1779-cc-91-front\.jpg/);
    assert.match(data, /united-states-continental-congress-5-dollars-1779-cc-91-back\.jpg/);
  });

  it('names the holding in the colonial chapter and the series inventory', () => {
    assert.match(data, /Ya tiene ficha el 5 dólares del 14 de enero de 1779, Friedberg CC-91/);
    assert.match(data, /The \$5 of 14 January 1779, Friedberg CC-91/);
    assert.match(data, /el 5 dólares continental del 14 de enero de 1779 \(Fr\. CC-91/);
    assert.match(data, /The Continental \$5 of 14 January 1779 \(Fr\. CC-91/);
    assert.match(data, /Ya tiene ficha también el 5 chelines de la provincia de Pensilvania del 1 de octubre de 1773, Friedberg PA-166, serial 9733/);
    assert.match(data, /The Province of Pennsylvania 5 shillings of 1 October 1773, Friedberg PA-166, serial 9733/);
    assert.match(data, /el 5 chelines de Pensilvania del 1 de octubre de 1773 \(Fr\. PA-166, serial 9733\)/);
    assert.match(data, /the Pennsylvania 5 shillings of 1 October 1773 \(Fr\. PA-166, serial 9733\)/);
    assert.match(data, /monnaie de carte/);
    assert.match(data, /Jacques de Meulles/);
    assert.match(data, /P# es el número del Standard Catalog of World Paper Money/);
    assert.match(data, /P# is the Standard Catalog of World Paper Money/);
  });
});

describe('US colonial Pennsylvania 5 shillings of 1 October 1773', () => {
  const paBlock = data.slice(
    data.indexOf("id: '5-chelines-pensilvania-1773'"),
    data.indexOf("id: '2-chelines-6-peniques-pensilvania-1773'"),
  );
  const esPiecePa = readFileSync(
    new URL('../pages/coleccion/estados-unidos/5-chelines-pensilvania-1773/index.astro', import.meta.url),
    'utf8',
  );
  const enPiecePa = readFileSync(
    new URL('../pages/en/collection/united-states/5-shillings-pennsylvania-1773/index.astro', import.meta.url),
    'utf8',
  );

  it('records PA-166 serial 9733 without a cert number', () => {
    assert.match(paBlock, /chapterId: 'us-colonial'/);
    assert.match(paBlock, /pick: 'Fr\. PA-166 · P# S-2540 · N#406969'/);
    assert.match(paBlock, /serial: '9733'/);
    assert.match(paBlock, /serial_display: 'No\. 9733'/);
    assert.match(paBlock, /la inferior se lee Mifflin/);
    assert.match(paBlock, /the lower one reads Mifflin/);
    assert.match(paBlock, /no se atribuye aquí a Joseph Redman ni a John Mifflin/);
    assert.match(paBlock, /it is not assigned here to Joseph Redman or John Mifflin/);
    assert.match(paBlock, /Fr\. CC-91\) ni los demás valores de octubre de 1773: 18 d PA-163/);
    assert.match(paBlock, /28,318 next to the 5s/);
    assert.match(paBlock, /nmah_1823921/);
    assert.match(paBlock, /Hall and Sellers, Filadelfia, 1773/);
    assert.match(paBlock, /Hall and Sellers, Philadelphia, 1773/);
    assert.match(paBlock, /150\.000 libras/);
    assert.match(paBlock, /£150,000/);
    assert.match(paBlock, /esta ficha no inventa una tirada para los 5 chelines/);
    assert.match(paBlock, /this record does not invent a printage for the 5 shillings/);
    assert.match(paBlock, /To Counterfeit is Death/);
    assert.match(paBlock, /ni los demás valores de octubre de 1773/);
    assert.match(paBlock, /nor the other October 1773 values/);
    assert.doesNotMatch(paBlock, /cert_number:/);
    assert.match(holdings, /us-pa-166-5s-1773-9733/);
    assert.match(holdings, /id: 'us-pa-166-5s-1773-9733', kind: 'banknote', country: 'US'/);
    assert.match(holdings, /us-pa-166-1773-5s/);
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-chelines-pensilvania-1773/', 'en'),
      '/en/collection/united-states/5-shillings-pennsylvania-1773/',
    );
    assert.match(esPiecePa, /UnitedStatesNotePage/);
    assert.match(esPiecePa, /locale="es"/);
    assert.match(esPiecePa, /noteById\('5-chelines-pensilvania-1773'\)/);
    assert.match(enPiecePa, /UnitedStatesNotePage/);
    assert.match(enPiecePa, /locale="en"/);
    assert.match(paBlock, /united-states-pennsylvania-5-shillings-1773-pa-166-9733-composite\.jpg/);
    assert.match(paBlock, /united-states-pennsylvania-5-shillings-1773-pa-166-9733-front\.jpg/);
    assert.match(paBlock, /united-states-pennsylvania-5-shillings-1773-pa-166-9733-back\.jpg/);
  });
});

describe('US colonial Pennsylvania 2s6d of 1 October 1773', () => {
  const esPiece = readFileSync(
    new URL('../pages/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/index.astro', import.meta.url),
    'utf8',
  );
  const enPiece = readFileSync(
    new URL('../pages/en/collection/united-states/2-shillings-6-pence-pennsylvania-1773/index.astro', import.meta.url),
    'utf8',
  );
  const pa = data.slice(
    data.indexOf("id: '2-chelines-6-peniques-pensilvania-1773'"),
    data.indexOf("id: '20-chelines-connecticut-1780'"),
  );

  it('records PA-165 with serial 21251 and no invented cert', () => {
    assert.match(pa, /chapterId: 'us-colonial'/);
    assert.match(pa, /pick: 'Fr\. PA-165'/);
    assert.match(pa, /serial: '21251'/);
    assert.match(pa, /serial_display: 'No\. 21251'/);
    assert.match(pa, /Benjamin Morgan; Barnaby Barnes; Samuel Fisher junr/);
    assert.match(pa, /Hall and Sellers, Filadelfia, 1773/);
    assert.match(pa, /Hall and Sellers, Philadelphia, 1773/);
    assert.match(pa, /28\.318/);
    assert.match(pa, /28,318/);
    assert.match(pa, /referencia de lámina, no un censo/);
    assert.match(pa, /plate reference, not a census/);
    assert.match(pa, /esta ficha no inventa una tirada para el 2s6d/);
    assert.match(pa, /this record does not invent a printage for the 2s6d/);
    assert.match(pa, /cast cut/);
    assert.match(pa, /share\.gemini\.google\/t3fSELWeqtml/);
    assert.doesNotMatch(pa, /cert_number:/);
    assert.match(holdings, /us-pa-165-2s6d-1773-21251/);
    assert.match(holdings, /id: 'us-pa-165-2s6d-1773-21251', kind: 'banknote', country: 'US'/);
    assert.match(holdings, /us-pa-165-1773-2s6d/);
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/', 'en'),
      '/en/collection/united-states/2-shillings-6-pence-pennsylvania-1773/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('2-chelines-6-peniques-pensilvania-1773'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
    assert.match(pa, /united-states-pennsylvania-2-shillings-6-pence-1773-pa-165-21251-composite\.jpg/);
    assert.match(pa, /united-states-pennsylvania-2-shillings-6-pence-1773-pa-165-21251-front\.jpg/);
    assert.match(pa, /united-states-pennsylvania-2-shillings-6-pence-1773-pa-165-21251-back\.jpg/);
  });

  it('names the holding in the colonial chapter and the series inventory', () => {
    assert.match(data, /el 2 chelines y 6 peniques de Pensilvania del 1 de octubre de 1773, Friedberg PA-165, serial 21251/);
    assert.match(data, /the Pennsylvania 2 shillings and 6 pence of 1 October 1773, Friedberg PA-165, serial 21251/);
    assert.match(data, /el 2 chelines y 6 peniques de Pensilvania del 1 de octubre de 1773 \(Fr\. PA-165\), serial 21251/);
    assert.match(data, /the Pennsylvania 2 shillings and 6 pence of 1 October 1773 \(Fr\. PA-165\), serial 21251/);
  });
});

describe('US colonial Connecticut 20 shillings of 1 June 1780', () => {
  const ct = data.slice(
    data.indexOf("id: '20-chelines-connecticut-1780'"),
    data.indexOf("id: '20-chelines-rhode-island-1786'"),
  );
  const esPiece = readFileSync(
    new URL('../pages/coleccion/estados-unidos/20-chelines-connecticut-1780/index.astro', import.meta.url),
    'utf8',
  );
  const enPiece = readFileSync(
    new URL('../pages/en/collection/united-states/20-shillings-connecticut-1780/index.astro', import.meta.url),
    'utf8',
  );

  it('records CT-231 serial 8495 and PMG 1072657-023 without a price', async () => {
    assert.match(ct, /chapterId: 'us-colonial'/);
    assert.match(ct, /pick: 'Fr\. CT-231'/);
    assert.match(ct, /serial: '8495'/);
    assert.match(ct, /serial_display: 'Nº 8495'/);
    assert.match(ct, /cert_number: '1072657-023'/);
    assert.match(ct, /cert_grader: 'PMG'/);
    assert.match(ct, /J\. Hamlin/);
    assert.match(ct, /Elisha Williams/);
    assert.match(ct, /Timothy Green II, New London, 1780/);
    assert.match(ct, /50\.000 libras/);
    assert.match(ct, /£50,000/);
    assert.match(ct, /no inventa una tirada para los 20 chelines/);
    assert.match(ct, /does not invent a printage for the 20 shillings/);
    assert.match(ct, /Slash Cancelled/);
    assert.match(ct, /Hinged/);
    assert.match(ct, /No imprime EPQ/);
    assert.match(ct, /does not print EPQ/);
    assert.match(ct, /No se publica un precio/);
    assert.match(ct, /No price is published/);
    assert.match(ct, /Qui Transtulit Sustinet/);
    assert.match(ct, /18 de marzo de 1780/);
    assert.match(ct, /18 March 1780/);
    assert.match(ct, /6 de septiembre de 1781/);
    assert.match(ct, /6 September 1781/);
    assert.match(ct, /Billete de 20 chelines 1780 · Connecticut · Fr\. CT-231/);
    assert.match(ct, /20 shillings note 1780 · Connecticut · Fr\. CT-231/);
    assert.match(ct, /Timothy Green, New London/);
    assert.match(ct, /Impresión en negro/);
    assert.match(ct, /Black printing/);
    assert.match(ct, /coins\.nd\.edu\/ColCurrency\/CurrencyIntros\/IntroDevaluation\.html/);
    assert.match(ct, /publicrecordsofs03conn_0/);
    assert.match(ct, /Elisha_Williams_Yale\.pdf/);
    assert.match(ct, /the-state-motto/);
    assert.match(ct, /benedict-arnold-turns-and-burns-new-london/);
    assert.doesNotMatch(ct, /dimensionsMm/);
    assert.doesNotMatch(ct, /\$\d/);
    assert.match(holdings, /us-ct-231-20s-1780-8495/);
    assert.match(holdings, /id: 'us-ct-231-20s-1780-8495', kind: 'banknote', country: 'US'/);
    assert.match(holdings, /us-ct-231-1780-20s/);
    assert.match(ct, /united-states-connecticut-20-shillings-1780-ct-231-8495-front\.jpg/);
    assert.match(ct, /united-states-connecticut-20-shillings-1780-ct-231-8495-back\.jpg/);
    assert.match(ct, /united-states-connecticut-20-shillings-1780-ct-231-8495-composite\.jpg/);
    assert.match(ct, /width: 1536/);
    assert.match(ct, /height: 1157/);
    const root = new URL('../../catalog-src/catalog/united-states/', import.meta.url);
    for (const side of ['front', 'back']) {
      const meta = await sharp(
        fileURLToPath(new URL(`united-states-connecticut-20-shillings-1780-ct-231-8495-${side}.jpg`, root)),
      ).metadata();
      assert.equal(meta.width, 1536, side);
      assert.equal(meta.height, 1157, side);
    }
    const composite = await sharp(
      fileURLToPath(new URL('united-states-connecticut-20-shillings-1780-ct-231-8495-composite.jpg', root)),
    ).metadata();
    assert.equal(composite.width, 1536);
    assert.equal(composite.height, 2314);
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/20-chelines-connecticut-1780/', 'en'),
      '/en/collection/united-states/20-shillings-connecticut-1780/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('20-chelines-connecticut-1780'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
  });

  it('names the holding in the colonial chapter and the series inventory', () => {
    assert.match(data, /Ya tiene ficha el 20 chelines de Connecticut del 1 de junio de 1780, Friedberg CT-231, serial 8495/);
    assert.match(data, /The Connecticut 20 shillings of 1 June 1780, Friedberg CT-231, serial 8495/);
    assert.match(data, /el 20 chelines de Connecticut del 1 de junio de 1780 \(Fr\. CT-231\), serial 8495/);
    assert.match(data, /the Connecticut 20 shillings of 1 June 1780 \(Fr\. CT-231\), serial 8495/);
    assert.match(data, /Serie 8495/);
    assert.match(data, /Serial 8495/);
  });
});

describe('US colonial Rhode Island 20 shillings of May 1786', () => {
  const ri = data.slice(
    data.indexOf("id: '20-chelines-rhode-island-1786'"),
    data.indexOf("id: '6-chelines-nueva-jersey-1776'"),
  );
  const esPiece = readFileSync(
    new URL('../pages/coleccion/estados-unidos/20-chelines-rhode-island-1786/index.astro', import.meta.url),
    'utf8',
  );
  const enPiece = readFileSync(
    new URL('../pages/en/collection/united-states/20-shillings-rhode-island-1786/index.astro', import.meta.url),
    'utf8',
  );

  it('records RI-298 serial 6229 without a cert or an invented printage', () => {
    assert.match(ri, /chapterId: 'us-colonial'/);
    assert.match(ri, /pick: 'Fr\. RI-298'/);
    assert.match(ri, /serial: '6229'/);
    assert.match(ri, /serial_display: 'No\. 6229'/);
    assert.match(ri, /N\. Knight/);
    assert.match(ri, /Jonathan Hazard/);
    assert.match(ri, /Elijah Cobb/);
    assert.match(ri, /DOMINE SPERAMUS IN TE/);
    assert.match(ri, /Southwick and Barber, Newport, 1786/);
    assert.match(ri, /100\.000 libras/);
    assert.match(ri, /£100,000/);
    assert.match(ri, /no inventa una tirada para los 20 chelines/);
    assert.match(ri, /does not invent a printage for the 20 shillings/);
    assert.match(ri, /Death to Counterfeit/);
    assert.match(ri, /does not come under the cognizance/);
    assert.match(ri, /183 dólares/);
    assert.match(ri, /183 dollars/);
    assert.match(ri, /no una valuación del serial 6229/);
    assert.match(ri, /not a valuation of serial 6229/);
    assert.doesNotMatch(ri, /cert_number:/);
    assert.doesNotMatch(ri, /\$\d/);
    assert.match(holdings, /us-ri-298-20s-1786-6229/);
    assert.match(holdings, /id: 'us-ri-298-20s-1786-6229', kind: 'banknote', country: 'US'/);
    assert.match(holdings, /us-ri-298-1786-20s/);
    assert.match(ri, /united-states-rhode-island-20-shillings-1786-ri-298-6229-front\.jpg/);
    assert.match(ri, /united-states-rhode-island-20-shillings-1786-ri-298-6229-back\.jpg/);
    assert.match(ri, /united-states-rhode-island-20-shillings-1786-ri-298-6229-composite\.jpg/);
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/20-chelines-rhode-island-1786/', 'en'),
      '/en/collection/united-states/20-shillings-rhode-island-1786/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('20-chelines-rhode-island-1786'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
  });

  it('names the holding in the colonial chapter and the series inventory', () => {
    assert.match(data, /Ya tiene ficha el 20 chelines de Rhode Island de mayo de 1786, Friedberg RI-298, serial 6229/);
    assert.match(data, /The Rhode Island 20 shillings of May 1786, Friedberg RI-298, serial 6229/);
    assert.match(data, /el 20 chelines de Rhode Island de mayo de 1786 \(Fr\. RI-298\), serial 6229/);
    assert.match(data, /the Rhode Island 20 shillings of May 1786 \(Fr\. RI-298\), serial 6229/);
    assert.match(data, /Serie 6229/);
    assert.match(data, /Serial 6229/);
  });
});

describe('US colonial series page 1690–1788', () => {
  const seriesPage = readFileSync(
    new URL('../components/catalog/UnitedStatesSeriesPage.astro', import.meta.url),
    'utf8',
  );
  const colonialPage = readFileSync(
    new URL('../components/catalog/UnitedStatesColonialSeriesPage.astro', import.meta.url),
    'utf8',
  );
  const esRoute = readFileSync(
    new URL('../pages/coleccion/estados-unidos/moneda-colonial/index.astro', import.meta.url),
    'utf8',
  );
  const enRoute = readFileSync(
    new URL('../pages/en/collection/united-states/colonial-paper/index.astro', import.meta.url),
    'utf8',
  );

  it('pairs the dedicated colonial case and links it from the United States series', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/moneda-colonial/', 'en'),
      '/en/collection/united-states/colonial-paper/',
    );
    assert.match(data, /USA_COLONIAL_PATH = '\/coleccion\/estados-unidos\/moneda-colonial\/'/);
    assert.match(data, /title: 'Moneda colonial'/);
    assert.match(data, /title: 'Colonial paper'/);
    assert.match(data, /kicker: '1690–1788'/);
    assert.match(data, /notesForChapter\('us-colonial'\)|chapterId === 'us-colonial'/);
    assert.match(colonialPage, /notesForChapter\('us-colonial'\)/);
    assert.match(colonialPage, /enhanceProseHtml/);
    assert.match(colonialPage, /colonial-paper-history\/es\.html/);
    assert.match(colonialPage, /colonial-paper-history\/en\.html/);
    assert.match(colonialPage, /COLONIAL_SERIES_HERO/);
    assert.match(data, /papel-moneda-colonial-estados-unidos-hero\.jpg/);
    assert.match(colonialPage, /colonial-holdings-heading/);
    assert.match(colonialPage, /t\.holdingsNote/);
    assert.match(seriesPage, /viewColonialCase/);
    assert.match(seriesPage, /USA_COLONIAL_PATH/);
    assert.match(esRoute, /UnitedStatesColonialSeriesPage/);
    assert.match(esRoute, /locale="es"/);
    assert.match(enRoute, /UnitedStatesColonialSeriesPage/);
    assert.match(enRoute, /locale="en"/);
    assert.doesNotMatch(colonialPage, /seriesSources/);
    assert.match(data, /Seis fichas, 1773–1786/);
    assert.match(data, /Six note pages, 1773–1786/);
    assert.match(data, /Ya tiene ficha el 6 chelines de Nueva Jersey del 25 de marzo de 1776, Fr\. NJ-178/);
    assert.match(data, /The New Jersey 6 shillings of 25 March 1776, Fr\. NJ-178/);
    assert.doesNotMatch(data, /esperan un serial legible o un certificado/);
    assert.doesNotMatch(data, /wait for a readable serial or a certificate/);
    assert.match(data, /holdingsCardsLabel: 'Fichas con imagen'/);
  });

  it('ships bilingual history essay HTML that links every colonial holding', () => {
    const essayEs = readFileSync(
      new URL('./colonial-paper-history/es.html', import.meta.url),
      'utf8',
    );
    const essayEn = readFileSync(
      new URL('./colonial-paper-history/en.html', import.meta.url),
      'utf8',
    );
    for (const body of [essayEs, essayEn]) {
      assert.match(body, /5-dolares-continental-1779/);
      assert.match(body, /5-chelines-pensilvania-1773/);
      assert.match(body, /2-chelines-6-peniques-pensilvania-1773/);
      assert.match(body, /6-chelines-nueva-jersey-1776/);
      assert.match(body, /20-chelines-connecticut-1780/);
      assert.match(body, /20-chelines-rhode-island-1786/);
      assert.match(body, /Jacques de Meulles|jacques de meulles/i);
      assert.match(body, /monnaie de carte/);
      assert.match(body, /Newman catalog numbers are not adopted here|no se adoptan aquí números de catálogo Newman/);
      assert.doesNotMatch(body, /\$100|few thousand|greysheet|precio de guía/i);
      assert.doesNotMatch(body, /esperan un serial|wait for a readable/);
    }
  });
});

describe('US colonial New Jersey 6 shillings of 25 March 1776', () => {
  const nj = data.slice(
    data.indexOf("id: '6-chelines-nueva-jersey-1776'"),
    data.indexOf("id: '1-dolar-state-bank-new-brunswick'"),
  );
  const esPiece = readFileSync(
    new URL('../pages/coleccion/estados-unidos/6-chelines-nueva-jersey-1776/index.astro', import.meta.url),
    'utf8',
  );
  const enPiece = readFileSync(
    new URL('../pages/en/collection/united-states/6-shillings-new-jersey-1776/index.astro', import.meta.url),
    'utf8',
  );

  it('records NJ-178 plate B serial 11338 without a cert number', () => {
    assert.match(nj, /chapterId: 'us-colonial'/);
    assert.match(nj, /pick: 'Fr\. NJ-178 · P# S1821b · N#557600'/);
    assert.match(nj, /serial: '11338'/);
    assert.match(nj, /serial_display: 'No\. 11338'/);
    assert.match(nj, /Jonathan Johnston/);
    assert.match(nj, /Isaac Collins, Burlington/);
    assert.match(nj, /placa B/);
    assert.match(nj, /plate B/);
    assert.match(nj, /nature print/);
    assert.match(nj, /To counterfeit is Death/);
    assert.match(nj, /esta ficha no inventa una tirada/i);
    assert.match(nj, /this record does not invent a printage/i);
    assert.doesNotMatch(nj, /cert_number:/);
    assert.doesNotMatch(nj, /\$175|\$366|18\.750|18,750/);
    assert.match(holdings, /us-nj-178-6s-1776-11338/);
    assert.match(holdings, /id: 'us-nj-178-6s-1776-11338', kind: 'banknote', country: 'US'/);
    assert.match(holdings, /us-nj-178-1776-6s/);
  });

  it('keeps thin ES and EN piece routes on the United States note layout', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/6-chelines-nueva-jersey-1776/', 'en'),
      '/en/collection/united-states/6-shillings-new-jersey-1776/',
    );
    assert.match(esPiece, /UnitedStatesNotePage/);
    assert.match(esPiece, /locale="es"/);
    assert.match(esPiece, /noteById\('6-chelines-nueva-jersey-1776'\)/);
    assert.match(enPiece, /UnitedStatesNotePage/);
    assert.match(enPiece, /locale="en"/);
    assert.match(nj, /united-states-new-jersey-6-shillings-1776-nj-178-11338-composite\.jpg/);
    assert.match(nj, /united-states-new-jersey-6-shillings-1776-nj-178-11338-front\.jpg/);
    assert.match(nj, /united-states-new-jersey-6-shillings-1776-nj-178-11338-back\.jpg/);
  });

  it('names the holding in the colonial chapter and the series inventory', () => {
    assert.match(data, /Ya tiene ficha el 6 chelines de Nueva Jersey del 25 de marzo de 1776, Friedberg NJ-178, placa B, serial 11338/);
    assert.match(data, /The New Jersey 6 shillings of 25 March 1776, Friedberg NJ-178, plate B, serial 11338/);
    assert.match(data, /el 6 chelines de Nueva Jersey del 25 de marzo de 1776 \(Fr\. NJ-178, placa B, serial 11338\)/);
    assert.match(data, /the New Jersey 6 shillings of 25 March 1776 \(Fr\. NJ-178, plate B, serial 11338\)/);
  });
});
