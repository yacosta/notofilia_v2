import { CHINA_PATH } from '../data/china';
import { COLOMBIA_PATH } from '../data/colombia';
import { BANCA_LIBRE_PATH } from '../data/colombia-banca-libre';
import { noteById as colombiaNoteById } from '../data/colombia-notes';
import { NOTAFILIA_NOTES_CATALOG_PATH } from '../data/collection-note-catalog';
import { COLOMBIA_COINAGE_PATH } from '../data/colombia-coinage';
import {
  USA_BARABOO_SCRIP_PATH,
  USA_COLONIAL_PATH,
  USA_OBSOLETE_PATH,
  USA_MISC_PATH,
  USA_MPC_PATH,
  USA_MPC_PROGRAM_PATH,
  USA_PATH,
  USA_RENCY_PATH,
  barabooScripSeriesCopy,
  colonialSeriesCopy,
  obsoleteSeriesCopy,
  noteById,
  notesForChapter,
} from '../data/estados-unidos';
import { NETHERLANDS_COINAGE_PATH, NUMISMATICS_PATH } from '../data/netherlands-coinage';
import { SPAIN_COINAGE_PATH, coinById as spainCoinById } from '../data/espana-coinage';
import { PUERTO_RICO_COINAGE_PATH, coinById as puertoRicoCoinById } from '../data/puerto-rico-coinage';
import { VEGA_REDONDA_PATH, vegaRedondaCopy, vegaRedondaTokens } from '../data/vega-redonda';
import { LIBERIA_COINAGE_PATH, coinById as liberiaCoinById } from '../data/liberia-coinage';
import { FIJI_COINAGE_PATH, coinById as fijiCoinById } from '../data/fiji-coinage';
import {
  USA_COINAGE_PATH,
  USA_HARD_TIMES_PATH,
  USA_MORGAN_PATH,
  USA_SILVER_EAGLE_PATH,
  coinById,
  morganOriginalRunCoins,
} from '../data/estados-unidos-coinage';
import { morganSeriesCopy } from '../data/estados-unidos-morgan-dollars';
import { silverEagleHoldings, silverEagleSeriesCopy } from '../data/estados-unidos-silver-eagle';
import {
  INDIAN_HEAD_QUARTER_EAGLE_PATH,
  indianHeadQuarterEagleCopy,
} from '../data/indian-head-quarter-eagle';
import { SERIES_PATH } from '../data/philippines-victory-66';
import {
  POLIMERO_CANADA_PATH,
  POLIMERO_INGLATERRA_PATH,
  POLIMERO_MALASIA_PATH,
  POLIMERO_MUNDIAL_PATH,
} from '../data/polimero-mundial';
import { PUERTO_RICO_PATH } from '../data/puerto-rico';
import { ECUADOR_PATH } from '../data/ecuador';
import { MEXICO_PATH } from '../data/mexico';
import { GUATEMALA_PATH } from '../data/guatemala';
import { NOTAFILIA_PATH } from '../data/notafilia';
import { GIORI_TEST_NOTES_PATH } from '../data/giori-test-notes';
import { EDUCATIONAL_SERIES_PATH, educationalSeriesCopy } from '../data/educational-series-1896';
import { LAZARETTOS_NUMISMATICS_PATH } from '../data/lazarettos-numismatics';
import { COSCOJAS_SANTANDER_PATH } from '../data/coscojas-santander';
import { POPAYAN_1_ESCUDO_CARLOS_IV_PATH } from '../data/popayan-1-escudo-carlos-iv';
import { SANTA_FE_MINT_PATH } from '../data/santa-fe-mint';
import { HACIENDA_TOKENS_PATH } from '../data/hacienda-tokens';
import { MANZANO_FARMING_PATH } from '../data/manzano-farming';
import { CUADRA_UNA_MITAD_PATH } from '../data/cuadra-una-mitad-piece';
import { WWII_EMERGENCY_PATH } from '../data/wwii-emergency-banknotes';
import { ABOUT_PATH } from '../data/about';
import { COMPARISON_PATH } from '../data/comparison';
import { CONTACT_PATH } from '../data/contact';
import { FANCY_SERIAL_PATH } from '../data/reference-tools';
import { footerLinksFromNav, footerTopLevelLinks } from './footer-nav';

export type { FooterLink } from './footer-nav';
export { footerLinksFromNav, footerTopLevelLinks } from './footer-nav';

export type NavNode = {
  id: string;
  es: string;
  en: string;
  href?: string;
  /**
   * ISO 3166-1 alpha-2 or a custom flag code (`co-1889`, `us-13`, `us-25`, Hawaii `us-hi`) for a decorative flag.
   * Required on country rows under Notafilia, Numismática, and polymer country children
   * (China `cn`, England `gb`, …). Continent headings and catalog/misc links omit it.
   * Add the code to `CountryFlag` `FLAG_CODES` and its matching asset in `public/flags/`.
   */
  flag?: string;
  /** Decorative mark for non-country panel links (Recursos, polymer continents, US series cases). */
  icon?: 'guides' | 'glossary' | 'news' | 'identify' | 'asia' | 'europe' | 'north-america' | 'rency' | 'miscellaneous' | 'circus';
  /**
   * Second mega-menu column. `peer` repeats the same country rows (Numismática: three per column).
   * `aside` keeps that group's children visible (world polymer).
   */
  column?: 'main' | 'aside' | 'peer';
  /** Lay out this item's child links in a single desktop row (Recursos). */
  layout?: 'horizontal';
  /** Individual banknote or coin. Omitted from the server-rendered header. */
  holding?: boolean;
  /** Show children without a collapsed disclosure. Use when the label has no hub URL. */
  expanded?: boolean;
  children?: NavNode[];
};

export { navColumns } from './nav-columns';

const usTrumpDollar = coinById('1-dolar-trump-1776-2026');
if (!usTrumpDollar) {
  throw new Error('Missing US Trump dollar coin for mega-nav');
}

const usQuarterEagle1878 = coinById('2-50-dolares-1878-liberty-head');
if (!usQuarterEagle1878) {
  throw new Error('Missing US 1878 Liberty Head quarter eagle for mega-nav');
}

const usQuarterEagle1908 = coinById('2-50-dolares-1908-cabeza-de-indio');
if (!usQuarterEagle1908) {
  throw new Error('Missing US 1908 Indian Head quarter eagle for mega-nav');
}

const usQuarterEagle1912 = coinById('2-50-dolares-1912-indian-head');
if (!usQuarterEagle1912) {
  throw new Error('Missing US 1912 Indian Head quarter eagle for mega-nav');
}

const usGoldDollar1856 = coinById('1-dolar-oro-1856-cabeza-grande');
if (!usGoldDollar1856) {
  throw new Error('Missing US 1856 Indian Princess gold dollar for mega-nav');
}

const usSilverEagle1988 = coinById('1-dolar-aguila-plata-1988');
if (!usSilverEagle1988) {
  throw new Error('Missing US 1988 American Silver Eagle for mega-nav');
}

const usMorganOriginalRun = morganOriginalRunCoins();
if (usMorganOriginalRun.length === 0) {
  throw new Error('Missing original-run Morgan dollars for mega-nav');
}

const usSilverEagles = silverEagleHoldings();
if (!usSilverEagles.some((coin) => coin.id === usSilverEagle1988.id)) {
  throw new Error('The 1988 American Silver Eagle must sit under the series menu');
}

const usHt34 = coinById('ht-34-1837-burro-tortuga');
if (!usHt34) {
  throw new Error('Missing US Hard Times HT-34 token for mega-nav');
}

const usHt181 = coinById('ht-181-c1835-john-j-adams');
if (!usHt181) {
  throw new Error('Missing US Hard Times HT-181 token for mega-nav');
}

const usHt10a = coinById('ht-10a-1834-jabali');
if (!usHt10a) {
  throw new Error('Missing US Hard Times HT-10A token for mega-nav');
}

const usHt16 = coinById('ht-16-1841-daniel-webster');
if (!usHt16) {
  throw new Error('Missing US Hard Times HT-16 token for mega-nav');
}

const usSteamMedal = coinById('medalla-1836-primera-acunacion-vapor');
if (!usSteamMedal) {
  throw new Error('Missing US 1836 First Steam Coinage medal for mega-nav');
}

const spainHalfEscudo = spainCoinById('medio-escudo-madrid-1757-jb');
if (!spainHalfEscudo) {
  throw new Error('Missing Spain 1757 Madrid half escudo for mega-nav');
}

const spainTwoEscudos = spainCoinById('2-escudos-sevilla-felipe-ii-s-d');
if (!spainTwoEscudos) {
  throw new Error('Missing Spain Philip II Seville 2 escudos for mega-nav');
}

const puertoRico20Centavos = puertoRicoCoinById('20-centavos-1895-pgv');
if (!puertoRico20Centavos) {
  throw new Error('Missing Puerto Rico 1895 20 centavos for mega-nav');
}

const puertoRico10Centavos = puertoRicoCoinById('10-centavos-alfonso-xiii-pgv');
if (!puertoRico10Centavos) {
  throw new Error('Missing Puerto Rico 10 centavos for mega-nav');
}

const puertoRico1Peso = puertoRicoCoinById('1-peso-1895-pgv');
if (!puertoRico1Peso) {
  throw new Error('Missing Puerto Rico 1895 1 peso for mega-nav');
}

const puertoRico40Centavos = puertoRicoCoinById('40-centavos-1896-pgv');
if (!puertoRico40Centavos) {
  throw new Error('Missing Puerto Rico 1896 40 centavos for mega-nav');
}

const liberia20Dollars = liberiaCoinById('20-dolares-1997-dragon-hong-kong');
if (!liberia20Dollars) {
  throw new Error('Missing Liberia 1997 20 dollars for mega-nav');
}

const fijiCocaColaDollar = fijiCoinById('1-dolar-2018-tapa-coca-cola');
if (!fijiCocaColaDollar) {
  throw new Error('Missing Fiji 2018 Coca-Cola dollar for mega-nav');
}

const colombia1PesoBanRep = colombiaNoteById('1-peso-oro-1959-1977');
if (!colombia1PesoBanRep) {
  throw new Error('Missing Colombia BanRep 1 peso 1959–1977 note for mega-nav');
}

const colonialNotes = notesForChapter('us-colonial');
const obsoleteNotes = notesForChapter('us-obsoleto');

export const megaNav: NavNode[] = [
  {
    id: 'coleccion-notofilia',
    es: 'Colección Virtual - Notafilia',
    en: 'Virtual Collection - Notaphily',
    href: NOTAFILIA_PATH,
    children: [
      {
        id: 'catalogo-billetes',
        es: 'Catálogo visual de billetes',
        en: 'Visual banknote catalog',
        href: NOTAFILIA_NOTES_CATALOG_PATH,
      },
      {
        id: 'colombia',
        es: 'Billetes de Colombia',
        en: 'Colombian banknotes',
        href: COLOMBIA_PATH,
        flag: 'co',
        children: [
          {
            id: 'banca-libre',
            es: 'Banca libre (1870–1887)',
            en: 'Free banking (1870–1887)',
            href: BANCA_LIBRE_PATH,
            flag: 'co-1889',
          },
          {
            id: 'colombia-1-peso-oro-1959-1977',
            es: 'Banco de la República - 1 peso (1959 - 1977)',
            en: 'Banco de la República - 1 peso (1959 - 1977)',
            href: colombia1PesoBanRep.path,
            holding: true,
          },
          {
            id: 'emisiones-extranjero-guatemala',
            es: 'Guatemala (Emisiones en el Extranjero)',
            en: 'Guatemala (Issues Abroad)',
            href: GUATEMALA_PATH,
            flag: 'gt',
          },
        ],
      },
      {
        id: 'estados-unidos',
        es: 'Estados Unidos',
        en: 'United States',
        href: USA_PATH,
        flag: 'us',
        children: [
          {
            id: 'moneda-colonial',
            es: `${colonialSeriesCopy.es.title} (${colonialSeriesCopy.es.kicker})`,
            en: `${colonialSeriesCopy.en.title} (${colonialSeriesCopy.en.kicker})`,
            href: USA_COLONIAL_PATH,
            flag: 'us-13',
            children: colonialNotes.map((note) => ({
              id: note.id,
              es: note.title.es,
              en: note.title.en,
              href: note.path,
              holding: true,
            })),
          },
          {
            id: 'billetes-obsoletos',
            es: `${obsoleteSeriesCopy.es.title} (${obsoleteSeriesCopy.es.kicker})`,
            en: `${obsoleteSeriesCopy.en.title} (${obsoleteSeriesCopy.en.kicker})`,
            href: USA_OBSOLETE_PATH,
            flag: 'us-25',
            children: obsoleteNotes.map((note) => ({
              id: note.id,
              es: note.title.es,
              en: note.title.en,
              href: note.path,
              holding: true,
            })),
          },
          {
            id: 'serie-educativa-1896',
            es: educationalSeriesCopy.es.nav,
            en: educationalSeriesCopy.en.nav,
            href: EDUCATIONAL_SERIES_PATH,
            flag: 'us',
            children: [
              noteById('1-dolar-certificado-plata-1896'),
              noteById('2-dolares-certificado-plata-1896'),
              noteById('5-dolares-certificado-plata-1896'),
            ].flatMap((note) =>
              note
                ? [
                    {
                      id: note.id,
                      es: note.title.es,
                      en: note.title.en,
                      href: note.path,
                      holding: true,
                    },
                  ]
                : [],
            ),
          },
          {
            id: 'filipinas',
            es: 'Filipinas (1916 - 1945)',
            en: 'Philippines (1916 - 1945)',
            href: SERIES_PATH,
            flag: 'ph',
          },
          {
            id: 'billetes-emergencia-iigm',
            es: 'Billetes de emergencia de la II Guerra Mundial',
            en: 'World War II emergency banknotes',
            href: WWII_EMERGENCY_PATH,
            flag: 'us-hi',
          },
          {
            id: 'mpc',
            es: 'MPC - Guerra de Corea (1951 - 1954)',
            en: 'MPC - Korean War (1951 - 1954)',
            href: USA_MPC_PROGRAM_PATH,
            flag: 'kr',
          },
          {
            id: 'mpc-vietnam',
            es: 'MPC - Guerra de Vietnam (1955-1975)',
            en: 'MPC - Vietnam War (1955-1975)',
            href: USA_MPC_PATH,
            flag: 'vn',
          },
          {
            id: 'rency',
            es: 'Rency',
            en: 'Rency',
            href: USA_RENCY_PATH,
            icon: 'rency',
          },
          {
            id: 'miscelaneos',
            es: 'Misceláneos',
            en: 'Miscellaneous',
            href: USA_MISC_PATH,
            icon: 'miscellaneous',
          },
          {
            id: 'scrip-baraboo',
            es: barabooScripSeriesCopy.es.title,
            en: barabooScripSeriesCopy.en.title,
            href: USA_BARABOO_SCRIP_PATH,
            icon: 'circus',
          },
        ],
      },
      {
        id: 'puerto-rico',
        es: 'Puerto Rico',
        en: 'Puerto Rico',
        href: PUERTO_RICO_PATH,
        flag: 'pr',
      },
      {
        id: 'ecuador',
        es: 'Ecuador',
        en: 'Ecuador',
        href: ECUADOR_PATH,
        flag: 'ec',
      },
      {
        id: 'mexico',
        es: 'México',
        en: 'Mexico',
        href: MEXICO_PATH,
        flag: 'mx',
      },
      {
        id: 'moneda-prueba-giori',
        es: 'Moneda de prueba Giori',
        en: 'Giori test currency',
        href: GIORI_TEST_NOTES_PATH,
        icon: 'guides',
      },
      {
        id: 'polimero',
        es: 'Billetes de polímero mundial',
        en: 'World polymer banknotes',
        href: POLIMERO_MUNDIAL_PATH,
        column: 'aside',
        // Each country is a direct link. Asia, Europe, and North America have no hub page, so the menu does not keep an unlinked region label.
        children: [
          { id: 'polimero-china', es: 'China', en: 'China', href: CHINA_PATH, flag: 'cn' },
          {
            id: 'polimero-malasia',
            es: 'Malasia',
            en: 'Malaysia',
            href: POLIMERO_MALASIA_PATH,
            flag: 'my',
          },
          {
            id: 'polimero-inglaterra',
            es: 'Inglaterra',
            en: 'England',
            href: POLIMERO_INGLATERRA_PATH,
            flag: 'gb',
          },
          {
            id: 'polimero-canada',
            es: 'Canadá',
            en: 'Canada',
            href: POLIMERO_CANADA_PATH,
            flag: 'ca',
          },
        ],
      },
    ],
  },
  {
    id: 'numismatica-mundial',
    es: 'Colección Virtual - Numismática',
    en: 'Virtual Collection - Numismatics',
    href: NUMISMATICS_PATH,
    children: [
      {
        id: 'colombia-monedas',
        es: 'Monedas de Colombia',
        en: 'Colombian coins',
        href: COLOMBIA_COINAGE_PATH,
        flag: 'co',
        children: [
          {
            id: 'casa-de-moneda-santa-fe',
            es: 'Casa de Moneda de Santa Fe',
            en: 'The Santa Fe mint',
            href: SANTA_FE_MINT_PATH,
          },
          {
            id: 'casa-de-moneda-popayan',
            es: 'Casa de Moneda de Popayán',
            en: 'The Popayán mint',
            href: POPAYAN_1_ESCUDO_CARLOS_IV_PATH,
          },
          {
            id: 'coscojas-de-santander',
            es: 'Las coscojas de Santander',
            en: 'The coscojas of Santander',
            href: COSCOJAS_SANTANDER_PATH,
          },
          {
            id: 'fichas-de-hacienda',
            es: 'Fichas de hacienda',
            en: 'Hacienda tokens',
            href: HACIENDA_TOKENS_PATH,
            children: [
              {
                id: 'manzano-farming-co',
                es: 'Manzano Farming Co.',
                en: 'Manzano Farming Co.',
                href: MANZANO_FARMING_PATH,
              },
              {
                id: 'am-de-la-cuadra',
                es: 'A. M. de la Cuadra',
                en: 'A. M. de la Cuadra',
                href: CUADRA_UNA_MITAD_PATH,
              },
            ],
          },
          {
            id: 'numismatica-lazaretos',
            es: 'Numismática de los Lazaretos',
            en: 'Numismatics of the Lazarettos',
            href: LAZARETTOS_NUMISMATICS_PATH,
          },
        ],
      },
      {
        id: 'es-monedas',
        es: 'España',
        en: 'Spain',
        href: SPAIN_COINAGE_PATH,
        flag: 'es',
        children: [
          {
            id: 'es-2-escudos-sevilla-felipe-ii-s-d',
            es: spainTwoEscudos.title.es,
            en: spainTwoEscudos.title.en,
            href: spainTwoEscudos.path,
            holding: true,
          },
          {
            id: 'es-medio-escudo-madrid-1757-jb',
            es: spainHalfEscudo.title.es,
            en: spainHalfEscudo.title.en,
            href: spainHalfEscudo.path,
            holding: true,
          },
        ],
      },
      {
        id: 'us-monedas',
        es: 'Estados Unidos',
        en: 'United States',
        href: USA_COINAGE_PATH,
        flag: 'us',
        children: [
          {
            id: 'us-fichas-hard-times',
            es: 'Fichas Hard Times',
            en: 'Hard Times tokens',
            href: USA_HARD_TIMES_PATH,
            children: [
              {
                id: 'us-ht-34-1837-burro-tortuga',
                es: usHt34.title.es,
                en: usHt34.title.en,
                href: usHt34.path,
                holding: true,
              },
              {
                id: 'us-ht-181-c1835-john-j-adams',
                es: usHt181.title.es,
                en: usHt181.title.en,
                href: usHt181.path,
                holding: true,
              },
              {
                id: 'us-ht-10a-1834-jabali',
                es: usHt10a.title.es,
                en: usHt10a.title.en,
                href: usHt10a.path,
                holding: true,
              },
              {
                id: 'us-ht-16-1841-daniel-webster',
                es: usHt16.title.es,
                en: usHt16.title.en,
                href: usHt16.path,
                holding: true,
              },
            ],
          },
          {
            id: 'us-medalla-1836-primera-acunacion-vapor',
            es: usSteamMedal.title.es,
            en: usSteamMedal.title.en,
            href: usSteamMedal.path,
            holding: true,
          },
          {
            id: 'us-quarter-eagle-liberty-head-1840-1907',
            es: 'Quarter eagle Liberty Head de 2,50 dólares en oro (1840–1907)',
            en: 'Liberty Head $2.50 Gold Quarter Eagle (1840–1907)',
            children: [
              {
                id: 'us-2-50-dolares-1878-liberty-head',
                es: usQuarterEagle1878.title.es,
                en: usQuarterEagle1878.title.en,
                href: usQuarterEagle1878.path,
                holding: true,
              },
            ],
          },
          {
            id: 'us-indian-head-quarter-eagle-1908-1929',
            es: indianHeadQuarterEagleCopy.es.title,
            en: indianHeadQuarterEagleCopy.en.title,
            href: INDIAN_HEAD_QUARTER_EAGLE_PATH,
            children: [
              {
                id: 'us-2-50-dolares-1908-cabeza-de-indio',
                es: usQuarterEagle1908.title.es,
                en: usQuarterEagle1908.title.en,
                href: usQuarterEagle1908.path,
                holding: true,
              },
              {
                id: 'us-2-50-dolares-1912-indian-head',
                es: usQuarterEagle1912.title.es,
                en: usQuarterEagle1912.title.en,
                href: usQuarterEagle1912.path,
                holding: true,
              },
            ],
          },
          {
            id: 'us-1-dolar-oro-1856-cabeza-grande',
            es: usGoldDollar1856.title.es,
            en: usGoldDollar1856.title.en,
            href: usGoldDollar1856.path,
            holding: true,
          },
          {
            id: 'us-dolares-morgan-emision-original',
            es: morganSeriesCopy.es.title,
            en: morganSeriesCopy.en.title,
            href: USA_MORGAN_PATH,
            children: usMorganOriginalRun.map((coin) => ({
              id: `us-${coin.id}`,
              es: coin.title.es,
              en: coin.title.en,
              href: coin.path,
              holding: true,
            })),
          },
          {
            id: 'us-american-silver-eagle',
            es: silverEagleSeriesCopy.es.title,
            en: silverEagleSeriesCopy.en.title,
            href: USA_SILVER_EAGLE_PATH,
            children: usSilverEagles.map((coin) => ({
              id: `us-${coin.id}`,
              es: coin.title.es,
              en: coin.title.en,
              href: coin.path,
              holding: true,
            })),
          },
          {
            id: 'us-1-dolar-trump-1776-2026',
            es: usTrumpDollar.title.es,
            en: usTrumpDollar.title.en,
            href: usTrumpDollar.path,
            holding: true,
          },
        ],
      },
      {
        id: 'nl-monedas',
        es: 'Países Bajos',
        en: 'Netherlands',
        href: NETHERLANDS_COINAGE_PATH,
        flag: 'nl',
        column: 'peer',
      },
      {
        id: 'pr-monedas',
        es: 'Puerto Rico',
        en: 'Puerto Rico',
        href: PUERTO_RICO_COINAGE_PATH,
        flag: 'pr',
        column: 'peer',
        children: [
          {
            id: 'pr-1-peso-1895-pgv',
            es: puertoRico1Peso.title.es,
            en: puertoRico1Peso.title.en,
            href: puertoRico1Peso.path,
            holding: true,
          },
          {
            id: 'pr-10-centavos-alfonso-xiii-pgv',
            es: puertoRico10Centavos.title.es,
            en: puertoRico10Centavos.title.en,
            href: puertoRico10Centavos.path,
            holding: true,
          },
          {
            id: 'pr-20-centavos-1895-pgv',
            es: puertoRico20Centavos.title.es,
            en: puertoRico20Centavos.title.en,
            href: puertoRico20Centavos.path,
            holding: true,
          },
          {
            id: 'pr-40-centavos-1896-pgv',
            es: puertoRico40Centavos.title.es,
            en: puertoRico40Centavos.title.en,
            href: puertoRico40Centavos.path,
            holding: true,
          },
          {
            id: 'pr-hacienda-vega-redonda',
            es: vegaRedondaCopy.es.nav,
            en: vegaRedondaCopy.en.nav,
            href: VEGA_REDONDA_PATH,
            children: vegaRedondaTokens.map((token) => ({
              id: token.id,
              es: token.title.es,
              en: token.title.en,
              href: token.path,
              holding: true,
            })),
          },
        ],
      },
      {
        id: 'lr-monedas',
        es: 'Liberia',
        en: 'Liberia',
        href: LIBERIA_COINAGE_PATH,
        flag: 'lr',
        column: 'peer',
        children: [
          {
            id: 'lr-20-dolares-1997-dragon-hong-kong',
            es: liberia20Dollars.title.es,
            en: liberia20Dollars.title.en,
            href: liberia20Dollars.path,
            holding: true,
          },
        ],
      },
      {
        id: 'fj-monedas',
        es: 'Fiyi',
        en: 'Fiji',
        href: FIJI_COINAGE_PATH,
        flag: 'fj',
        column: 'peer',
        children: [
          {
            id: 'fj-1-dolar-2018-tapa-coca-cola',
            es: fijiCocaColaDollar.title.es,
            en: fijiCocaColaDollar.title.en,
            href: fijiCocaColaDollar.path,
            holding: true,
          },
        ],
      },
    ],
  },
  {
    id: 'recursos',
    es: 'Recursos',
    en: 'Resources',
    layout: 'horizontal',
    children: [
      { id: 'herramientas', es: 'Numeración especial', en: 'Fancy serial checker', href: FANCY_SERIAL_PATH, icon: 'tools' },
      { id: 'guias', es: 'Guías', en: 'Guides', href: '/blog/', icon: 'guides' },
      { id: 'glosario', es: 'Glosario', en: 'Glossary', href: '/glosario/', icon: 'glossary' },
      {
        id: 'comparacion',
        es: 'Notofilia vs. otros catálogos',
        en: 'Notofilia vs. other catalogs',
        href: COMPARISON_PATH,
        icon: 'guides',
      },
    ],
  },
  {
    id: 'sobre',
    es: 'Sobre Notofilia',
    en: 'About Notofilia',
    href: ABOUT_PATH,
  },
  {
    id: 'contacto',
    es: 'Contacto',
    en: 'Contact',
    href: CONTACT_PATH,
  },
];

/** Header nav: hubs and catalogue indexes. Piece-level leaves stay on the hub pages. */
/** Header nav keeps hubs and catalogue indexes. `holding` leaves stay on their hub pages. */
export function shellMegaNav(nodes: NavNode[]): NavNode[] {
  return nodes.flatMap((node) => {
    if (node.holding) return [];
    const children = node.children ? shellMegaNav(node.children) : undefined;
    if (!node.href && (!children || children.length === 0)) return [];
    return [{ ...node, children: children?.length ? children : undefined }];
  });
}

export const primaryNav = megaNav.map(({ href, es, en }) => ({
  href: href ?? '#',
  es,
  en,
}));

const [navNotafilia, navNumismatica, navRecursos] = megaNav;

export const footerNotafilia = footerTopLevelLinks(navNotafilia?.children);
export const footerNumismatica = footerTopLevelLinks(navNumismatica?.children);
export const footerResources = footerLinksFromNav(navRecursos?.children);
