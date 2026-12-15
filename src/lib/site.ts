import { BASELINE, collectionStats as holdingsStats } from '../data/holdings';
import { CHINA_PATH, chinaNoteSlugs } from '../data/china';
import { dedicatedCatalogPaths as ecuadorPaths, ecuadorNoteSlugs, ECUADOR_PATH } from '../data/ecuador';
import { dedicatedCatalogPaths as mexicoPaths, mexicoNoteSlugs, MEXICO_PATH } from '../data/mexico';
import { GUATEMALA_PATH } from '../data/guatemala';
import { NOTAFILIA_PATH } from '../data/notafilia';
import { COLOMBIA_PATH, colombiaEraSlugs } from '../data/colombia';
import { colombiaNoteSlugs } from '../data/colombia-notes';
import { COLOMBIA_NOTES_CATALOG_PATH } from '../data/colombia-type-catalog';
import { NOTAFILIA_NOTES_CATALOG_PATH } from '../data/collection-note-catalog';
import { COLOMBIA_COINAGE_PATH } from '../data/colombia-coinage';
import { COLOMBIA_COIN_CATALOG_PATH } from '../data/colombia-coin-type-catalog';
import { colombiaCoinagePieceSlugs } from '../data/colombia-coinage-pieces';
import {
  USA_BARABOO_SCRIP_PATH,
  USA_BARABOO_SCRIP_PATH_EN,
  USA_MISC_PATH,
  USA_MISC_PATH_EN,
  USA_MPC_PATH,
  USA_MPC_PATH_EN,
  USA_MPC_PROGRAM_PATH,
  USA_MPC_PROGRAM_PATH_EN,
  USA_PATH,
  USA_PATH_EN,
  USA_RENCY_PATH,
  USA_RENCY_PATH_EN,
  USA_COLONIAL_PATH,
  USA_COLONIAL_PATH_EN,
  USA_OBSOLETE_PATH,
  USA_OBSOLETE_PATH_EN,
  unitedStatesNoteDedicatedSlugs,
  unitedStatesNoteSlugs,
} from '../data/estados-unidos';
import { mpcVietnamNoteDedicatedSlugs, mpcVietnamNoteSlugs } from '../data/mpc-vietnam';
import { mpcProgramNoteDedicatedSlugs, mpcProgramNoteSlugs } from '../data/mpc';
import { LAZARETTOS_PATH } from '../data/lazarettos';
import { lazarettosNumismaticsDedicatedSlugs } from '../data/lazarettos-numismatics';
import { NUMISMATICA_PATH } from '../data/numismatica';
import { GLOSSARY_PATH, glossaryTermSlugs } from '../data/glossary';
import { NETHERLANDS_PATH } from '../data/netherlands';
import {
  NETHERLANDS_COINAGE_PATH,
  NETHERLANDS_COINAGE_PATH_EN,
  NUMISMATICS_PATH,
  netherlandsCoinSlugs,
  netherlandsCoinageDedicatedSlugs,
} from '../data/netherlands-coinage';
import {
  unitedStatesCoinSlugs,
  unitedStatesCoinageDedicatedSlugs,
} from '../data/estados-unidos-coinage';
import { spainCoinageDedicatedSlugs, spainCoinSlugs } from '../data/espana-coinage';
import { puertoRicoCoinageDedicatedSlugs, puertoRicoCoinSlugs } from '../data/puerto-rico-coinage';
import { vegaRedondaDedicatedSlugs } from '../data/vega-redonda';
import { liberiaCoinageDedicatedSlugs, liberiaCoinSlugs } from '../data/liberia-coinage';
import { fijiCoinageDedicatedSlugs, fijiCoinSlugs } from '../data/fiji-coinage';
import { catalogNoteSlugs as philippinesNoteSlugs, dedicatedCatalogPaths as catalogPaths, SERIES_PATH } from '../data/philippines-victory-66';
import { catalogNoteSlugs as philippinesPnbNoteSlugs, dedicatedCatalogPaths as philippinesPnbPaths } from '../data/philippines-pnb-1916';
import { dedicatedCatalogPaths as puertoRicoPaths, puertoRicoNoteSlugs, PUERTO_RICO_PATH } from '../data/puerto-rico';
import { canadaNoteSlugs } from '../data/canada-polymer';
import { englandNoteSlugs } from '../data/england-polymer';
import { malaysiaNoteSlugs } from '../data/malaysia-polymer';
import {
  POLIMERO_CANADA_PATH,
  POLIMERO_INGLATERRA_PATH,
  POLIMERO_MALASIA_PATH,
  POLIMERO_MUNDIAL_PATH,
} from '../data/polimero-mundial';
import { blogArticles, blogSlugs, newsArticles, newsSlugs } from '../data/editorial';
import { ABOUT_PATH, ABOUT_PATH_EN, aboutDedicatedSlugs } from '../data/about';
import { COMPARISON_PATH, COMPARISON_PATH_EN, comparisonDedicatedSlugs } from '../data/comparison';
import { gioriTestNotesDedicatedSlugs } from '../data/giori-test-notes';
import { educationalSeriesDedicatedSlugs } from '../data/educational-series-1896';
import { indianHeadQuarterEagleDedicatedSlugs } from '../data/indian-head-quarter-eagle';
import { wwiiEmergencyDedicatedSlugs } from '../data/wwii-emergency-banknotes';
import { BANCA_LIBRE_PATH, BANCA_LIBRE_PATH_EN, bancaLibreDedicatedSlugs } from '../data/colombia-banca-libre';
import { coscojasSantanderDedicatedSlugs } from '../data/coscojas-santander';
import { popayan1EscudoCarlosIvDedicatedSlugs } from '../data/popayan-1-escudo-carlos-iv';
import { santaFeMintDedicatedSlugs } from '../data/santa-fe-mint';
import { haciendaTokensDedicatedSlugs } from '../data/hacienda-tokens';
import { manzanoFarmingDedicatedSlugs } from '../data/manzano-farming';
import { manzanoFarmingPieceDedicatedSlugs } from '../data/manzano-farming-piece';
import { cuadraUnaMitadPieceDedicatedSlugs } from '../data/cuadra-una-mitad-piece';
import { contactDedicatedSlugs } from '../data/contact';
import { privacyDedicatedSlugs } from '../data/privacy';
import { addLocalePair, englishContentSlug, localizePath, type Locale } from './locale-paths';
import { milestones } from './milestones.ts';

export type { MilestoneItem } from './milestones.ts';
export { milestones } from './milestones.ts';

export type { Locale } from './locale-paths';
export { localizePath, otherLocalePath, SITE_AUTHOR, DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT } from './locale-paths';
export { SITE_URL } from './site-url';

/** Empty-site content slugs already listed in stubPages/collections. New routes increment pages from 0. */
const SEED_CONTENT_SLUGS = 16;
/** Non-404 Astro page modules on the empty site: index, en/index, [...slug], en/[...slug]. */
const SEED_ASTRO_PAGE_FILES = 4;

const astroPageFiles = import.meta.glob('../pages/**/*.astro');

function uniqueContentSlugs(): Set<string> {
  const slugs = new Set<string>();
  for (const page of stubPages) slugs.add(page.path);
  for (const item of collections) slugs.add(item.href.replace(/^\/|\/$/g, ''));
  for (const item of milestones) slugs.add(item.href.replace(/^\/|\/$/g, ''));
  for (const item of articles) slugs.add(item.href.replace(/^\/|\/$/g, ''));
  for (const item of news) slugs.add(item.href.replace(/^\/|\/$/g, ''));
  for (const slug of philippinesNoteSlugs) slugs.add(slug);
  for (const slug of philippinesPnbNoteSlugs) slugs.add(slug);
  for (const slug of colombiaCoinagePieceSlugs) slugs.add(slug);
  for (const slug of colombiaNoteSlugs) slugs.add(slug);
  slugs.add(COLOMBIA_NOTES_CATALOG_PATH.replace(/^\/|\/$/g, ''));
  slugs.add(BANCA_LIBRE_PATH.replace(/^\/|\/$/g, ''));
  slugs.add(NOTAFILIA_NOTES_CATALOG_PATH.replace(/^\/|\/$/g, ''));
  slugs.add(COLOMBIA_COIN_CATALOG_PATH.replace(/^\/|\/$/g, ''));
  for (const slug of netherlandsCoinSlugs) slugs.add(slug);
  for (const slug of unitedStatesCoinSlugs) slugs.add(slug);
  for (const slug of spainCoinSlugs) slugs.add(slug);
  for (const slug of puertoRicoCoinSlugs) slugs.add(slug);
  for (const slug of liberiaCoinSlugs) slugs.add(slug);
  for (const slug of fijiCoinSlugs) slugs.add(slug);
  for (const slug of chinaNoteSlugs) slugs.add(slug);
  for (const slug of englandNoteSlugs) slugs.add(slug);
  for (const slug of canadaNoteSlugs) slugs.add(slug);
  for (const slug of malaysiaNoteSlugs) slugs.add(slug);
  for (const slug of puertoRicoNoteSlugs) slugs.add(slug);
  for (const slug of ecuadorNoteSlugs) slugs.add(slug);
  for (const slug of mexicoNoteSlugs) slugs.add(slug);
  for (const slug of mpcVietnamNoteSlugs) slugs.add(slug);
  for (const slug of mpcProgramNoteSlugs) slugs.add(slug);
  for (const slug of unitedStatesNoteSlugs) slugs.add(slug);
  return slugs;
}

function extraAstroPageFiles(): number {
  const countable = Object.keys(astroPageFiles).filter(
    (file) =>
      !file.endsWith('404.astro') &&
      !file.includes('/coleccion/') &&
      !file.includes('/collection/') &&
      !file.includes('/glosario/') &&
      !file.includes('/glossary/') &&
      !file.includes('/blog/') &&
      !file.includes('/noticias/') &&
      !file.includes('/news/') &&
      !file.includes('/paises-bajos-numismatica/') &&
      !file.includes('/netherlands-numismatica/') &&
      !file.includes('/netherlands-numismatics/') &&
      !file.includes('/acerca-de/') &&
      !file.includes('/about/') &&
      !file.includes('/notofilia-vs-catalogos-billetes-colombianos/') &&
      !file.includes('/notofilia-vs-colombian-banknote-catalogs/') &&
      !file.includes('/contacto/') &&
      !file.includes('/contact/'),
  );
  return Math.max(0, countable.length - SEED_ASTRO_PAGE_FILES);
}

function publicPageCount(): number {
  // Spanish indexable routes, the same set the sitemap emits once per language.
  const paths = new Set<string>(['/']);
  for (const page of stubPages) {
    if (page.path === 'buscar') continue;
    paths.add(localizePath(`/${page.path}/`, 'es'));
  }
  for (const slug of dedicatedCatalogPaths) {
    if (slug === 'buscar' || slug === 'search') continue;
    paths.add(localizePath(`/${slug}/`, 'es'));
  }
  paths.delete('/buscar/');
  return paths.size;
}

/** Live collection totals derived from holdings baseline + additions. */
export function collectionStats() {
  return holdingsStats(publicPageCount());
}

export function statsLine(locale: Locale): string {
  const stats = collectionStats();
  return locale === 'en'
    ? `${stats.banknotes} banknotes · ${stats.coins} coins · ${stats.countries} countries · ${stats.catalog} catalog entries`
    : `${stats.banknotes} billetes · ${stats.coins} monedas · ${stats.countries} países · ${stats.catalog} fichas`;
}

addLocalePair(USA_PATH, USA_PATH_EN);
addLocalePair(USA_MPC_PATH, USA_MPC_PATH_EN);
addLocalePair(USA_MPC_PROGRAM_PATH, USA_MPC_PROGRAM_PATH_EN);
addLocalePair(USA_MISC_PATH, USA_MISC_PATH_EN);
addLocalePair(USA_BARABOO_SCRIP_PATH, USA_BARABOO_SCRIP_PATH_EN);
addLocalePair(USA_RENCY_PATH, USA_RENCY_PATH_EN);
addLocalePair(USA_COLONIAL_PATH, USA_COLONIAL_PATH_EN);
addLocalePair(USA_OBSOLETE_PATH, USA_OBSOLETE_PATH_EN);
addLocalePair(ABOUT_PATH, ABOUT_PATH_EN);
addLocalePair(COMPARISON_PATH, COMPARISON_PATH_EN);
addLocalePair(BANCA_LIBRE_PATH, BANCA_LIBRE_PATH_EN);
addLocalePair(NETHERLANDS_COINAGE_PATH, NETHERLANDS_COINAGE_PATH_EN);

export { copy } from '../i18n/copy';

export {
  footerNotafilia,
  footerNumismatica,
  footerResources,
  megaNav,
  primaryNav,
  type FooterLink,
  type NavNode,
} from './mega-nav';

export const collections = [
  {
    href: SERIES_PATH,
    es: { title: 'Filipinas', description: 'Gobierno Insular y Commonwealth: Banco Nacional de 1916 y Serie Victory n.º 66.' },
    en: { title: 'Philippines', description: 'Insular Government and Commonwealth: 1916 National Bank and Victory Series No. 66.' },
  },
  {
    href: CHINA_PATH,
    es: { title: 'China', description: 'Historia del papel moneda y vitrina de los billetes de polímero.' },
    en: { title: 'China', description: 'Paper-money history and a case of polymer commemoratives.' },
  },
  {
    href: NUMISMATICS_PATH,
    es: { title: 'Numismática', description: 'Moneda metálica: Colombia, España, Estados Unidos, Países Bajos, Puerto Rico, Liberia, Fiyi y lazaretos colombianos.' },
    en: { title: 'Numismatics', description: 'Coinage: Colombia, Spain, the United States, the Netherlands, Puerto Rico, Liberia, Fiji, and the Colombian lazarettos.' },
  },
  {
    href: COLOMBIA_PATH,
    es: { title: 'Billetes de Colombia', description: 'Banca libre, Banco de la República, especímenes y errores.' },
    en: { title: 'Colombian banknotes', description: 'Free banking, Banco de la República, specimens, and errors.' },
  },
  {
    href: USA_PATH,
    es: { title: 'Estados Unidos', description: 'Federal, colonial, nacionales, fraccionarios, MPC, obsoletos y pop art.' },
    en: { title: 'United States', description: 'Federal, colonial, nationals, fractionals, MPC, obsolete notes, and pop art.' },
  },
  {
    href: '/coleccion/espana/',
    es: { title: 'España', description: 'El papel está en preparación. El 2 escudos de Sevilla de Felipe II y el medio escudo de Madrid de 1757 se documentan en Numismática.' },
    en: { title: 'Spain', description: 'Paper is in preparation. Philip II’s Seville 2 escudos and the 1757 Madrid half escudo are documented under Numismatics.' },
  },
  {
    href: PUERTO_RICO_PATH,
    es: { title: 'Puerto Rico', description: 'Emisiones coloniales y de transición del siglo XIX. La moneda provincial de 1895–1896 se documenta en Numismática.' },
    en: { title: 'Puerto Rico', description: 'Colonial and nineteenth-century transition issues. The 1895–1896 provincial coinage is documented under Numismatics.' },
  },
  {
    href: ECUADOR_PATH,
    es: { title: 'Ecuador', description: 'Del sucre de 1884 a la dolarización. Esta vitrina documenta el 1 sucre de 1901, un espécimen de 10 sucres de 1983 y un par de 100 sucres de 1993.' },
    en: { title: 'Ecuador', description: 'From the 1884 sucre to dollarization. This case documents a 1901 1-sucre, a 1983 10-sucre specimen, and a pair of 1993 100-sucre notes.' },
  },
  {
    href: MEXICO_PATH,
    es: { title: 'México', description: 'Banco de México y el un peso ABNC. Esta vitrina documenta el 1 peso del 22 de julio de 1970 (P#59l).' },
    en: { title: 'Mexico', description: 'Banco de México and the ABNC one-peso. This case documents the 1-peso of 22 July 1970 (P#59l).' },
  },
  {
    href: GUATEMALA_PATH,
    es: { title: 'Guatemala', description: 'Impresión de billetes, banca privada y El Banco Colombiano (1878–1901).' },
    en: { title: 'Guatemala', description: 'Banknote printing, private banks of issue, and El Banco Colombiano (1878–1901).' },
  },
  {
    href: POLIMERO_MUNDIAL_PATH,
    es: { title: 'Billetes de polímero', description: 'Catálogo mundial de sustratos Guardian, Safeguard e híbridos.' },
    en: { title: 'Polymer banknotes', description: 'World catalog of Guardian, Safeguard, and hybrid substrates.' },
  },
] as const;

export type ArticleItem = {
  href: string;
  dateEs: string;
  dateEn: string;
  es: string;
  en: string;
  image?: string | { es: string; en: string };
  imageAlt?: { es: string; en: string };
  dek?: { es: string; en: string };
  /** Match article-page letterboxing when the figure must not be cropped on cards. */
  imageFit?: 'contain' | 'cover';
};

export type NewsItem = ArticleItem & {
  source: string;
  sourceUrl: string;
};

/** Card thumb class: keep `imageFit: 'contain'` figures fully visible. */
export function editorialCardImageClass(imageFit?: 'contain' | 'cover'): string {
  return imageFit === 'contain'
    ? 'aspect-video w-full bg-panel object-contain'
    : 'aspect-video w-full object-cover';
}

export const articles: ArticleItem[] = blogArticles.map((item) => ({
  href: item.href,
  dateEs: item.dateEs,
  dateEn: item.dateEn,
  es: item.title.es,
  en: item.title.en,
  image: item.image,
  imageAlt: item.imageAlt,
  dek: item.dek,
  imageFit: item.imageFit,
}));

export const news: NewsItem[] = newsArticles.map((item) => ({
  href: item.href,
  dateEs: item.dateEs,
  dateEn: item.dateEn,
  es: item.title.es,
  en: item.title.en,
  image: item.image,
  imageAlt: item.imageAlt,
  dek: item.dek,
  imageFit: item.imageFit,
  source: item.sourceName ?? '',
  sourceUrl: item.sourceUrl ?? '',
}));

export const footerSite = [
  { href: ABOUT_PATH, es: 'Sobre Notofilia', en: 'About Notofilia' },
  { href: '/editorial/', es: 'Política editorial y valoración', en: 'Editorial policy' },
  { href: '/contacto/', es: 'Contacto', en: 'Contact' },
  {
    href: '/politica-privacidad-cookies/',
    es: 'Política de privacidad y cookies',
    en: 'Privacy and cookie policy',
  },
  { href: '/contacto/?motivo=error', es: 'Reportar un error', en: 'Report an error' },
] as const;

/** Public content routes. Adding a row increments páginas in statsLine (see SEED_CONTENT_SLUGS). */
export const stubPages = [
  { path: 'coleccion/colombia', es: 'Colombia', en: 'Colombia' },
  { path: 'coleccion/china', es: 'China', en: 'China' },
  { path: 'coleccion/numismatica', es: 'Numismática', en: 'Numismatics' },
  { path: 'coleccion/notafilia', es: '¿Qué es la notafilia?', en: 'What is notaphily?' },
  { path: 'coleccion/colombia-numismatica', es: 'Colombia-Numismática', en: 'Colombia-Numismatics' },
  { path: 'coleccion/lazarettos', es: 'Lazaretos', en: 'Lazarettos' },
  { path: 'coleccion/paises-bajos', es: 'Países Bajos', en: 'Netherlands' },
  { path: 'coleccion/estados-unidos', es: 'Estados Unidos', en: 'United States' },
  { path: 'coleccion/estados-unidos/moneda-colonial', es: 'Moneda colonial (1690–1788)', en: 'Colonial paper (1690–1788)' },
  { path: 'coleccion/estados-unidos/billetes-obsoletos', es: 'Billetes Obsoletos (1782–1866)', en: 'Obsolete notes (1782–1866)' },
  { path: 'coleccion/estados-unidos-numismatica', es: 'Estados Unidos-Numismática', en: 'United States-Numismatics' },
  {
    path: 'coleccion/estados-unidos-numismatica/fichas-hard-times',
    es: 'Fichas Hard Times',
    en: 'Hard Times tokens',
  },
  {
    path: 'coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904',
    es: 'Dólares Morgan de plata — emisión original (1878–1904)',
    en: 'Morgan Silver Dollars — Original Run (1878–1904)',
  },
  {
    path: 'coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026',
    es: 'American Silver Eagle (1986–2026)',
    en: 'American Silver Eagle (1986–2026)',
  },
  { path: 'coleccion/estados-unidos/mpc', es: 'MPC - Guerra de Corea (1951 - 1954)', en: 'MPC - Korean War (1951 - 1954)' },
  { path: 'coleccion/estados-unidos/mpc-vietnam', es: 'MPC - Guerra de Vietnam (1955-1975)', en: 'MPC - Vietnam War (1955-1975)' },
  { path: 'coleccion/estados-unidos/miscelaneos', es: 'Misceláneos', en: 'Miscellaneous' },
  {
    path: 'coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933',
    es: 'Scrip de Baraboo 1933',
    en: 'Baraboo scrip 1933',
  },
  { path: 'coleccion/estados-unidos/rency', es: 'Rency', en: 'Rency' },
  { path: 'coleccion/espana', es: 'España', en: 'Spain' },
  { path: 'coleccion/espana-numismatica', es: 'España-Numismática', en: 'Spain-Numismatics' },
  { path: 'coleccion/puerto-rico-numismatica', es: 'Puerto Rico-Numismática', en: 'Puerto Rico-Numismatics' },
  { path: 'coleccion/liberia-numismatica', es: 'Liberia-Numismática', en: 'Liberia-Numismatics' },
  { path: 'coleccion/fiyi-numismatica', es: 'Fiyi-Numismática', en: 'Fiji-Numismatics' },
  { path: 'coleccion/puerto-rico', es: 'Puerto Rico', en: 'Puerto Rico' },
  { path: 'coleccion/ecuador', es: 'Ecuador', en: 'Ecuador' },
  { path: 'coleccion/mexico', es: 'México', en: 'Mexico' },
  { path: 'coleccion/guatemala', es: 'Guatemala', en: 'Guatemala' },
  { path: 'coleccion/polimero-mundial', es: 'Billetes de polímero', en: 'Polymer banknotes' },
  { path: 'coleccion/polimero-mundial/europa/inglaterra', es: 'Inglaterra', en: 'England' },
  { path: 'coleccion/polimero-mundial/asia/malasia', es: 'Malasia', en: 'Malaysia' },
  { path: 'coleccion/polimero-mundial/canada', es: 'Canadá', en: 'Canada' },
  { path: 'blog', es: 'Guías para coleccionistas', en: 'Guides for collectors' },
  { path: 'noticias', es: 'Noticias numismáticas', en: 'Numismatic news' },
  { path: 'glosario', es: 'Glosario', en: 'Glossary' },
  { path: 'acerca-de', es: 'Sobre Notofilia', en: 'About Notofilia' },
  { path: 'editorial', es: 'Política editorial y valoración', en: 'Editorial policy' },
  { path: 'contacto', es: 'Contacto', en: 'Contact' },
  { path: 'buscar', es: 'Buscar', en: 'Search' },
  { path: 'identificar/billetes-falsos', es: 'Cómo identificar un billete falso', en: 'How to identify a counterfeit note' },
  { path: 'herramientas/numeracion-especial', es: 'Numeración especial', en: 'Fancy serial checker' },
  { path: 'politica-privacidad-cookies', es: 'Política de privacidad y cookies', en: 'Privacy and cookie policy' },
] as const;

const dedicatedEs = [
  ...catalogPaths,
  ...philippinesPnbPaths,
  ...puertoRicoPaths,
  COLOMBIA_PATH.replace(/^\/|\/$/g, ''),
  ...bancaLibreDedicatedSlugs,
  ...colombiaEraSlugs(),
  COLOMBIA_NOTES_CATALOG_PATH.replace(/^\/|\/$/g, ''),
  NOTAFILIA_NOTES_CATALOG_PATH.replace(/^\/|\/$/g, ''),
  ...colombiaNoteSlugs,
  NUMISMATICA_PATH.replace(/^\/|\/$/g, ''),
  NOTAFILIA_PATH.replace(/^\/|\/$/g, ''),
  COLOMBIA_COINAGE_PATH.replace(/^\/|\/$/g, ''),
  COLOMBIA_COIN_CATALOG_PATH.replace(/^\/|\/$/g, ''),
  ...colombiaCoinagePieceSlugs,
  ...coscojasSantanderDedicatedSlugs,
  ...popayan1EscudoCarlosIvDedicatedSlugs,
  ...santaFeMintDedicatedSlugs,
  ...haciendaTokensDedicatedSlugs,
  ...manzanoFarmingDedicatedSlugs,
  ...manzanoFarmingPieceDedicatedSlugs,
  ...cuadraUnaMitadPieceDedicatedSlugs,
  LAZARETTOS_PATH.replace(/^\/|\/$/g, ''),
  ...lazarettosNumismaticsDedicatedSlugs,
  NETHERLANDS_PATH.replace(/^\/|\/$/g, ''),
  NUMISMATICS_PATH.replace(/^\/|\/$/g, ''),
  ...netherlandsCoinageDedicatedSlugs,
  ...unitedStatesCoinageDedicatedSlugs,
  ...spainCoinageDedicatedSlugs,
  ...puertoRicoCoinageDedicatedSlugs,
  ...vegaRedondaDedicatedSlugs,
  ...liberiaCoinageDedicatedSlugs,
  ...fijiCoinageDedicatedSlugs,
  USA_PATH.replace(/^\/|\/$/g, ''),
  USA_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_MPC_PATH.replace(/^\/|\/$/g, ''),
  USA_MPC_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_MPC_PROGRAM_PATH.replace(/^\/|\/$/g, ''),
  USA_MPC_PROGRAM_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_MISC_PATH.replace(/^\/|\/$/g, ''),
  USA_MISC_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_BARABOO_SCRIP_PATH.replace(/^\/|\/$/g, ''),
  USA_BARABOO_SCRIP_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_RENCY_PATH.replace(/^\/|\/$/g, ''),
  USA_RENCY_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_COLONIAL_PATH.replace(/^\/|\/$/g, ''),
  USA_COLONIAL_PATH_EN.replace(/^\/|\/$/g, ''),
  USA_OBSOLETE_PATH.replace(/^\/|\/$/g, ''),
  USA_OBSOLETE_PATH_EN.replace(/^\/|\/$/g, ''),
  ...mpcVietnamNoteDedicatedSlugs,
  ...mpcProgramNoteDedicatedSlugs,
  ...unitedStatesNoteDedicatedSlugs,
  CHINA_PATH.replace(/^\/|\/$/g, ''),
  ...chinaNoteSlugs,
  POLIMERO_MUNDIAL_PATH.replace(/^\/|\/$/g, ''),
  POLIMERO_INGLATERRA_PATH.replace(/^\/|\/$/g, ''),
  POLIMERO_MALASIA_PATH.replace(/^\/|\/$/g, ''),
  POLIMERO_CANADA_PATH.replace(/^\/|\/$/g, ''),
  ...englandNoteSlugs,
  ...canadaNoteSlugs,
  ...malaysiaNoteSlugs,
  ...ecuadorPaths,
  ...mexicoPaths,
  GUATEMALA_PATH.replace(/^\/|\/$/g, ''),
  GLOSSARY_PATH.replace(/^\/|\/$/g, ''),
  ...glossaryTermSlugs,
  ...aboutDedicatedSlugs,
  ...comparisonDedicatedSlugs,
  ...gioriTestNotesDedicatedSlugs,
  ...educationalSeriesDedicatedSlugs,
  ...indianHeadQuarterEagleDedicatedSlugs,
  ...wwiiEmergencyDedicatedSlugs,
  ...contactDedicatedSlugs,
  ...privacyDedicatedSlugs,
  'coleccion',
  'blog',
  'noticias',
  'contacto',
  'buscar',
  'identificar/billetes-falsos',
  'herramientas/numeracion-especial',
  ...blogSlugs,
  ...newsSlugs,
];
export const dedicatedCatalogPaths = new Set<string>([
  ...dedicatedEs,
  ...dedicatedEs.map((slug) => englishContentSlug(slug)),
]);

export { SERIES_PATH, PUERTO_RICO_PATH, NOTAFILIA_PATH, NOTAFILIA_NOTES_CATALOG_PATH };

export const STATS = collectionStats();
