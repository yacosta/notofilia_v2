import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { localizePath } from '../lib/locale-paths.ts';

const data = readFileSync(new URL('./estados-unidos-coinage.ts', import.meta.url), 'utf8');
const holdings = readFileSync(new URL('./holdings.ts', import.meta.url), 'utf8');
const notes = readFileSync(new URL('./estados-unidos.ts', import.meta.url), 'utf8');
const numismatica = readFileSync(new URL('./numismatica.ts', import.meta.url), 'utf8');
const numismaticaIndex = readFileSync(
  new URL('../components/catalog/NumismaticaIndexPage.astro', import.meta.url),
  'utf8',
);
const seriesPage = readFileSync(
  new URL('../components/catalog/UnitedStatesSeriesPage.astro', import.meta.url),
  'utf8',
);
const esSeries = readFileSync(
  new URL('../pages/coleccion/estados-unidos-numismatica/index.astro', import.meta.url),
  'utf8',
);
const enSeries = readFileSync(
  new URL('../pages/en/collection/united-states-numismatics/index.astro', import.meta.url),
  'utf8',
);
const esCoin = readFileSync(
  new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/index.astro', import.meta.url),
  'utf8',
);
const enCoin = readFileSync(
  new URL('../pages/en/collection/united-states-numismatics/1-dollar-trump-1776-2026/index.astro', import.meta.url),
  'utf8',
);
const esHt34Series = readFileSync(
  new URL('../pages/coleccion/estados-unidos-numismatica/fichas-hard-times/index.astro', import.meta.url),
  'utf8',
);
const enHt34Series = readFileSync(
  new URL('../pages/en/collection/united-states-numismatics/hard-times-tokens/index.astro', import.meta.url),
  'utf8',
);
const hardTimesEssay = readFileSync(new URL('./estados-unidos-hard-times.ts', import.meta.url), 'utf8');
const morganEssay = readFileSync(new URL('./estados-unidos-morgan-dollars.ts', import.meta.url), 'utf8');
const esMorganSeries = readFileSync(
  new URL('../pages/coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904/index.astro', import.meta.url),
  'utf8',
);
const enMorganSeries = readFileSync(
  new URL(
    '../pages/en/collection/united-states-numismatics/morgan-silver-dollars-original-run-1878-1904/index.astro',
    import.meta.url,
  ),
  'utf8',
);
const morganPage = readFileSync(
  new URL('../components/catalog/UnitedStatesMorganDollarsSeriesPage.astro', import.meta.url),
  'utf8',
);
const silverEagleEssay = readFileSync(new URL('./estados-unidos-silver-eagle.ts', import.meta.url), 'utf8');
const esSilverEagleSeries = readFileSync(
  new URL('../pages/coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026/index.astro', import.meta.url),
  'utf8',
);
const enSilverEagleSeries = readFileSync(
  new URL(
    '../pages/en/collection/united-states-numismatics/american-silver-eagle-1986-2026/index.astro',
    import.meta.url,
  ),
  'utf8',
);
const silverEaglePage = readFileSync(
  new URL('../components/catalog/UnitedStatesSilverEagleSeriesPage.astro', import.meta.url),
  'utf8',
);

describe('US Trump Semiquincentennial dollar', () => {
  it('registers one bilingual coinage series and one holding', () => {
    assert.match(data, /USA_COINAGE_PATH = '\/coleccion\/estados-unidos-numismatica\/'/);
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/', 'en'),
      '/en/collection/united-states-numismatics/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-trump-1776-2026/',
    );
    assert.match(data, /id: '1-dolar-trump-1776-2026'/);
    assert.match(data, /no_serial_reason:\n      'Struck circulating United States dollar/);
    assert.match(data, /Latón-manganeso \(88,5 % Cu, 6 % Zn, 3,5 % Mn, 2 % Ni\)/);
    assert.match(data, /Manganese brass \(88.5% Cu, 6% Zn, 3.5% Mn, 2% Ni\)/);
    assert.match(data, /Pub\. L\. 116-330 · 31 U\.S\.C\. § 5112\(y\)\(1\)\(C\)/);
    assert.match(data, /Filadelfia \(sin marca de ceca\)/);
    assert.match(data, /Never Surrender/);
    assert.match(data, /JULY 4th/);
    assert.match(data, /agotó esos rollos/);
    assert.match(data, /sold out those rolls/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.doesNotMatch(data, /\$\d+\.\d{2}/);
    assert.match(holdings, /us-2026-1-dollar-trump-1776-2026/);
    assert.match(holdings, /id: 'us-2026-1-dollar-trump-1776-2026', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-renci-trump-never-surrender/);
  });

  it('keeps thin ES and EN routes on the coinage type layouts', () => {
    assert.match(esSeries, /UnitedStatesCoinagePage locale="es"/);
    assert.match(enSeries, /UnitedStatesCoinagePage locale="en"/);
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /united-states-mint-1-dollar-1776-2026-trump-composite\.jpg/);
    assert.match(data, /united-states-mint-1-dollar-1776-2026-trump-front\.jpg/);
    assert.match(data, /united-states-mint-1-dollar-1776-2026-trump-back\.jpg/);
  });

  it('cross-links paper and coinage and opens five numismatic houses', () => {
    assert.match(notes, /coinageLead: 'La moneda metálica de este país se documenta en la vitrina de numismática.'/);
    assert.match(notes, /coinageLink: 'Estados Unidos · Numismática'/);
    assert.match(seriesPage, /USA_COINAGE_PATH/);
    assert.match(seriesPage, /t\.coinageLead/);
    assert.doesNotMatch(seriesPage, /target="_blank"/);
    assert.match(numismatica, /A la izquierda: Colombia-Numismática, España y Estados Unidos\. A la derecha: Países Bajos, Puerto Rico, Liberia y Fiyi/);
    assert.match(numismatica, /On the left: Colombia-Numismatics, Spain, and the United States\. On the right: the Netherlands, Puerto Rico, Liberia, and Fiji/);
    assert.match(numismatica, /\[colombiaNumismatics, spainNumismatics, unitedStatesNumismatics\]/);
    assert.match(numismatica, /\[netherlandsNumismatics, puertoRicoNumismatics, liberiaNumismatics, fijiNumismatics\]/);
    assert.match(numismaticaIndex, /lg:grid-cols-2/);
    assert.doesNotMatch(numismaticaIndex, /lg:grid-flow-col/);
    assert.doesNotMatch(numismaticaIndex, /lg:grid-cols-4/);
    assert.match(numismaticaIndex, /numismaticaLazarettos/);
    assert.match(numismatica, /href: USA_COINAGE_PATH/);
    assert.match(data, /notesLead: 'El papel moneda de este país se documenta en la vitrina de notafilia.'/);
  });
});

describe('US 1908 Indian Head quarter eagle', () => {
  it('registers one bilingual Philadelphia gold holding, with the studio pair as one coin', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/2-50-dolares-1908-cabeza-de-indio/', 'en'),
      '/en/collection/united-states-numismatics/2-50-dollars-1908-indian-head/',
    );
    assert.match(data, /id: '2-50-dolares-1908-cabeza-de-indio'/);
    assert.match(data, /chapterId: 'ceca-filadelfia'/);
    assert.match(data, /Cuarto de águila de 1908, cabeza de indio/);
    assert.match(data, /1908 Indian Head quarter eagle/);
    assert.match(data, /united-states-mint-2-50-dollars-1908-indian-head-composite\.jpg/);
    assert.match(data, /united-states-mint-2-50-dollars-1908-indian-head-front\.jpg/);
    assert.match(data, /united-states-mint-2-50-dollars-1908-indian-head-back\.jpg/);
    assert.match(data, /KM# 128 · Fr# 121 · PCGS# 7939/);
    assert.match(data, /564\.821/);
    assert.match(data, /565\.057/);
    assert.match(data, /no_serial_reason:\n      'Struck United States quarter eagle/);
    assert.match(data, /una sola pieza/);
    assert.match(data, /one piece/);
    assert.match(data, /2½ DOLLARS/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.match(holdings, /id: 'us-1908-2-50-dolares-cabeza-de-indio', kind: 'coin', country: 'US'/);
    assert.match(holdings, /id: 'us-1908-2-50-km128'/);
  });
});

describe('US Hard Times HT-34 1837 token', () => {
  it('registers a bilingual no-serial holding distinct from HT-33', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/', 'en'),
      '/en/collection/united-states-numismatics/ht-34-1837-donkey-turtle/',
    );
    assert.match(data, /id: 'ht-34-1837-burro-tortuga'/);
    assert.match(data, /id: 'hard-times'/);
    assert.match(data, /la oreja hacia atrás parece tocar la I de IN/);
    assert.match(data, /FINANCIERING —así, no «financing»/);
    assert.match(data, /millercenter.org\/president\/vanburen\/domestic-affairs/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1837-ae-token-ht-34/);
    assert.match(data, /60161-93126/);
    assert.doesNotMatch(data, /numisbids.com\/sale\/1846\/lot\/8572/);
    assert.match(data, /Ficha Hard Times de 1837 — HT-34 \/ Low-20/);
    assert.match(data, /STEPS, no «footsteps»/);
    assert.match(data, /Independent Treasury/);
    assert.match(data, /DeWitt CE-1838-4/);
    assert.match(data, /el 1838 no cambia la fecha 1837/);
    assert.match(data, /relatedLead:\n      'Otra pieza de la colección de Estados Unidos.'/);
    assert.match(data, /EXECUTIVE FINANCIERING/);
    assert.match(data, /EXECUTIVE EXPERIMENT/);
    assert.match(data, /no_serial_reason:\n      'Private Hard Times copper token/);
    assert.match(data, /Rulau-Fuld/);
    assert.doesNotMatch(data, /\$20 to \$50/);
    assert.match(holdings, /id: 'us-1837-ht-34-burro-tortuga', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1837-ht-34-low-20/);
  });

  it('keeps a bilingual Hard Times tokens series page that links the HT-34 holding', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/fichas-hard-times/', 'en'),
      '/en/collection/united-states-numismatics/hard-times-tokens/',
    );
    assert.match(esHt34Series, /UnitedStatesHardTimesSeriesPage locale="es"/);
    assert.match(enHt34Series, /UnitedStatesHardTimesSeriesPage locale="en"/);
    assert.match(data, /USA_HARD_TIMES_PATH = '\/coleccion\/estados-unidos-numismatica\/fichas-hard-times\/'/);
    assert.match(hardTimesEssay, /mapa-fichas-hard-times-1837\.jpg/);
    assert.match(hardTimesEssay, /chapterId === 'hard-times'/);
    assert.match(hardTimesEssay, /HT-181/);
    assert.match(hardTimesEssay, /Specie Circular/);
    assert.match(hardTimesEssay, /NOT ONE CENT/);
    assert.match(hardTimesEssay, /Feuchtwanger/);
    assert.match(hardTimesEssay, /Independent Treasury Act/);
    assert.match(hardTimesEssay, /parodia, no una frase literal del inaugural/);
    assert.doesNotMatch(hardTimesEssay, /\$20 to \$50/);
    assert.doesNotMatch(hardTimesEssay, /Broward/);
  });
});

describe('US Hard Times HT-181 John J. Adams token', () => {
  it('registers a bilingual no-serial store card, distinct from the copper type’s other metals', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/', 'en'),
      '/en/collection/united-states-numismatics/ht-181-circa-1835-boar-bristles/',
    );
    assert.match(data, /id: 'ht-181-c1835-john-j-adams'/);
    assert.match(data, /Cash for Bristles/);
    assert.match(data, /W-MA-320-10a/);
    assert.match(data, /HT-181A/);
    assert.match(data, /HT-181B/);
    assert.match(data, /es: 'Cobre',\n      en: 'Copper',/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1835-token-ht-181-john-j-adams-ma-bn\/77447/);
    assert.match(data, /no_serial_reason:\n      'Undated Hard Times merchant token/);
    assert.match(data, /77447/);
    assert.match(data, /60185-91189/);
    assert.doesNotMatch(data, /\$59/);
    assert.doesNotMatch(data, /89\.99/);
    assert.match(holdings, /id: 'us-c1835-ht-181-john-j-adams', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-c1835-ht-181-low-300/);
    assert.match(hardTimesEssay, /John J\. Adams/);
  });
});

describe('US Hard Times HT-10A 1834 Running Boar', () => {
  it('registers a bilingual no-serial silvered-brass token, distinct from HT-9 and HT-10', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/', 'en'),
      '/en/collection/united-states-numismatics/ht-10a-1834-running-boar/',
    );
    assert.match(data, /id: 'ht-10a-1834-jabali'/);
    assert.match(data, /PERISH CREDIT/);
    assert.match(data, /MY SUBSTITUTE FOR THE U\.S\. BANK/);
    assert.match(data, /MY \/ THIRD HEAT/);
    assert.match(data, /DeWitt CE-1834-10/);
    assert.match(data, /W-10-210b/);
    assert.match(data, /PCGS 77621/);
    assert.match(data, /hardtimestokens.com\/HT1HT20.html/);
    assert.match(data, /1834-ht-10a-running-boar-ms/);
    assert.match(data, /no_serial_reason:\n      'Private 1834 Hard Times political token/);
    assert.match(data, /Latón plateado/);
    assert.match(data, /HT-9/);
    assert.match(data, /united-states-hard-times-token-ht-10a-1834-front\.jpg/);
    assert.doesNotMatch(data, /\$210/);
    assert.doesNotMatch(data, /\$660/);
    assert.doesNotMatch(data, /\$1,800/);
    assert.match(holdings, /id: 'us-1834-ht-10a-jabali', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1834-ht-10a-low-9b/);
    assert.match(hardTimesEssay, /HT-10A/);
  });
});

describe('US 1878 Liberty Head quarter eagle', () => {
  it('registers one bilingual unslabbed Philadelphia piece with no serial', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/', 'en'),
      '/en/collection/united-states-numismatics/2-50-dollars-1878-liberty-head/',
    );
    assert.match(data, /id: '2-50-dolares-1878-liberty-head'/);
    assert.match(data, /chapterId: 'ceca-filadelfia'/);
    assert.match(data, /Christian Gobrecht/);
    assert.match(data, /PCGS #7828 · Numista N#13432/);
    assert.match(data, /286\.240/);
    assert.match(data, /286,240/);
    assert.match(data, /LIBERTY en la coroneta/);
    assert.match(data, /2 1\/2 D\./);
    assert.match(data, /no_serial_reason:\n      'Struck United States quarter eagle/);
    assert.match(data, /united-states-mint-2-50-dollars-1878-liberty-head-composite\.jpg/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1878-2-50\/7828/);
    assert.match(data, /en\.numista\.com\/13432/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.doesNotMatch(data, /\$\d+\.\d{2}/);
    assert.match(holdings, /id: 'us-2-50-dolares-1878-liberty-head', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1878-quarter-eagle-pcgs7828/);
  });
});

describe('US 1912 Indian Head quarter eagle', () => {
  it('registers one bilingual unslabbed Philadelphia piece with no serial', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/', 'en'),
      '/en/collection/united-states-numismatics/2-50-dollars-1912-indian-head/',
    );
    assert.match(data, /id: '2-50-dolares-1912-indian-head'/);
    assert.match(data, /chapterId: 'ceca-filadelfia'/);
    assert.match(
      data,
      /heading: \{\n      es: 'Cuarto de águila de 1912, cabeza de indio',\n      en: '1912 Indian Head quarter eagle',/,
    );
    assert.match(data, /Bela Lyon Pratt/);
    assert.match(data, /KM# 128 · PCGS# 7944 · N# 6158/);
    assert.match(data, /Oro \.900 \(90 % Au, 10 % Cu\)/);
    assert.match(data, /Gold \.900 \(90% Au, 10% Cu\)/);
    assert.match(data, /4,18 g/);
    assert.match(data, /616\.000/);
    assert.match(data, /616,000/);
    assert.match(data, /no_serial_reason:\n      'Struck United States quarter eagle/);
    assert.match(data, /united-states-mint-2-50-dollars-1912-indian-head-composite\.jpg/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1912-2-50\/7944/);
    assert.match(data, /en\.numista\.com\/6158/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.match(holdings, /id: 'us-2-50-dolares-1912-indian-head', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1912-quarter-eagle-km128/);
  });
});

describe('US 1856 Indian Princess gold dollar', () => {
  it('registers one bilingual unslabbed Philadelphia Type 3 with no serial', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-gold-1856-large-head/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-gold-1856-large-head/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-oro-1856-cabeza-grande'/);
    assert.match(data, /James Barton Longacre/);
    assert.match(data, /KM# 86 · PCGS# 7540 · N# 23120/);
    assert.match(data, /1,672 g/);
    assert.match(data, /1\.672 g/);
    assert.match(data, /1,505 g/);
    assert.match(data, /1\.505 g/);
    assert.match(data, /0,04838 oz troy/);
    assert.match(data, /0\.04838 troy oz/);
    assert.match(data, /1\.762\.936/);
    assert.match(data, /1,762,936/);
    assert.match(data, /2\.250/);
    assert.match(data, /2,250/);
    assert.match(data, /Bressett/);
    assert.match(data, /no_serial_reason:\n      'Struck United States gold dollar/);
    assert.match(data, /united-states-mint-1-dollar-gold-1856-large-head-composite\.jpg/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1856-g-1-slanted-5\/7540/);
    assert.match(data, /en\.numista\.com\/23120/);
    assert.match(data, /money.org\/uploads\/pdfs\/1856_Upright_5_Final_Article\.pdf/);
    assert.match(data, /9 Stat\. 397/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-oro-1856-cabeza-grande'"),
      data.indexOf("id: '1-dolar-morgan-1884-s'"),
    );
    assert.doesNotMatch(piece, /1\.729\.276|1,729,276|33\.660|33,660/);
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-oro-1856-cabeza-grande', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1856-gold-dollar-km86/);
    assert.match(holdings, /us-1-dolar-morgan-1893-s', kind: 'coin', country: 'US'/);
    assert.match(holdings, /co-1811-1-escudo-bogota-nr-jf', kind: 'coin', country: 'CO'/);
    assert.match(holdings, /co-1802-1-escudo-bogota-nr-jj', kind: 'coin', country: 'CO'/);
    assert.match(holdings, /co-nd-2-escudos-bogota-felipe-v', kind: 'coin', country: 'CO'/);
    assert.match(holdings, /co-1820-1-escudo-bogota-nr-jf', kind: 'coin', country: 'CO'/);
    assert.match(
      holdings,
      /co-1901-10-manzano-farming', kind: 'coin', country: 'CO' },\n  \{ id: 'us-ri-298-20s-1786-6229', kind: 'banknote', country: 'US' \},\n  \{ id: 'us-csa-1864-10-83148', kind: 'banknote', country: 'US' \},\n  \{ id: 'co-1855-una-mitad-am-de-la-cuadra', kind: 'coin', country: 'CO' \},\n  \{ id: 'co-1940-1-peso-oro-35555693', kind: 'banknote', country: 'CO' \},\n  \{ id: 'us-ct-231-20s-1780-8495', kind: 'banknote', country: 'US' \},\n  \{ id: 'co-1980-5-pesos-oro-00011943', kind: 'banknote', country: 'CO' \},\n  \{ id: 'co-1976-2-pesos-oro-00194674', kind: 'banknote', country: 'CO' \},\n  \{ id: 'co-1977-5-pesos-oro-00120856', kind: 'banknote', country: 'CO' \},\n  \{ id: 'co-2010-1000-pesos-42222224', kind: 'banknote', country: 'CO' \},\n  \{ id: 'co-2009-2000-pesos-70200207', kind: 'banknote', country: 'CO' \},\n  \{ id: 'co-2009-1000-pesos-78400487', kind: 'banknote', country: 'CO' \},\n  \{ id: 'pr-tesoreria-nacional-25-pesos-1813', kind: 'banknote', country: 'PR' \},\n  \{ id: 'us-frn-1934a-hawaii-20-l85934593a', kind: 'banknote', country: 'US' \},\n  \{ id: 'pr-nd-cuarto-almud-vega-redonda', kind: 'coin', country: 'PR' \},\n  \{ id: 'pr-nd-medio-almud-vega-redonda', kind: 'coin', country: 'PR' \},\n  \{ id: 'pr-nd-un-almud-vega-redonda', kind: 'coin', country: 'PR' \},\n  \{ id: 'pr-nd-dos-almudes-vega-redonda', kind: 'coin', country: 'PR' \},\n  \{ id: 'pr-40-centavos-1896-pgv', kind: 'coin', country: 'PR' \},\n  \{ id: 'us-prusmack-educational-1-dolar-1896-12-250', kind: 'banknote', country: 'US' \},\n  \{ id: 'co-1980-10-pesos-oro-00000100', kind: 'banknote', country: 'CO' \},\n  \{ id: 'us-frn-1934a-hawaii-5-l69086875a', kind: 'banknote', country: 'US' \},\n  \{ id: 'pr-1-peso-1895-pgv', kind: 'coin', country: 'PR' \},\n  \{ id: 'us-usn-1963-5-a26583630a', kind: 'banknote', country: 'US' \},\n  \{ id: 'us-usn-1963-5-star-02955091a', kind: 'banknote', country: 'US' \},\n  \{ id: 'us-frn-2003-2-minneapolis-i00011690', kind: 'banknote', country: 'US' \},\n  \{ id: 'us-10-centavos-fraccional-1874', kind: 'banknote', country: 'US' \},\n  \{ id: 'us-50-centavos-fraccionarios-1875', kind: 'banknote', country: 'US' \},\n  \{ id: 'us-15-centavos-fraccional-1869', kind: 'banknote', country: 'US' \},\n  \{ id: 'fj-2018-1-dollar-coca-cola-4417680-048', kind: 'coin', country: 'FJ' \},\n];/,
    );
  });
});

describe('US 1884-S Morgan dollar', () => {
  it('registers one bilingual unslabbed San Francisco piece with no serial', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1884-s/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1884-s/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1884-s/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1884-s/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1884-s'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /George T\. Morgan/);
    assert.match(data, /KM# 110 · PCGS# 7156 · N# 1492/);
    assert.match(data, /26,73 g/);
    assert.match(data, /26\.73 g/);
    assert.match(data, /3\.200\.000/);
    assert.match(data, /3,200,000/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1884-s-composite\.jpg/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1884-s-1\/7156/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /20 Stat\. 25/);
    assert.match(data, /Bland-Allison/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.doesNotMatch(data, /\$\d+\.\d{2}/);
    assert.doesNotMatch(data, /199,980/);
    assert.match(holdings, /id: 'us-1884-s-1-dolar-morgan', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1884-s-morgan-pcgs7156/);
  });
});

describe('US Hard Times HT-16 1841 Webster token', () => {
  it('registers a bilingual no-serial plain-edge type, with the reeded edge unassigned', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/', 'en'),
      '/en/collection/united-states-numismatics/ht-16-1841-daniel-webster/',
    );
    assert.match(data, /id: 'ht-16-1841-daniel-webster'/);
    assert.match(data, /CONSTITUTION/);
    assert.match(data, /MILLIONS FOR DEFENCE/);
    assert.match(data, /NOT ONE CENT/);
    assert.match(data, /DeWitt CE-1838-8/);
    assert.match(data, /Wright 11-280a/);
    assert.match(data, /N#121196/);
    assert.match(data, /PCGS 77215/);
    assert.match(data, /HT-16A/);
    assert.match(data, /el 1838 no cambia la fecha 1841/);
    assert.match(data, /número de variedad de Lyman H\. Low, no un serial/);
    assert.doesNotMatch(data, /serial: '58'/);
    assert.match(data, /no_serial_reason:\n      'Private 1841 Hard Times political token/);
    assert.match(data, /united-states-hard-times-token-ht-16-1841-front\.jpg/);
    assert.match(data, /en\.numista\.com\/121196/);
    assert.match(data, /nmah_1447779/);
    assert.match(data, /1841-token-ht-16-daniel-webster-bn\/77215/);
    assert.doesNotMatch(data, /\$99/);
    assert.doesNotMatch(data, /\$408/);
    assert.doesNotMatch(data, /\$450/);
    assert.match(holdings, /id: 'us-1841-ht-16-daniel-webster', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1841-ht-16-low-58/);
    assert.match(hardTimesEssay, /HT-16/);
  });
});

describe('US 1878-CC Morgan dollar', () => {
  it('registers one bilingual Carson City dollar in a PCGS holder, with cert transcribed and unverified', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1878-cc/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1878-cc/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1878-cc'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7080 · N# 1492/);
    assert.match(data, /7495\.60\/72833930/);
    assert.match(data, /2\.212\.000/);
    assert.match(data, /2,212,000/);
    assert.match(data, /60\.993/);
    assert.match(data, /60,993/);
    assert.match(data, /295\.000/);
    assert.match(data, /195\.000/);
    assert.match(data, /George T\. Morgan/);
    assert.match(data, /marca CC/);
    assert.match(data, /no se verificó de forma independiente/);
    assert.match(data, /not independently verified/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1878-cc-composite\.jpg/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1878-cc-front\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1878-cc-1\/7080/);
    assert.match(data, /pcgs.com\/cert\/72833930/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /16 de abril de 1878/);
    assert.match(data, /16 April 1878/);
    assert.doesNotMatch(data, /serial: '/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-morgan-1878-cc'"),
      data.indexOf("id: '1-dolar-morgan-1884-s'"),
    );
    assert.doesNotMatch(piece, /cert_number:/);
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1878-cc', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1878-cc-morgan-pcgs72833930/);
    for (const file of [
      'united-states-mint-1-dollar-morgan-1878-cc-front.png',
      'united-states-mint-1-dollar-morgan-1878-cc-back.png',
      'united-states-mint-1-dollar-morgan-1878-cc-composite.jpg',
    ]) {
      readFileSync(new URL(`../../catalog-src/catalog/united-states/${file}`, import.meta.url));
    }
  });
});

describe('US 1883-CC Morgan dollar', () => {
  it('registers one bilingual unslabbed Carson City dollar with no serial', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1883-cc/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883-cc/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1883-cc/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1883-cc'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /George T\. Morgan/);
    assert.match(data, /KM# 110 · PCGS# 7144 · N# 1492/);
    assert.match(data, /Plata \.900 \(90 % Ag, 10 % Cu\)/);
    assert.match(data, /Silver \.900 \(90% Ag, 10% Cu\)/);
    assert.match(data, /26,73 g/);
    assert.match(data, /26\.73 g/);
    assert.match(data, /1\.204\.000/);
    assert.match(data, /1,204,000/);
    assert.match(data, /755\.518/);
    assert.match(data, /755,518/);
    assert.match(data, /700\.000/);
    assert.match(data, /700,000/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan silver dollar/);
    assert.match(data, /united-states-mint-1-dollar-1883-cc-morgan-composite\.jpg/);
    assert.match(
      data,
      /united-states-mint-1-dollar-1883-cc-morgan-back\.jpg',\n      width: 1672,\n      height: 941,\n      faceWidth: 1672,\n      faceHeight: 941,/,
    );
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1883-cc-1\/7144/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /Bland–Allison/);
    assert.match(data, /marca CC/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.doesNotMatch(data, /\$\d+\.\d{2}/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1883-cc', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1883-cc-morgan-km110/);
  });
});

describe('US 1883 Morgan dollar', () => {
  it('registers one bilingual unslabbed Philadelphia piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1883/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1883/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1883'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7142 · N# 1492/);
    assert.match(data, /12\.290\.000/);
    assert.match(data, /12,290,000/);
    assert.match(data, /3\.000\.000/);
    assert.match(data, /3,000,000/);
    assert.match(data, /350\.000/);
    assert.match(data, /350,000/);
    assert.match(data, /17\.000/);
    assert.match(data, /17,000/);
    assert.match(data, /VAM-10/);
    assert.match(data, /Sextupled Stars/);
    assert.match(data, /sin marca/);
    assert.match(data, /no mint mark/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1883-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1883-1\/7142/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-morgan-1883',"),
      data.indexOf("id: '1-dolar-morgan-1885-cc'"),
    );
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1883', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1883-morgan-km110/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-morgan-1883-${side}.png`,
          import.meta.url,
        ),
      );
    }
  });
});

describe('US 1885-CC Morgan dollar', () => {
  it('registers one bilingual unslabbed Carson City piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1885-cc/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1885-cc/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1885-cc'/);
    assert.match(data, /id: 'dolar-morgan'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7160 · N# 1492/);
    assert.match(data, /228\.000/);
    assert.match(data, /228,000/);
    assert.match(data, /148\.285/);
    assert.match(data, /174\.250/);
    assert.match(data, /155\.750/);
    assert.match(data, /George T\. Morgan/);
    assert.match(data, /marca CC/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1885-cc-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1885-cc-1\/7160/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /sin procedencia GSA/);
    assert.match(data, /no documented GSA provenance/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.doesNotMatch(data, /\$\d+\.\d{2}/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1885-cc', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1885-cc-morgan-km110/);
  });
});

describe('US 1887-S Morgan dollar', () => {
  it('registers one bilingual unslabbed San Francisco piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1887-s/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1887-s/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1887-s'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7180 · N# 1492/);
    assert.match(data, /1\.771\.000/);
    assert.match(data, /1,771,000/);
    assert.match(data, /180\.000/);
    assert.match(data, /60\.000/);
    assert.match(data, /1\.300/);
    assert.match(data, /1,300/);
    assert.match(data, /VAM-2/);
    assert.match(data, /fecha mejor/);
    assert.match(data, /better date/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1887-s-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1887-s-1\/7180/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /20 Stat\. 25/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-morgan-1887-s'"),
      data.indexOf("id: '1-dolar-morgan-1891-cc'"),
    );
    assert.doesNotMatch(piece, /\$\d+/);
    assert.doesNotMatch(piece, /13,?992/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1887-s', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1887-s-morgan-km110/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-morgan-1887-s-${side}.png`,
          import.meta.url,
        ),
      );
    }
  });
});

describe('US 1891-CC Morgan dollar', () => {
  it('registers one bilingual unslabbed Carson City piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1891-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1891-cc/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1891-cc/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1891-cc/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1891-cc'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7206 · N# 1492/);
    assert.match(data, /1\.618\.000/);
    assert.match(data, /1,618,000/);
    assert.match(data, /162\.000/);
    assert.match(data, /80\.000/);
    assert.match(data, /5\.687/);
    assert.match(data, /Sherman/);
    assert.match(data, /Spitting Eagle/);
    assert.match(data, /VAM-3/);
    assert.match(data, /VAM-7/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1891-cc-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1891-cc-1\/7206/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /stacksbowers.com\/coin-resource-center\/coin\/1891-cc-morgan-dollar/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-morgan-1891-cc'"),
      data.indexOf("id: '1-dolar-morgan-1893'"),
    );
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1891-cc', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1891-cc-morgan-km110/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-morgan-1891-cc-${side}.png`,
          import.meta.url,
        ),
      );
    }
  });
});

describe('US 1893-CC Morgan dollar', () => {
  it('registers one bilingual unslabbed Carson City piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893-cc/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1893-cc/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1893-cc'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7222 · N# 1492/);
    assert.match(data, /677\.000/);
    assert.match(data, /677,000/);
    assert.match(data, /48\.000/);
    assert.match(data, /26\.000/);
    assert.match(data, /último año de acuñación/);
    assert.match(data, /final year of coinage/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1893-cc-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1893-cc-1\/7222/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /usmint\.gov\/news\/inside-the-mint\/the-history-of-the-carson-city-mint/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-morgan-1893-cc'"),
      data.indexOf("id: '1-dolar-morgan-1893-s'"),
    );
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1893-cc', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1893-cc-morgan-km110/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-morgan-1893-cc-${side}.png`,
          import.meta.url,
        ),
      );
    }
  });
});

describe('US 1893-S Morgan dollar', () => {
  it('registers one bilingual unslabbed San Francisco piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893-s/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1893-s/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1893-s'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7226 · N# 1492/);
    assert.match(data, /100\.000/);
    assert.match(data, /100,000/);
    assert.match(data, /9\.948/);
    assert.match(data, /9,948/);
    assert.match(data, /marca S/);
    assert.match(data, /S mint mark/);
    assert.match(data, /las fotos no confirman autenticidad/);
    assert.match(data, /photographs do not confirm authenticity/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1893-s-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1893-s-1\/7226/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.match(data, /usmint\.gov\/news\/inside-the-mint\/one-hundred-years-of-silver-dollar-coinage-1878-1978/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const piece = data.slice(
      data.indexOf("id: '1-dolar-morgan-1893-s'"),
      data.indexOf("id: 'medalla-1836-primera-acunacion-vapor'"),
    );
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1893-s', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1893-s-morgan-km110/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-morgan-1893-s-${side}.png`,
          import.meta.url,
        ),
      );
    }
  });
});

describe('US 1893 Morgan dollar', () => {
  it('registers one bilingual unslabbed Philadelphia piece with no serial and no cert', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893/',
    );
    const esCoin = readFileSync(
      new URL('../pages/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/index.astro', import.meta.url),
      'utf8',
    );
    const enCoin = readFileSync(
      new URL('../pages/en/collection/united-states-numismatics/1-dollar-morgan-1893/index.astro', import.meta.url),
      'utf8',
    );
    assert.match(esCoin, /UnitedStatesCoinPage locale="es"/);
    assert.match(enCoin, /UnitedStatesCoinPage locale="en"/);
    assert.match(data, /id: '1-dolar-morgan-1893'/);
    assert.match(data, /chapterId: 'dolar-morgan'/);
    assert.match(data, /KM# 110 · PCGS# 7220 · N# 1492/);
    assert.match(data, /389\.000/);
    assert.match(data, /389,000/);
    assert.match(data, /378\.000/);
    assert.match(data, /378,000/);
    assert.match(data, /40\.000/);
    assert.match(data, /20\.000/);
    assert.match(data, /VAM-4/);
    assert.match(data, /1 de junio de 1893/);
    assert.match(data, /1 June 1893/);
    assert.match(data, /1 de noviembre de 1893/);
    assert.match(data, /1 November 1893/);
    assert.match(data, /sin marca/);
    assert.match(data, /no mint mark/);
    assert.match(data, /no_serial_reason:\n      'Struck United States Morgan dollar/);
    assert.match(data, /united-states-mint-1-dollar-morgan-1893-composite\.png/);
    assert.match(data, /pcgs.com\/coinfacts\/coin\/1893-1\/7220/);
    assert.match(data, /en\.numista\.com\/1492/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    assert.doesNotMatch(data, /\$\d+\.\d{2}/);
    const piece = data.slice(data.indexOf("id: '1-dolar-morgan-1893',"), data.indexOf("id: '1-dolar-morgan-1893-cc'"));
    assert.doesNotMatch(piece, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-morgan-1893', kind: 'coin', country: 'US'/);
    assert.match(holdings, /us-1893-morgan-km110/);
    assert.equal(holdings.trimEnd().endsWith("{ id: 'us-1893-morgan-km110' },\n];") || holdings.includes("id: 'us-1893-morgan-km110'"), true);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-morgan-1893-${side}.png`,
          import.meta.url,
        ),
      );
    }
  });
});

describe('US Morgan dollar original run, 1878–1904', () => {
  it('keeps a bilingual series page, like Hard Times, and does not publish prices', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904/', 'en'),
      '/en/collection/united-states-numismatics/morgan-silver-dollars-original-run-1878-1904/',
    );
    assert.match(data, /USA_MORGAN_PATH = '\/coleccion\/estados-unidos-numismatica\/dolar-morgan-emision-original-1878-1904\/'/);
    assert.match(data, /if \(id === 'dolar-morgan'\) return morganPath\(locale\)/);
    assert.match(esMorganSeries, /UnitedStatesMorganDollarsSeriesPage locale="es"/);
    assert.match(enMorganSeries, /UnitedStatesMorganDollarsSeriesPage locale="en"/);
    assert.match(morganPage, /id="main-content"/);
    assert.match(morganPage, /SeriesHero/);
    assert.match(morganPage, /collectionPageJsonLd/);
    assert.match(morganPage, /max-w-\[46rem\]/);
    assert.match(morganPage, /max-w-content/);
    assert.doesNotMatch(morganPage, /blog/);
    assert.match(morganEssay, /hero-morgan-dollars-1878-1904\.jpg/);
    assert.match(morganEssay, /chapterId === 'dolar-morgan'/);
    assert.match(morganEssay, /Morgan Silver Dollars — Original Run \(1878–1904\)/);
    assert.match(morganEssay, /Bland-Allison/);
    assert.match(morganEssay, /Pittman/);
    assert.match(morganEssay, /1884-S/);
    assert.match(morganEssay, /1883-CC/);
    assert.match(morganEssay, /1885-CC/);
    assert.match(morganEssay, /Esta página no publica precios/);
    assert.match(morganEssay, /This page does not publish prices/);
    assert.doesNotMatch(morganEssay, /\$2,086,875/);
    assert.doesNotMatch(morganEssay, /\$750,000/);
    assert.doesNotMatch(morganPage, /EditorialArticlePage/);
    assert.match(morganEssay, /Number\(a\.year\) - Number\(b\.year\)/);
    assert.match(morganEssay, /morganHoldingsByMint/);
    assert.match(morganEssay, /mintCarsonCity: 'Carson City'/);
    assert.match(morganEssay, /mintSanFrancisco: 'San Francisco'/);
    assert.match(morganEssay, /mintPhiladelphia: 'Filadelfia'/);
    assert.match(morganEssay, /mintPhiladelphia: 'Philadelphia'/);
    assert.match(morganPage, /morganHoldingsByMint/);
    assert.match(morganPage, /morgan-mint-\$\{group\.id\}-heading/);
    assert.match(morganEssay, /1878-CC, 1883, 1883-CC, 1884-S, 1885-CC, 1887-S, 1891-CC, 1893-CC, 1893-S/);
  });
});

describe('US 1836 First Steam Coinage medal', () => {
  it('registers one bilingual Mint medal, with the yellow-bronze restrike left provisional', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/medalla-1836-primera-acunacion-a-vapor/', 'en'),
      '/en/collection/united-states-numismatics/medal-1836-first-steam-coinage/',
    );
    assert.match(data, /id: 'medalla-1836-primera-acunacion-vapor'/);
    assert.match(data, /chapterId: 'medallas-ceca'/);
    assert.match(data, /artform: 'Medal'/);
    assert.match(data, /Julian MT-21 · PCGS #783671 · Smithsonian 1991\.0009\.0520/);
    assert.match(data, /Bronce amarillo provisional/);
    assert.match(data, /Yellow-bronze restrike, provisional/);
    assert.match(data, /united-states-mint-medal-1836-first-steam-coinage-mt-21-composite\.jpg/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-medal-1836-first-steam-coinage-mt-21-${side}.jpg`,
          import.meta.url,
        ),
      );
    }
    assert.match(data, /united-states-mint-medal-1836-first-steam-coinage-mt-21-front\.jpg/);
    assert.match(data, /united-states-mint-medal-1836-first-steam-coinage-mt-21-back\.jpg/);
    assert.match(data, /no_serial_reason:\n      'United States Mint commemorative medal/);
    assert.match(data, /MAR\. 23 sobre FEB\. 22/);
    assert.match(data, /The Very First/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const medal = data.slice(data.indexOf("id: 'medalla-1836-primera-acunacion-vapor'"));
    assert.doesNotMatch(medal, /\$\d+/);
    assert.match(holdings, /id: 'us-medalla-1836-primera-acunacion-vapor', kind: 'coin', country: 'US'/);
    assert.match(holdings, /id: 'us-1836-medalla-j-mt-21'/);
  });
});

describe('American Silver Eagle, 1986–2026', () => {
  it('keeps a bilingual series page under USA numismatics and does not publish prices', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026/', 'en'),
      '/en/collection/united-states-numismatics/american-silver-eagle-1986-2026/',
    );
    assert.match(data, /USA_SILVER_EAGLE_PATH = '\/coleccion\/estados-unidos-numismatica\/aguila-de-plata-1986-2026\/'/);
    assert.match(data, /if \(id === 'american-silver-eagle'\) return silverEaglePath\(locale\)/);
    assert.match(data, /id: 'american-silver-eagle'/);
    assert.match(esSilverEagleSeries, /UnitedStatesSilverEagleSeriesPage locale="es"/);
    assert.match(enSilverEagleSeries, /UnitedStatesSilverEagleSeriesPage locale="en"/);
    assert.match(silverEaglePage, /id="main-content"/);
    assert.match(silverEaglePage, /collectionPageJsonLd/);
    assert.match(silverEaglePage, /max-w-\[46rem\]/);
    assert.match(silverEaglePage, /max-w-content/);
    assert.doesNotMatch(silverEaglePage, /SeriesHero/);
    assert.doesNotMatch(silverEaglePage, /blog/);
    assert.match(silverEagleEssay, /chapterId === 'american-silver-eagle'/);
    assert.match(silverEagleEssay, /American Silver Eagle \(1986–2026\)/);
    assert.match(silverEagleEssay, /Liberty Coin Act/);
    assert.match(silverEagleEssay, /Emily Damstra/);
    assert.match(silverEagleEssay, /Esta página no publica precios/);
    assert.match(silverEagleEssay, /This page does not publish prices/);
    assert.match(silverEagleEssay, /Un American Silver Eagle de 1988/);
    assert.match(silverEagleEssay, /One 1988 American Silver Eagle/);
    assert.match(silverEagleEssay, /silverEagleKeyRows/);
    assert.match(silverEagleEssay, /silverEagleMintageRows/);
    assert.match(silverEagleEssay, /5393005/);
    assert.match(silverEagleEssay, /3603386/);
    assert.match(silverEagleEssay, /40020000/);
    assert.match(silverEagleEssay, /Las ventas publicadas no coinciden/);
    assert.match(silverEagleEssay, /Las cuentas de cierre no coinciden/);
    assert.match(silverEagleEssay, /El año sigue abierto/);
    assert.match(silverEaglePage, /silver-eagle-key-heading/);
    assert.match(silverEaglePage, /silver-eagle-mintage-heading/);
    assert.doesNotMatch(silverEagleEssay, /79[,.]?500/);
    assert.doesNotMatch(silverEagleEssay, /79[,.]?640/);
    assert.doesNotMatch(silverEagleEssay, /240[,.]?000/);
    assert.doesNotMatch(silverEagleEssay, /\$\d+\.\d{2}/);
    assert.doesNotMatch(silverEagleEssay, /Pembroke Pines/);
    assert.doesNotMatch(silverEagleEssay, /Todavía no hay un American Silver Eagle catalogado/);
  });
});

describe('US 1988 American Silver Eagle', () => {
  it('registers one bilingual bullion dollar, unassigned to a mint facility', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-aguila-plata-1988/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-american-silver-eagle-1988/',
    );
    assert.match(data, /id: '1-dolar-aguila-plata-1988'/);
    assert.match(data, /chapterId: 'american-silver-eagle'/);
    assert.match(data, /1 dólar · American Silver Eagle · 1988/);
    assert.match(data, /1 dollar · American Silver Eagle · 1988/);
    assert.match(data, /KM# 273 · PCGS# 9816 · Schön# 216 · N# 1493/);
    assert.match(data, /5\.004\.646/);
    assert.match(data, /5,004,646/);
    assert.match(data, /4\.249\.646/);
    assert.match(data, /755\.000/);
    assert.match(data, /4,900,000/);
    assert.match(data, /no_serial_reason:\n      'Struck American Silver Eagle bullion dollar/);
    assert.match(data, /united-states-mint-1-dollar-1988-american-silver-eagle-composite\.jpg/);
    assert.match(data, /united-states-mint-1-dollar-1988-american-silver-eagle-front\.jpg/);
    assert.match(data, /united-states-mint-1-dollar-1988-american-silver-eagle-back\.jpg/);
    for (const side of ['composite', 'front', 'back']) {
      readFileSync(
        new URL(
          `../../catalog-src/catalog/united-states/united-states-mint-1-dollar-1988-american-silver-eagle-${side}.jpg`,
          import.meta.url,
        ),
      );
    }
    assert.match(data, /31 U\.S\.C\. § 5112\(e\)/);
    assert.match(data, /coinworld.com\/news\/us-coins\/mint-foia-response-confirms-origins-of-american-eagles/);
    assert.match(data, /Siete capítulos/);
    assert.match(data, /Seven chapters/);
    assert.doesNotMatch(data, /id: 'aguila-de-plata'/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /cert_number:/);
    const eagle = data.slice(data.indexOf("id: '1-dolar-aguila-plata-1988'"));
    assert.doesNotMatch(eagle, /\$\d+/);
    assert.match(holdings, /id: 'us-1-dolar-aguila-plata-1988', kind: 'coin', country: 'US'/);
    assert.match(holdings, /id: 'us-1988-silver-eagle-km273'/);
    assert.match(data, /Sin marca de ceca; este ejemplar no se asigna/);
  });
});
