import { limitMetaDescription } from '../lib/piece-seo.ts';
import { localizePath } from '../lib/locale-paths.ts';

export const GLOSSARY_PATH = '/glosario/';

type Locale = 'es' | 'en';

export type GlossaryCategoryId =
  | "Conservación"
  | "Coleccionismo"
  | "Diseño"
  | "Emisión"
  | "Producción"
  | "Monedas y divisas"
  | "Disciplina";

export type GlossaryTerm = {
  slug: string;
  slugEn: string;
  id: string;
  category: GlossaryCategoryId;
  title: { es: string; en: string };
  definition: { es: string; en: string };
  /** Search snippet. When absent, the first sentence of the definition is used. */
  metaDescription?: { es: string; en: string };
  /** 40–60 word answer under the H1. When absent, the first sentence is reused. */
  directAnswer?: { es: string; en: string };
  seeAlso: string[];
};

type GlossaryTermRecord = Omit<GlossaryTerm, 'slugEn'>;

export function slugifyEnglish(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

/** Keeper English URL segments (and any title that would collide). */
const GLOSSARY_SLUG_EN: Record<string, string> = {
  anverso: 'obverse',
  'banca-libre': 'free-banking',
  bep: 'bep',
  'billete-de-reemplazo-estrella': 'replacement-star-note',
  'billete-provisional': 'provisional-note',
  'billete-reserva-federal': 'federal-reserve-note',
  canto: 'edge',
  ceca: 'mint',
  'certificado-de-plata': 'silver-certificate',
  'columnario-de-dos-mundos': 'pillar-dollar',
  'cuarto-de-aguila': 'quarter-eagle',
  'dolar-morgan': 'morgan-dollar',
  'dispositivo-opticamente-variable-ovd': 'optically-variable-device-ovd',
  encapsulado: 'slab',
  'error-de-corte': 'cutting-error',
  'error-de-impresion': 'printing-error',
  escudo: 'gold-escudo',
  'fichas-hard-times': 'hard-times-tokens',
  filigrana: 'watermark',
  funnyback: 'funnyback',
  'hilo-de-seguridad': 'security-thread',
  holograma: 'hologram',
  'imagen-latente': 'latent-image',
  incuso: 'incuse',
  'marca-privy': 'privy-mark',
  mariposa: 'butterfly',
  medalla: 'medal',
  'moneda-prueba-giori': 'giori-test-note',
  notafilia: 'notaphily',
  numeracion: 'serial-number',
  'numeracion-especial': 'fancy-serial-number',
  'numero-de-plancha': 'plate-number',
  numismatica: 'numismatics',
  'peso-oro': 'gold-peso',
  pick: 'pick',
  'pinchazos-de-fajo': 'pinholes',
  ppq: 'ppq',
  pvc: 'pvc',
  'pmg-pcgs': 'pmg-pcgs',
  polimero: 'polymer',
  'prueba-ensayo': 'proof-essay',
  resello: 'overstamp',
  reacunacion: 'restrike',
  reverso: 'reverse',
  'experimental-r-s': 'r-s-experimental',
  'sello-amarillo': 'yellow-seal',
  'sobreimpresion-hawaii': 'hawaii-overprint',
  tirada: 'mintage',
  'tinta-ovi': 'ovi-ink',
  'ventana-transparente': 'clear-window',
};

/** First sentence, then a word-boundary cap. No trailing ellipsis. */
export function glossarySnippet(text: string, max = 155): string {
  const compact = text.replace(/\s+/g, ' ').trim();
  const sentence = compact.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0]?.trim() ?? compact;
  return limitMetaDescription(sentence, max);
}

export function glossaryMetaDescription(term: GlossaryTerm, locale: 'es' | 'en'): string {
  return glossarySnippet(term.metaDescription?.[locale] || term.definition[locale]);
}

export function glossaryDirectAnswer(term: GlossaryTerm, locale: 'es' | 'en'): string {
  return (term.directAnswer?.[locale] || glossarySnippet(term.definition[locale], 600)).trim();
}

function withEnglishSlugs(records: GlossaryTermRecord[]): GlossaryTerm[] {
  const used = new Set<string>();
  return records.map((term) => {
    let slugEn = GLOSSARY_SLUG_EN[term.slug] ?? (slugifyEnglish(term.title.en) || term.slug);
    if (used.has(slugEn)) slugEn = `${slugEn}-${term.slug}`;
    used.add(slugEn);
    return { ...term, slugEn };
  });
}

/**
 * Keep list: standalone glossary URLs (25–40). Chosen for collector/search
 * demand, existing copy depth, and collection examples that can illustrate
 * the term. All other terms fold into `/glosario/#<slug>` (EN: `/en/glossary/#<slug>`).
 * Old folded URLs 301 to `?term=<slug>` because CDN hash fragments are not reliable.
 */
export const STANDALONE_GLOSSARY_SLUGS = [
  'anverso',
  'banca-libre',
  'billete-de-reemplazo-estrella',
  'billete-provisional',
  'columnario-de-dos-mundos',
  'dispositivo-opticamente-variable-ovd',
  'encapsulado',
  'error-de-impresion',
  'exonumia',
  'filigrana',
  'foxing',
  'guardian',
  'hilo-de-seguridad',
  'intaglio',
  'mariposa',
  'mpc',
  'ngc',
  'notafilia',
  'numeracion',
  'numeracion-especial',
  'numismatica',
  'peso-oro',
  'pick',
  'pmg-pcgs',
  'polimero',
  'prueba-ensayo',
  'remainder',
  'resello',
  'reverso',
  'scrip',
  'specimen',
  'tinta-ovi',
  'uniface',
  'ventana-transparente',
] as const;

export type StandaloneGlossarySlug = (typeof STANDALONE_GLOSSARY_SLUGS)[number];

const standaloneSlugSet = new Set<string>(STANDALONE_GLOSSARY_SLUGS);

export function isStandaloneGlossaryTerm(slug: string): boolean {
  return standaloneSlugSet.has(slug);
}

export const glossaryCategories: { id: GlossaryCategoryId; es: string; en: string }[] = [
  { id: "Conservación", es: "Conservación", en: "Conservation" },
  { id: "Coleccionismo", es: "Coleccionismo", en: "Collecting" },
  { id: "Diseño", es: "Diseño", en: "Design" },
  { id: "Emisión", es: "Emisión", en: "Issuing" },
  { id: "Producción", es: "Producción", en: "Production" },
  { id: "Monedas y divisas", es: "Monedas y divisas", en: "Coins and currencies" },
  { id: "Disciplina", es: "Disciplina", en: "Discipline" },
];

const glossaryTermRecords: GlossaryTermRecord[] = [
  {
    slug: "abrasiones",
    id: "abrasiones",
    category: "Conservación",
    title: { es: "Abrasiones", en: "Abrasions" },
    definition: { es: "Zonas de una moneda donde el contacto con otra moneda o un objeto extraño ha desplazado o raspado el metal de su superficie.", en: "Areas of a coin where contact with another coin or a foreign object has physically displaced or abraded metal on its surface." },
    seeAlso: ["marcas-de-bolsa"],
  },
  {
    slug: "acumulacion",
    id: "acumulacion",
    category: "Coleccionismo",
    title: { es: "Acumulación", en: "Accumulation" },
    definition: { es: "Agrupación no sistemática de monedas de una fecha, tipo o serie determinada —a menudo un hallazgo o lote general— a diferencia de una colección organizada.", en: "A random grouping of a particular date, type, or series, often denoting a monetary hoard rather than a systematic collection." },
    seeAlso: [],
  },
  {
    slug: "anepigrafico",
    id: "anepigrafico",
    category: "Diseño",
    title: { es: "Anepigráfico", en: "Anepigraphic" },
    definition: { es: "Dicho de una moneda o medalla cuyo diseño carece por completo de inscripciones, letras o leyendas.", en: "Said of a coin or medal whose design entirely lacks inscriptions, lettering, or legends." },
    seeAlso: ["leyenda"],
  },
  {
    slug: "anverso",
    id: "anverso",
    category: "Diseño",
    title: { es: "Anverso", en: "Obverse" },
    definition: { es: "La cara frontal de un billete, generalmente la que lleva el retrato o motivo principal y el nombre del banco emisor.", en: "The front face of a banknote, usually bearing the main portrait or motif and the issuing bank's name." },
    seeAlso: ["reverso"],
  },
  {
    slug: "apareamiento-de-troqueles",
    id: "apareamiento-de-troqueles",
    category: "Coleccionismo",
    title: { es: "Apareamiento de troqueles", en: "Die Marriage" },
    definition: { es: "Combinación específica de un troquel de anverso y uno de reverso empleada para acuñar una variedad particular de moneda.", en: "The specific combination of an obverse die and a reverse die used to strike a particular coin variety." },
    seeAlso: [],
  },
  {
    slug: "banca-libre",
    id: "banca-libre",
    category: "Emisión",
    title: { es: "Banca libre", en: "Free banking" },
    definition: { es: "Período o régimen en el que múltiples bancos privados están autorizados a emitir su propio billete de circulación, sin un banco central único.", en: "A period or regime in which multiple private banks are authorized to issue their own circulating notes, absent a single central bank." },
    seeAlso: ["banco-emisor"],
  },
  {
    slug: "banco-emisor",
    id: "banco-emisor",
    category: "Emisión",
    title: { es: "Banco emisor", en: "Issuing bank / authority" },
    definition: { es: "La entidad —banco central, banco privado o autoridad estatal— facultada legalmente para poner en circulación un billete.", en: "The entity — central bank, private bank, or state authority — legally empowered to put a banknote into circulation." },
    seeAlso: ["curso-legal", "banca-libre", "junta-de-conversion"],
  },
  {
    slug: "billete-alterado",
    id: "billete-alterado",
    category: "Coleccionismo",
    title: { es: "Billete alterado", en: "Altered Note" },
    definition: { es: "Billete modificado química o físicamente para aparentar una rareza, valor o grado de conservación mayores de los que realmente tiene.", en: "A banknote chemically or physically modified to appear rarer, more valuable, or in better condition than it actually is." },
    seeAlso: ["epq-calidad-de-papel-excepcional"],
  },
  {
    slug: "billete-de-banco-nacional",
    id: "billete-de-banco-nacional",
    category: "Emisión",
    title: { es: "Billete de banco nacional", en: "National Bank Note" },
    definition: { es: "Papel federal de Estados Unidos emitido entre 1863 y 1935 por un banco con carta, respaldado por bonos del Tesoro depositados en Washington. Lleva el nombre de la plaza, el número de charter y las firmas de los oficiales locales. Friedberg los agrupa por First, Second y Third Charter Period y, desde 1929, por el tamaño pequeño. No son obsolete notes: el impuesto del 10 % y la National Banking Act apagaron el papel estatal.", en: "United States federal paper issued from 1863 to 1935 by a chartered bank, secured by Treasury bonds deposited in Washington. It bears the town name, the charter number, and the local officers’ signatures. Friedberg groups them by First, Second, and Third Charter Period and, from 1929, by the small-size type. They are not obsolete notes: the 10 percent tax and the National Banking Act ended state-bank paper." },
    seeAlso: ["friedberg", "billete-de-banco-obsoleto", "tamano-grande"],
  },
  {
    slug: "billete-de-banco-obsoleto",
    id: "billete-de-banco-obsoleto",
    category: "Emisión",
    title: { es: "Billete de banco obsoleto", en: "Obsolete Bank Notes" },
    definition: { es: "También llamados billetes de banco quebrado; moneda emitida por bancos privados autorizados por los estados o por comunidades locales antes del establecimiento del sistema de la Reserva Federal.", en: "Also called Broken Bank Notes; currency issued by private, state-chartered banks or local communities before the establishment of the Federal Reserve system." },
    seeAlso: ["banca-libre", "haxby", "remainder"],
  },
  {
    slug: "billete-de-necesidad",
    id: "billete-de-necesidad",
    category: "Emisión",
    title: { es: "Billete de necesidad", en: "Notgeld / emergency money" },
    definition: { es: "Papel moneda provisional emitido por gobiernos locales, municipios o empresas privadas durante crisis económicas, guerras o escasez de moneda metálica. En Alemania y Austria (1914–1924) se conoce como Notgeld.", en: "Provisional paper money issued by local governments, municipalities, or private businesses during economic crises, wars, or coin shortages. In Germany and Austria (1914–1924) it is known as Notgeld." },
    seeAlso: ["billete-provisional", "curso-legal", "scrip"],
  },
  {
    slug: "billete-de-reemplazo-estrella",
    id: "billete-de-reemplazo-estrella",
    category: "Coleccionismo",
    title: { es: "Billete de reposición (estrella)", en: "Replacement / star note" },
    definition: { es: "Billete impreso para sustituir un ejemplar defectuoso retirado durante la fabricación. Se identifica por una estrella junto a la numeración o por un prefijo de letra reservado —como la Z en varias emisiones—. Los 10.000 pesos emberá de 1994 de esta colección llevan los seriales 00113227 y 00249902, ambos con estrella. En el certificado de plata de tamaño pequeño la estrella abre el serial: esta colección documenta el 1 dólar serie 1935 C, Fr. 1612★, serial ★25885207B. En el United States Note de 5 dólares serie 1963, Fr. 1536★, serial ★02955091A, la estrella abre el serial del mismo modo.", en: "A banknote printed to replace a faulty note pulled during manufacture. It is identified by a star beside the serial number or by a reserved letter prefix — such as Z on several issues. This collection’s 1994 Emberá 10,000-peso notes are serials 00113227 and 00249902, each with a star. On the small-size silver certificate the star opens the serial: this collection records the Series 1935C $1, Fr. 1612★, serial ★25885207B. On the Series 1963 United States Note $5, Fr. 1536★, serial ★02955091A, the star opens the serial the same way." },
    seeAlso: ["error-de-impresion", "maculatura", "numeracion"],
  },
  {
    slug: "billete-mula",
    id: "billete-mula",
    category: "Coleccionismo",
    title: { es: "Billete mula", en: "Mule Notes" },
    definition: { es: "Billete que presenta por error una combinación incompatible de planchas de impresión; en billetes de tamaño pequeño ocurre cuando una plancha frontal con numeración de placa micro se combina con una plancha posterior de numeración macro.", en: "A banknote that accidentally displays mismatched printing-plate features; in small-size notes, produced when a face plate with a micro plate number is paired with a back plate showing a macro plate number." },
    seeAlso: ["error-de-impresion", "numero-de-plancha"],
  },
  {
    slug: "billete-provisional",
    id: "billete-provisional",
    category: "Emisión",
    title: { es: "Billete provisional", en: "Provisional note" },
    definition: { es: "Emisión de emergencia y circulación temporal, producida para cubrir una escasez de circulante mientras se prepara una emisión definitiva. En Colombia, el 23 de julio de 1923 el Banco de la República abrió con certificados de oro de la Casa de Medellín resellados en el reverso «BANCO DE LA REPÚBLICA — BILLETE PROVISIONAL».", en: "An emergency, temporary-circulation issue produced to cover a currency shortage while a definitive issue is prepared. In Colombia, on 23 July 1923 the Banco de la República opened with Medellín mint gold certificates overstamped on the back “BANCO DE LA REPÚBLICA — BILLETE PROVISIONAL.”" },
    seeAlso: ["deuda-flotante", "billete-de-necesidad", "resello", "junta-de-conversion"],
  },
  {
    slug: "billete-reserva-federal",
    id: "billete-reserva-federal",
    category: "Emisión",
    title: { es: "Billete de la Reserva Federal (FRN)", en: "Federal Reserve Note (FRN)" },
    definition: { es: "Papel de curso legal emitido por el Sistema de la Reserva Federal de Estados Unidos desde 1914, hoy el único tipo federal que se pone en circulación. El sello y el distrito (letra y número) lo distinguen de los certificados de plata o de los United States Notes. En esta colección figuran, entre otros, los 10 dólares serie 1934 / 1934 A de varios distritos, el 5 dólares HAWAII Fr. 2302, el 10 dólares HAWAII Fr. 2303 y el 20 dólares HAWAII Fr. 2305.", en: "Legal-tender paper issued by the United States Federal Reserve System since 1914, today the only federal type still placed in circulation. The seal and the district (letter and number) distinguish it from Silver Certificates or United States Notes. This collection includes, among others, Series 1934 / 1934A $10 notes from several districts, the HAWAII $5 Fr. 2302, the HAWAII $10 Fr. 2303, and the HAWAII $20 Fr. 2305." },
    seeAlso: ["friedberg", "certificado-de-plata", "sobreimpresion-hawaii", "dolar", "bep"],
  },
  {
    slug: "billete-web",
    id: "billete-web",
    category: "Producción",
    title: { es: "Billete web", en: "Web Notes" },
    definition: { es: "Billetes experimentales producidos por la BEP entre 1992 y 1995 mediante una prensa de intaglio alimentada por rollo continuo en lugar de pliegos planos, identificables por la ubicación distinta de la numeración de placas.", en: "Experimental currency produced by the BEP between 1992 and 1995 using a continuous roll-fed web intaglio press instead of flat sheets, identifiable by relocated plate-numbering positions." },
    seeAlso: ["intaglio", "bep"],
  },
  {
    slug: "bep",
    id: "bep",
    category: "Producción",
    title: { es: "BEP (Bureau of Engraving and Printing)", en: "BEP (Bureau of Engraving and Printing)" },
    definition: { es: "Oficina del Departamento del Tesoro de Estados Unidos que graba e imprime el papel moneda federal, los sellos postales y otros valores. Nació del trabajo de firmas y corte en el edificio del Tesoro durante la Guerra Civil; hoy produce Federal Reserve Notes, certificados históricos y billetes de prueba Giori. No es un banco emisor: imprime por encargo del Tesoro y de la Reserva Federal.", en: "United States Treasury bureau that engraves and prints federal paper currency, postage stamps, and other securities. It grew out of signing and cutting work in the Treasury building during the Civil War; today it produces Federal Reserve Notes, historic certificates, and Giori test notes. It is not an issuing bank: it prints on behalf of the Treasury and the Federal Reserve." },
    seeAlso: ["billete-reserva-federal", "moneda-prueba-giori", "intaglio", "friedberg"],
  },
  {
    slug: "billon",
    id: "billon",
    category: "Producción",
    title: { es: "Billón", en: "Billon" },
    definition: { es: "Aleación con un bajo porcentaje de plata (por lo general menos del 50%), compuesta mayoritariamente de cobre.", en: "An alloy containing a low percentage of silver (typically under 50%), with the remainder mostly copper." },
    seeAlso: [],
  },
  {
    slug: "bimetalica",
    id: "bimetalica",
    category: "Producción",
    title: { es: "Bimetálica", en: "Bimetallic coin" },
    definition: { es: "Moneda acuñada con un núcleo y un anillo de metales distintos —por ejemplo alpaca y latón—, de modo que el contraste de color y el ajuste de las dos piezas dificulten la falsificación. En Colombia el 500 pesos de 1993 (Ley 31) es la primera bimetálica de circulación.", en: "A coin struck with a core and a ring of different metals — for example nickel-silver and brass — so the colour contrast and the two-piece fit deter counterfeiting. In Colombia the 1993 500-peso piece (Law 31) is the first circulating bimetallic." },
    seeAlso: ["peso", "cospel"],
  },
  {
    slug: "c-day",
    id: "c-day",
    category: "Emisión",
    title: { es: "C-Day", en: "Conversion Day" },
    definition: { es: "Día de conversión del programa MPC: se clasificaba, las bases se cerraban sin aviso, las tropas quedaban confinadas y canjeaban la serie vigente por la nueva en una ventana breve. La serie saliente quedaba sin valor de la noche a la mañana, de modo que nadie —ni el mercado negro— pudiera acumularla.", en: "A Military Payment Certificate conversion day: classified, bases closed without notice, troops confined, and the current series exchanged for the new one in a short window. The outgoing series became worthless overnight, so neither personnel nor the black market could stockpile it." },
    seeAlso: ["desmonetizado", "mpc"],
  },
  {
    slug: "calcografia",
    id: "calcografia",
    category: "Producción",
    title: { es: "Calcografía", en: "Intaglio / chalcography" },
    definition: { es: "Proceso de impresión en hueco —también llamado intaglio— que deposita tinta espesa en surcos grabados y deja el relieve táctil de retratos y denominaciones, pensado para dificultar la falsificación.", en: "The recessed printing process — also called intaglio — that lays thick ink into engraved grooves and leaves the tactile relief of portraits and denominations, intended to deter counterfeiting." },
    seeAlso: ["intaglio", "talla-dulce", "offset"],
  },
  {
    slug: "canto",
    id: "canto",
    category: "Diseño",
    title: { es: "Canto", en: "Edge" },
    definition: {
      es: "El borde perimetral de una moneda, distinto del anverso y del reverso. Puede ser liso, con cordoncillo, con leyenda o con otro labrado; el limado del canto es un daño que NGC o PCGS marcan como Details.",
      en: "The perimeter of a coin, distinct from the obverse and reverse. It may be plain, reeded, lettered, or otherwise worked; edge filing is damage that NGC or PCGS mark as Details.",
    },
    seeAlso: ["cordoncillo", "anverso", "reverso", "details-ngc", "incuso", "leyenda"],
  },
  {
    slug: "casi-sin-circular-au",
    id: "casi-sin-circular-au",
    category: "Conservación",
    title: { es: "Casi sin circular (AU)", en: "About Uncirculated (AU)" },
    definition: { es: "Grado Sheldon 50–58: el billete o la moneda circularon poco; quedan huellas leves de manipulación o un pliegue ligero, pero el diseño sigue nítido. En esta colección aparecen, entre otros, PMG 50, 53 y 55 About Uncirculated.", en: "Sheldon grades 50–58: the note or coin saw little circulation; light handling or a faint fold remains, but the design is still sharp. This collection includes, among others, PMG 50, 53, and 55 About Uncirculated." },
    seeAlso: ["extremadamente-fino-ebc-ef", "billete-sin-circular", "escala-sheldon", "pliegue-y-doblez"],
  },
  {
    slug: "criswell",
    id: "catalogo-criswell",
    category: "Coleccionismo",
    title: { es: "Catálogo Criswell (Fricke)", en: "Criswell (Fricke) catalog" },
    definition: { es: "Numeración de Grover C. y Clarence L. Criswell —revisada en ediciones posteriores con Pierre Fricke— para el papel moneda de los Estados Confederados, con números de tipo prefijados por T (T-1 a T-72). En esta colección acompaña al Pick, por ejemplo T-40 junto a P-44 en el 100 dólares de 1862.", en: "Grover C. and Clarence L. Criswell’s numbering — revised in later editions with Pierre Fricke — for Confederate States paper money, with T-prefixed type numbers (T-1 through T-72). In this collection it sits beside Pick, for example T-40 alongside P-44 on the 1862 $100." },
    seeAlso: ["pick", "friedberg", "grayback"],
  },
  {
    slug: "friedberg",
    id: "catalogo-friedberg",
    category: "Coleccionismo",
    title: { es: "Catálogo Friedberg", en: "Friedberg catalog" },
    definition: { es: "Sistema de referencia especializado en billetes de Estados Unidos, alternativo y complementario al catálogo Pick.", en: "A reference system specialized in United States banknotes, an alternative and complement to the Pick catalog." },
    seeAlso: ["pick", "schwan", "banknote-book", "haxby", "criswell", "billete-reserva-federal", "certificado-de-plata", "united-states-note"],
  },
  {
    slug: "haxby",
    id: "catalogo-haxby",
    category: "Coleccionismo",
    title: { es: "Catálogo Haxby", en: "Haxby catalog" },
    definition: { es: "Sistema de referencia de James A. Haxby (Standard Catalog of United States Obsolete Bank Notes) para el papel de bancos privados con carta estatal —los llamados obsolete notes o broken banknotes— emitido antes de la Guerra Civil, numerado por estado, banco y variedad de plancha.", en: "James A. Haxby’s reference system (Standard Catalog of United States Obsolete Bank Notes) for pre–Civil War, state-chartered private bank paper — the so-called obsolete notes or broken banknotes — numbered by state, bank, and plate variety." },
    seeAlso: ["billete-de-banco-obsoleto", "friedberg", "remainder"],
  },
  {
    slug: "schwan",
    id: "catalogo-schwan",
    category: "Coleccionismo",
    title: { es: "Catálogo Schwan", en: "Schwan catalog" },
    definition: { es: "Numeración de Frederick J. Schwan (con Joseph E. Boling) para certificados de pago militar y papel de ocupación. En las fichas de Vietnam de esta colección el número Schwan acompaña al Pick M —por ejemplo Schwan 887-1 para el 10 dólares de la serie 641—.", en: "Frederick J. Schwan’s numbering (with Joseph E. Boling) for military payment certificates and occupation paper. On this collection’s Vietnam records the Schwan number sits beside Pick M — for example Schwan 887-1 for the Series 641 $10." },
    seeAlso: ["mpc", "pick", "friedberg"],
  },
  {
    slug: "banknote-book",
    id: "catalogo-tbb",
    category: "Coleccionismo",
    title: { es: "The Banknote Book (TBB)", en: "The Banknote Book (TBB)" },
    definition: { es: "Catálogo de Owen W. Linzmayer que asigna a cada tipo un número B (TBB o BNB). En esta colección se cita junto al Pick —por ejemplo TBB B996c en el 20.000 pesos de 2017, BNB B149a en el RM5 malasio y B203a en el £5 Churchill—.", en: "Owen W. Linzmayer’s catalog, which gives each type a B number (TBB or BNB). This collection cites it beside Pick — for example TBB B996c on the 2017 20,000 pesos, BNB B149a on the Malaysian RM5, and B203a on the Churchill £5." },
    seeAlso: ["pick", "friedberg", "schwan", "gonzalez-white", "hernandez"],
  },
  {
    slug: "gonzalez-white",
    id: "catalogo-gonzalez-white",
    category: "Coleccionismo",
    title: { es: "Catálogo González White (BG#)", en: "González White catalog (BG#)" },
    definition: { es: "Catálogo de Bernardo González White (Catálogo de Billetes Banco de la República y República de Colombia, 1923–2019, 7.ª ed. 2019) que asigna un número BG# a cada listado de fecha, variedad o reposición del BanRep. No cubre independencia, banca libre ni Banco Nacional. En las fichas se cita el BG# junto al Pick y al TBB; no se republican columnas de precios.", en: "Bernardo González White’s catalog (Catálogo de Billetes Banco de la República y República de Colombia, 1923–2019, 7th ed. 2019), which assigns a BG# to each BanRep date, variety, or replacement listing. It does not cover independence, free-banking, or Banco Nacional paper. Piece pages cite the BG# beside Pick and TBB; price columns are not republished." },
    seeAlso: ["pick", "hernandez", "banknote-book", "billete-de-reemplazo-estrella"],
  },
  {
    slug: "hernandez",
    id: "catalogo-hernandez",
    category: "Coleccionismo",
    title: { es: "Catálogo Hernández (Cód.)", en: "Hernández catalog (Cód.)" },
    definition: { es: "Compilación de Pedro Pablo Hernández (Monedas y Billetes de Colombia, 8.ª ed. 2023, Numista L100183) con códigos Cód. para monedas y billetes de la independencia, la banca libre, el Banco Nacional y el BanRep hasta 2023. Complementa a González White en el BanRep de 1923–2019. Distingue espécimen (ceros), prueba y mariposa. Los H# antiguos de esta vitrina siguen la concordancia de Numista.", en: "Pedro Pablo Hernández’s compilation (Monedas y Billetes de Colombia, 8th ed. 2023, Numista L100183), with Cód. numbers for independence, free-banking, Banco Nacional, and BanRep coins and notes through 2023. It complements González White for BanRep 1923–2019. It distinguishes specimen (zeros), proof, and mariposa. Older H# citations in this case follow Numista’s concordance." },
    seeAlso: ["pick", "gonzalez-white", "specimen", "prueba-ensayo", "mariposa"],
  },
  {
    slug: "ceca",
    id: "ceca",
    category: "Producción",
    title: { es: "Ceca / marca de ceca", en: "Mint / mint mark" },
    definition: { es: "Casa de moneda donde se acuña una pieza, y la letra o símbolo grabado que la identifica. En el 2 escudos de Sevilla de Felipe II la marca es una S sobre la D de ensaye; en el medio escudo de Madrid de 1757, una M coronada entre las iniciales de ensaye; en los 1 escudos de Popayán de 1795, 1797, 1800, 1801, 1806 y 1808, la P; en Santa Fe colonial, NR. En la moneda federal de Estados Unidos, Filadelfia no pone marca; S es San Francisco y CC es Carson City. Distinta del ensayador, que firma la ley del metal, y de la marca privy, que no nombra la casa.", en: "The mint where a coin is struck, and the letter or symbol engraved that identifies it. On Philip II’s Seville 2 escudos the mark is an S over the assayer’s D; on the 1757 Madrid half escudo, a crowned M between the assayers’ initials; on the 1795, 1797, 1800, 1801, 1806, and 1808 Popayán 1 escudos, a P; on colonial Santa Fe, NR. On United States federal coin, Philadelphia uses no mark; S is San Francisco and CC is Carson City. Distinct from the assayer, who signs the metal’s fineness, and from a privy mark, which does not name the mint." },
    seeAlso: ["ensayador", "escudo", "planchuela", "macuquina-cob", "marca-privy", "dolar-morgan"],
  },
  {
    slug: "cedula-hipotecaria",
    id: "cedula-hipotecaria",
    category: "Emisión",
    title: { es: "Cédula hipotecaria", en: "Mortgage bond / certificate" },
    definition: { es: "Título de deuda respaldado por hipotecas inmobiliarias, autorizado a circular con fuerza fiduciaria bajo un marco legal específico.", en: "A debt instrument backed by real-estate mortgages, authorized to circulate with fiduciary force under a specific legal framework." },
    seeAlso: ["vale-al-portador"],
  },
  {
    slug: "certificado-de-oro",
    id: "certificado-de-oro",
    category: "Emisión",
    title: { es: "Certificado de oro", en: "Gold Certificate" },
    definition: { es: "Papel que representa oro depositado y, mientras rige el patrón, canjeable en metálico. En Estados Unidos, los Gold Certificates (1865–1934) los emitió el Tesoro; el público dejó de canjearlos en 1933 y la serie 1928 fue la última de tamaño pequeño en circulación general. En Colombia, los certificados de oro de la Casa de Medellín se resellaron el 23 de julio de 1923 como los primeros billetes provisionales del Banco de la República.", en: "Paper that represents gold on deposit and, while the standard holds, is redeemable in coin. In the United States, Gold Certificates (1865–1934) were Treasury issues; the public lost the right to redeem them in 1933, and Series 1928 was the last small-size type in general circulation. In Colombia, Medellín mint gold certificates were overstamped on 23 July 1923 as the Banco de la República’s first provisional notes." },
    seeAlso: ["certificado-de-plata", "billete-provisional", "peso-oro", "friedberg", "tamano-grande"],
  },
  {
    slug: "certificado-de-plata",
    id: "certificado-de-plata",
    category: "Emisión",
    title: { es: "Certificado de plata", en: "Silver Certificate" },
    definition: { es: "Papel federal estadounidense, emitido desde 1878, pagadero en plata del Tesoro. En tamaño pequeño el 1 dólar serie 1928 (Fr. 1600) y el serie 1928 A (Fr. 1601) llevan el reverso Funnyback. El 1 dólar serie 1935 A de sello azul (Fr. 1608, serial V94411136B) lleva el reverso del Gran Sello, sin el lema IN GOD WE TRUST. El 1 dólar serie 1935 C de sello azul con estrella (Fr. 1612★, serial ★25885207B) es la reposición de ese reverso. En la Segunda Guerra Mundial la misma clase recibió la sobrecarga HAWAII, el sello amarillo de África del Norte y el ensayo R/S de 1944. La Educational Series de 1896 pertenece a esta clase, no a los Treasury Notes. No es un Federal Reserve Note ni un United States Note.", en: "United States federal paper, issued from 1878, payable in Treasury silver. In small size the Series 1928 $1 (Fr. 1600) and the Series 1928A $1 (Fr. 1601) carry the Funnyback reverse. The blue-seal Series 1935A $1 (Fr. 1608, serial V94411136B) carries the Great Seal reverse, without the motto IN GOD WE TRUST. The blue-seal Series 1935C $1 star (Fr. 1612★, serial ★25885207B) is the replacement of that reverse. In the Second World War the same class received the HAWAII overprint, the North Africa yellow seal, and the 1944 R/S test. The 1896 Educational Series belongs to this class, not to Treasury Notes. It is not a Federal Reserve Note or a United States Note." },
    seeAlso: ["funnyback", "sobreimpresion-hawaii", "sello-amarillo", "experimental-r-s", "billete-reserva-federal", "friedberg", "bep", "certificado-de-oro", "treasury-note"],
  },
  {
    slug: "cordoncillo",
    id: "cordoncillo",
    category: "Diseño",
    title: { es: "Cordoncillo", en: "Reeded edge" },
    definition: { es: "Diseño acanalado o labrado en el canto de una moneda para impedir el recorte. En Santafé las prensas de volante de 1756 produjeron las primeras piezas circulares de cordoncillo, frente a las macuquinas de martillo.", en: "A ridged or lettered edge on a coin, applied to prevent clipping. At Santafé the 1756 screw presses made the first round reeded pieces, against the hammered cobs." },
    seeAlso: ["macuquina-cob", "cospel", "canto"],
  },
  {
    slug: "cocobola",
    id: "cocobola",
    category: "Monedas y divisas",
    title: { es: "Cocobola", en: "Cocobola" },
    definition: { es: "Apodo de las monedas colombianas de 50 centavos de plata encargadas en Nueva York hacia 1887, con una Libertad que lleva el perfil de Soledad Román, esposa de Rafael Núñez. El escándalo político y el ajusticiamiento en Panamá de un bandido apodado Cocobolo dieron el nombre. No confundir con la coscoja de los lazaretos.", en: "Nickname for Colombian 50-centavo silver coins ordered in New York about 1887, with a Liberty bearing the profile of Soledad Román, wife of Rafael Núñez. The political scandal and the execution in Panama of a bandit nicknamed Cocobolo gave the name. Not the lazaretto coscoja." },
    seeAlso: ["peso", "exonumia", "coscoja"],
  },
  {
    slug: "choice-uncirculated",
    id: "choice-uncirculated",
    category: "Conservación",
    title: { es: "Choice Uncirculated (CH UNC)", en: "Choice Uncirculated (CH UNC)" },
    definition: { es: "Grado Sheldon 63–64: sin circular, con centramiento y márgenes por encima de lo corriente, pero sin llegar al aspecto de gema. En esta colección, las pruebas ABNC del Banco de Riohacha llevan PMG 64 Choice Uncirculated EPQ.", en: "Sheldon grades 63–64: uncirculated, with centering and margins above the ordinary, but short of gem appearance. In this collection the ABNC Banco de Riohacha proofs include PMG 64 Choice Uncirculated EPQ." },
    seeAlso: ["billete-sin-circular", "gem-uncirculated", "epq-calidad-de-papel-excepcional", "escala-sheldon"],
  },
  {
    slug: "coscoja",
    id: "coscoja",
    category: "Monedas y divisas",
    title: { es: "Coscoja", en: "Coscoja" },
    definition: { es: "Moneda de los lazaretos colombianos (Caño del Oro, Contratación, Agua de Dios), de curso solo dentro del cordón sanitario. El apodo —poca cosa— nació con las piezas de níquel de 1, 5 y 10 pesos P/M de 1907. No confundir con la cocobola de 50 centavos.", en: "Coin of the Colombian lazarettos (Caño del Oro, Contratación, Agua de Dios), legal only inside the sanitary cordon. The nickname — a little thing — began with the 1907 nickel 1, 5, and 10 pesos P/M. Not the 50-centavo cocobola." },
    seeAlso: ["exonumia", "cocobola", "curso-legal"],
  },
  {
    slug: "columnario-de-dos-mundos",
    id: "columnario-de-dos-mundos",
    category: "Diseño",
    title: { es: "Columnario de dos mundos", en: "Pillar dollar (two worlds)" },
    definition: { es: "Tipo de 8 reales de plata con las columnas de Hércules y dos globos —el Viejo y el Nuevo Mundo—. En Santafé es casi único: el catálogo de la exposición permanente del Museo Casa de Moneda destaca el patacón de 1762.", en: "An 8-real silver type with the Pillars of Hercules and two globes — the Old and New Worlds. At Santafé it is almost unique: the Casa de Moneda Museum’s permanent-exhibition booklet highlights the 1762 patacón." },
    seeAlso: ["real", "peso"],
  },
  {
    slug: "cospel",
    id: "cospel",
    category: "Producción",
    title: { es: "Cospel", en: "Coin blank" },
    definition: { es: "Disco de metal en bruto, también llamado planchuela, preparado y pesado antes de ser acuñado entre los troqueles.", en: "The raw metal disk, also called a planchet or blank, prepared and weighed before being struck between dies." },
    seeAlso: ["planchuela", "marcas-de-ajuste"],
  },
  {
    slug: "cuarto-de-aguila",
    id: "cuarto-de-aguila",
    category: "Monedas y divisas",
    title: { es: "Cuarto de águila", en: "Quarter eagle" },
    definition: { es: "Moneda de oro de Estados Unidos de 2,50 dólares, la cuarta parte del águila de 10 dólares fijada por el Coinage Act del 2 de abril de 1792. Desde el 18 de enero de 1837 la ley del metal es .900 y el peso de tipo es 4,18 g. Esta vitrina documenta el Liberty Head de 1878, en relieve alto, de Christian Gobrecht, y los Indian Head de 1908 y 1912, de diseño incuso de Bela Lyon Pratt, los tres de Filadelfia y sin marca de ceca.", en: "A United States gold coin of $2.50, one quarter of the $10 eagle set by the Coinage Act of 2 April 1792. From the act of 18 January 1837 the fineness is .900 and the type weight is 4.18 g. This case records the 1878 Liberty Head, in high relief, by Christian Gobrecht, and the 1908 and 1912 Indian Head pieces, Bela Lyon Pratt’s incuse design, all three from Philadelphia and without a mint mark." },
    seeAlso: ["dolar", "incuso", "ceca", "escudo"],
  },
  {
    slug: "curso-legal",
    id: "curso-legal",
    category: "Emisión",
    title: { es: "Curso legal", en: "Legal tender" },
    definition: { es: "Condición de un billete o moneda de ser aceptado obligatoriamente como medio de pago dentro de un territorio.", en: "The status of a note or coin as compulsorily acceptable payment within a given territory." },
    seeAlso: ["desmonetizado"],
  },
  {
    slug: "desmonetizado",
    id: "desmonetizado",
    category: "Emisión",
    title: { es: "Desmonetizado", en: "Demonetized" },
    definition: { es: "Dicho de un billete que ha perdido su curso legal y ya no puede canjearse ni usarse como medio de pago corriente.", en: "Said of a note that has lost its legal-tender status and can no longer be redeemed or used as everyday payment." },
    seeAlso: ["curso-legal"],
  },
  {
    slug: "demand-note",
    id: "demand-note",
    category: "Emisión",
    title: { es: "Demand Note (billete a la vista)", en: "Demand Note" },
    definition: { es: "Primer papel federal de circulación general de Estados Unidos (1861–1862): 5, 10 y 20 dólares del Tesoro, no remunerados, pagaderos a la vista en metálico. El U.S. Currency Education Program y el BEP coinciden en esa primacía. El reverso en tinta verde originó el apodo greenback. Los United States Notes de 1862 los sustituyeron como curso legal. En esta vitrina no hay aún un ejemplar con foto y serial.", en: "The first federal paper of general circulation in the United States (1861–1862): Treasury $5, $10, and $20 notes, non-interest-bearing and payable on demand in coin. The U.S. Currency Education Program and the BEP agree on that primacy. Green ink on the back coined the nickname “greenback.” United States Notes of 1862 replaced them as legal tender. This case does not yet hold an example with a photograph and serial." },
    seeAlso: ["greenback", "united-states-note", "friedberg", "curso-legal"],
  },
  {
    slug: "details-ngc",
    id: "details-ngc",
    category: "Conservación",
    title: { es: "Grado Details", en: "Details grade" },
    definition: { es: "Calificación de NGC o PCGS cuando autentican la pieza y describen el desgaste —por ejemplo About Uncirculated— pero un daño (limado de canto, limpieza, rayado) impide asignar un número Sheldon. El ducado de Utrecht de 1761 de esta colección es NGC AU Details (Edge Filing).", en: "An NGC or PCGS grade that authenticates the piece and describes the wear — for example About Uncirculated — but withholds a Sheldon number because of damage (edge filing, cleaning, scratches). This collection’s 1761 Utrecht ducat is NGC AU Details (Edge Filing)." },
    seeAlso: ["ngc", "casi-sin-circular-au", "escala-sheldon", "pmg-pcgs", "canto"],
  },
  {
    slug: "deuda-flotante",
    id: "deuda-flotante",
    category: "Emisión",
    title: { es: "Deuda flotante", en: "Floating debt note" },
    definition: { es: "Vale de deuda de corto plazo emitido por un tesoro público, a menudo resultante de la conversión de créditos previos, sin devengar interés.", en: "A short-term debt certificate issued by a public treasury, often resulting from the conversion of prior credits, bearing no interest." },
    seeAlso: ["vale-al-portador"],
  },
  {
    slug: "diez-milesimas-10-mils",
    id: "diez-milesimas-10-mils",
    category: "Producción",
    title: { es: "Diez milésimas (10 mils)", en: "10 Mil" },
    definition: { es: "Unidad de medida que describe un espesor de 1/100 de pulgada, referida normalmente al grosor del enchapado metálico de una medalla o moneda.", en: "A unit of measurement describing a width or thickness of 1/100 of an inch, usually referring to the thickness of metal plating on a medal or coin." },
    seeAlso: [],
  },
  {
    slug: "dinero-mickey-mouse",
    id: "dinero-mickey-mouse",
    category: "Emisión",
    title: { es: "Dinero Mickey Mouse", en: "Mickey Mouse money" },
    definition: { es: "Apodo popular del peso fiduciario emitido por el gobierno de ocupación japonés en Filipinas (1942–1945): papel sin respaldo metálico, devaluado por la hiperinflación. Los certificados Victory del Tesoro, puestos en circulación el 20 de octubre de 1944 en Leyte, debían sustituirlo. No es un Pick de esta vitrina: es el contexto de las series Victory n.º 66.", en: "Popular nickname for the unbacked fiat peso issued by the Japanese occupation government in the Philippines (1942–1945), wrecked by hyperinflation. Treasury Victory certificates, issued on 20 October 1944 at Leyte, were meant to replace it. It is not a holding in this case: it is the context of the Victory Series No. 66 types." },
    seeAlso: ["mpc", "desmonetizado", "curso-legal"],
  },
  {
    slug: "dispositivo-opticamente-variable-ovd",
    id: "dispositivo-opticamente-variable-ovd",
    category: "Diseño",
    title: { es: "Dispositivo ópticamente variable (OVD)", en: "Optically variable device (OVD)" },
    definition: { es: "Elemento de seguridad impreso con tintas o láminas reflectantes que cambian de color o apariencia según el ángulo de luz.", en: "A security feature printed with reflective inks or foils that shifts color or appearance depending on the viewing angle." },
    seeAlso: ["tinta-iridiscente", "tinta-ovi", "spark", "foil", "holograma", "imagen-latente"],
  },
  {
    slug: "dolar",
    id: "dolar",
    category: "Monedas y divisas",
    title: { es: "Dólar", en: "Dollar" },
    definition: { es: "Unidad monetaria de Estados Unidos y de varios países que la adoptaron o dolarizaron. En esta colección aparece en los certificados de pago militar de Vietnam, en el 5 dólares de polímero de Canadá (serie Frontiers) y en el relato de la dolarización del Ecuador (2000), que sustituyó al sucre.", en: "The monetary unit of the United States and of countries that adopted or dollarized to it. In this collection it appears on Vietnam military payment certificates, on Canada’s polymer $5 (Frontiers series), and in the account of Ecuador’s 2000 dollarization, which replaced the sucre." },
    seeAlso: ["sucre", "mpc", "peso", "billete-reserva-federal", "certificado-de-plata", "dolar-morgan", "cuarto-de-aguila"],
  },
  {
    slug: "dolar-morgan",
    id: "dolar-morgan",
    category: "Monedas y divisas",
    title: { es: "Dólar Morgan", en: "Morgan dollar" },
    definition: { es: "Dólar de plata de Estados Unidos diseñado por George T. Morgan y autorizado de nuevo por la ley del 28 de febrero de 1878: 26,73 g y 90 % de plata. El anverso lleva la Libertad a la izquierda; el reverso, un águila con flechas y rama de olivo. Esta vitrina documenta el de 1878 con marca CC, de Carson City, en cápsula rotulada PCGS MS60; el de 1883 y el de 1893 sin marca, de Filadelfia; el de 1884, el de 1887 y el de 1893 con marca S, de San Francisco; y los de 1883, 1885, 1891 y 1893 con marca CC, de Carson City. Los nueve últimos están sueltos. El 1893-S se registra por fecha y marca; las fotos no confirman autenticidad. La serie corre de 1878 a 1904 y reaparece en 1921.", en: "A United States silver dollar designed by George T. Morgan and authorized again by the act of 28 February 1878: 26.73 g and 90% silver. The obverse shows Liberty facing left; the reverse, an eagle with arrows and an olive branch. This case records the 1878 piece with a CC mint mark, from Carson City, in a holder labeled PCGS MS60; the 1883 and 1893 pieces with no mint mark, from Philadelphia; the 1884, 1887, and 1893 pieces with an S mint mark, from San Francisco; and the 1883, 1885, 1891, and 1893 pieces with a CC mint mark, from Carson City. The last nine are raw. The 1893-S is recorded by date and mint mark; the photographs do not confirm authenticity. The series runs from 1878 to 1904 and returns in 1921." },
    seeAlso: ["dolar", "ceca", "encapsulado"],
  },
  {
    slug: "dracma",
    id: "dracma",
    category: "Monedas y divisas",
    title: { es: "Dracma", en: "Drachm" },
    definition: { es: "Antigua denominación de moneda de plata originaria de Grecia, que influyó posteriormente en numerosas divisas regionales.", en: "An ancient silver coin denomination originating in Greece, which later influenced numerous regional currencies." },
    seeAlso: [],
  },
  {
    slug: "ducado",
    id: "ducado",
    category: "Monedas y divisas",
    title: { es: "Ducado", en: "Ducat" },
    definition: { es: "Moneda de oro de comercio, de origen europeo, acuñada a un patrón estable de peso y ley. Utrecht la emitió desde 1586; esta colección documenta un ducado comercial de 1761 encapsulado por NGC.", en: "A gold trade coin of European origin, struck to a stable weight and fineness. Utrecht issued it from 1586; this collection records a 1761 trade ducat slabbed by NGC." },
    seeAlso: ["gulden", "ngc", "encapsulado"],
  },
  {
    slug: "emalangeni-lilangeni",
    id: "emalangeni-lilangeni",
    category: "Monedas y divisas",
    title: { es: "Emalangeni (Lilangeni)", en: "Emalangeni (Lilangeni)" },
    definition: { es: "Unidad monetaria de Suazilandia (Esuatini); “Lilangeni” en singular, “Emalangeni” en plural.", en: "The monetary unit of Swaziland (Eswatini); singular “Lilangeni,” plural “Emalangeni.”" },
    seeAlso: [],
  },
  {
    slug: "emision-conmemorativa",
    id: "emision-conmemorativa",
    category: "Emisión",
    title: { es: "Emisión conmemorativa", en: "Commemorative issue" },
    definition: { es: "Billete producido en cantidad limitada para celebrar un evento, aniversario o hito histórico, en lugar de la circulación diaria ordinaria.", en: "A note produced in limited quantity to mark an event, anniversary, or historical milestone, rather than for ordinary daily circulation." },
    seeAlso: [],
  },
  {
    slug: "encapsulado",
    id: "encapsulado",
    category: "Coleccionismo",
    title: { es: "Encapsulado", en: "Slab / encapsulation" },
    definition: { es: "Estuche plástico sellado por una casa de certificación (PMG, PCGS, NGC) que guarda la pieza con su etiqueta de grado y el número de certificado. En las fichas de esta colección «sin encapsular» significa que el ejemplar se muestra en funda, sin cápsula de tercero.", en: "A sealed plastic holder from a grading service (PMG, PCGS, NGC) that keeps the piece with its grade label and certificate number. In this collection’s records “unslabbed” means the example is shown in a sleeve, without a third-party capsule." },
    seeAlso: ["pmg-pcgs", "ngc", "tasado"],
  },
  {
    slug: "ensayador",
    id: "ensayador",
    category: "Producción",
    title: { es: "Ensayador", en: "Assayer" },
    definition: { es: "Funcionario de la casa de moneda encargado de analizar y garantizar la pureza de los metales preciosos usados en la acuñación.", en: "The mint official responsible for analyzing and certifying the purity of the precious metals used in coinage." },
    seeAlso: ["marcas-de-ajuste", "ceca", "escudo"],
  },
  {
    slug: "euro",
    id: "euro",
    category: "Monedas y divisas",
    title: { es: "Euro", en: "Euro" },
    definition: { es: "Moneda única de la zona euro. El gulden neerlandés pasó a ser subdivisión del euro el 1 de enero de 1999; el efectivo circuló desde el 1 de enero de 2002 y el gulden dejó de ser curso legal el 27 de enero de 2002, a 2,20371 gulden por euro.", en: "The single currency of the euro area. The Dutch gulden became a subunit of the euro on 1 January 1999; cash circulated from 1 January 2002, and the gulden ceased to be legal tender on 27 January 2002, at 2.20371 gulden to the euro." },
    seeAlso: ["gulden", "curso-legal", "desmonetizado"],
  },
  {
    slug: "epq-calidad-de-papel-excepcional",
    id: "epq-calidad-de-papel-excepcional",
    category: "Conservación",
    title: { es: "EPQ (Calidad de Papel Excepcional)", en: "EPQ (Exceptional Paper Quality)" },
    definition: { es: "Designación de grado usada por PMG para señalar que un billete es completamente original y no ha sufrido modificaciones químicas, físicas ni cosméticas.", en: "A grading designation used by PMG to denote a banknote that is entirely original and has not undergone chemical, physical, or cosmetic modification." },
    seeAlso: ["billete-alterado", "billete-sin-circular", "pmg-pcgs", "encapsulado", "ppq"],
  },
  {
    slug: "error-de-corte",
    id: "error-de-corte",
    category: "Producción",
    title: { es: "Error de corte", en: "Cutting error" },
    definition: {
      es: "Fallo de guillotina o de corte del pliego: el billete queda descentrado, con márgenes desiguales o con un fragmento de papel sobrante. La mariposa de Hernández es una variedad de error de corte; un corte apretado sin solapa también lo es.",
      en: "A guillotine or sheet-cutting fault: the note is off-center, with uneven margins, or with a scrap of surplus paper. Hernández’s butterfly (mariposa) is one cutting-error variety; a tight cut without a flap is another.",
    },
    seeAlso: ["mariposa", "maculatura", "error-de-impresion", "hernandez"],
  },
  {
    slug: "error-de-impresion",
    id: "error-de-impresion",
    category: "Coleccionismo",
    title: { es: "Error de impresión", en: "Printing error" },
    definition: { es: "Billete que salió de la imprenta con un defecto no intencional —corte descentrado, doblez de papel, color faltante— y que suele valorarse más que un ejemplar normal. En taller se llama también maculatura.", en: "A note that left the printer with an unintentional defect — off-center cut, paper fold, missing color — usually valued above a normal example. In the print shop it is also called a maculature or error note." },
    seeAlso: ["maculatura", "billete-de-reemplazo-estrella", "mariposa", "error-de-corte"],
  },
  {
    slug: "escala-sheldon",
    id: "escala-sheldon",
    category: "Conservación",
    title: { es: "Escala Sheldon", en: "Sheldon Scale" },
    definition: { es: "Sistema numérico estándar de 70 puntos usado en numismática para calificar el desgaste y el estado de conservación de una moneda.", en: "The standard 70-point numerical system used in numismatics to grade the physical wear and preservation state of a coin." },
    seeAlso: ["billete-sin-circular", "casi-sin-circular-au", "pmg-pcgs"],
  },
  {
    slug: "escripofilia",
    id: "escripofilia",
    category: "Disciplina",
    title: { es: "Escripofilia", en: "Scripophily" },
    definition: { es: "Estudio y coleccionismo de títulos financieros históricos, en particular certificados de acciones, bonos y warrants.", en: "The study and collecting of historical financial securities, specifically stock certificates, bonds, and share warrants." },
    seeAlso: ["numismatica", "notafilia"],
  },
  {
    slug: "escudo",
    id: "escudo",
    category: "Monedas y divisas",
    title: { es: "Escudo (oro)", en: "Escudo (gold)" },
    definition: { es: "Unidad de oro de la monarquía hispánica y de sus Indias: múltiplos y fracciones (medio escudo, 1, 2, 4, 8) acuñados a volante o a martillo. No es el escudo de armas heráldico ni el real de plata. Esta colección documenta un 2 escudos de Sevilla de Felipe II, sin fecha (S sobre D), un medio escudo de Madrid de 1757 (ensaye JB) y los 1 escudos de Popayán de 1795, 1797, 1800, 1801, 1806 y 1808 (P–JF).", en: "Gold unit of the Spanish monarchy and its Indies: multiples and fractions (half escudo, 1, 2, 4, 8) struck by mill or hammer. It is not the heraldic coat of arms and not the silver real. This collection records an undated Philip II Seville 2 escudos (S over D), a 1757 Madrid half escudo (assayers JB), and the 1795, 1797, 1800, 1801, 1806, and 1808 Popayán 1 escudos (P–JF)." },
    seeAlso: ["escudo-de-armas", "ceca", "ensayador", "real", "ducado"],
  },
  {
    slug: "escudo-de-armas",
    id: "escudo-de-armas",
    category: "Diseño",
    title: { es: "Escudo de armas", en: "Coat of arms" },
    definition: { es: "Emblema heráldico oficial de un país o entidad, incluido con frecuencia como sello de autenticidad institucional.", en: "A country or entity's official heraldic emblem, often included as a mark of institutional authenticity." },
    seeAlso: ["escudo"],
  },
  {
    slug: "specimen",
    id: "specimen",
    category: "Coleccionismo",
    title: { es: "Espécimen", en: "Specimen" },
    metaDescription: {
      es: "Un espécimen es un billete de muestra, a menudo con SPECIMEN y ceros, enviado a bancos y autoridades. No entra en circulación.",
      en: "A specimen is a sample banknote, often marked SPECIMEN with zero serials, sent to banks and authorities. It does not circulate.",
    },
    definition: { es: "Ejemplar de muestra enviado a bancos centrales y fuerzas de seguridad para familiarizarlos con un diseño nuevo. Suele llevar la palabra SPECIMEN perforada o estampada y numeración en ceros (p. ej. 0000000); no entra en circulación. En el catálogo de Hernández, los ceros distinguen el espécimen de la prueba.", en: "A sample note distributed to central banks and law enforcement to familiarize them with a new design. It usually bears perforated or stamped SPECIMEN text and all-zero serials (e.g. 0000000), and never enters circulation. In Hernández’s catalog, zeros distinguish a specimen from a proof." },
    seeAlso: ["banco-emisor", "prueba-ensayo", "mariposa", "remainder", "uniface", "moneda-prueba-giori"],
  },
  {
    slug: "estado-basal",
    id: "estado-basal",
    category: "Conservación",
    title: { es: "Estado basal", en: "Basal State" },
    definition: { es: "El grado de conservación más bajo posible, en el que una moneda solo es identificable por su tipo de diseño principal, fecha o marca de ceca, con desgaste máximo. También llamado Pobre (PO-1).", en: "The lowest possible condition grade, where a coin is identifiable only by its major design type, date, or mintmark, with maximum wear. Also known as Poor (PO-1)." },
    seeAlso: ["escala-sheldon", "ceca"],
  },
  {
    slug: "estado-soberano",
    id: "estado-soberano",
    category: "Emisión",
    title: { es: "Estado soberano", en: "Sovereign state issue" },
    definition: { es: "Billete o vale emitido por un estado federal con autonomía fiscal propia dentro de una república federada, en lugar de por el gobierno central.", en: "A note or certificate issued by a federal state with its own fiscal autonomy within a federated republic, rather than by the central government." },
    seeAlso: ["banca-libre"],
  },
  {
    slug: "exonumia",
    id: "exonumia",
    category: "Disciplina",
    title: { es: "Exonumia", en: "Exonumia" },
    definition: { es: "Objetos afines al coleccionismo numismático que no son monedas ni billetes de curso legal, como medallas, fichas o vales privados.", en: "Numismatic-adjacent collectibles that are not legal-tender coins or notes, such as medals, tokens, or private scrip." },
    seeAlso: ["vale-al-portador", "coscoja", "fichas-hard-times", "scrip", "medalla"],
  },
  {
    slug: "fichas-hard-times",
    id: "fichas-hard-times",
    category: "Emisión",
    title: { es: "Fichas Hard Times", en: "Hard Times tokens" },
    definition: { es: "Fichas privadas de cobre, latón o metal blanco acuñadas en Estados Unidos sobre todo entre 1832 y 1844, en el módulo del large cent, cuando el público atesoró la moneda federal tras el Pánico de 1837. Sirvieron de menuda, de sátira política y de anuncio comercial; hoy se catalogan como exonumia (Low / Rulau). Esta colección documenta el HT-10A (Low-9B) de 1834, jabalí y busto de Jackson, el HT-34 (Low-20) de 1837, burro y tortuga SUB TREASURY, y la store card de John J. Adams, HT-181 (Low-300), hacia 1835.", en: "Privately struck United States tokens in copper, brass, or white metal, mainly 1832–1844, on the large-cent module, when the public hoarded federal coin after the Panic of 1837. They served as small change, political satire, and commercial advertising; today they are catalogued as exonumia (Low / Rulau). This collection records the 1834 HT-10A (Low-9B), running boar and Jackson bust, the 1837 HT-34 (Low-20), donkey and SUB TREASURY tortoise, and the John J. Adams store card, HT-181 (Low-300), circa 1835." },
    seeAlso: ["exonumia", "curso-legal", "scrip"],
  },
  {
    slug: "extremadamente-fino-ebc-ef",
    id: "extremadamente-fino-ebc-ef",
    category: "Conservación",
    title: { es: "Extremadamente Fino (EBC/EF)", en: "Extremely Fine (EF)" },
    definition: { es: "Grado de conservación alto que admite dobleces muy leves pero conserva nitidez y color casi intactos.", en: "A high condition grade allowing very light folds while keeping crispness and color nearly intact." },
    seeAlso: ["billete-sin-circular", "casi-sin-circular-au"],
  },
  {
    slug: "faja",
    id: "faja",
    category: "Producción",
    title: { es: "Faja", en: "Strap" },
    definition: { es: "Banda de papel usada para agrupar exactamente 100 billetes de la misma denominación.", en: "A paper band used to bundle exactly 100 banknotes of the same denomination." },
    seeAlso: ["fajo-ladrillo"],
  },
  {
    slug: "fajo-ladrillo",
    id: "fajo-ladrillo",
    category: "Producción",
    title: { es: "Fajo (ladrillo)", en: "Brick" },
    definition: { es: "Paquete de billetes recién impresos, compuesto habitualmente por 1.000 ejemplares numerados de forma consecutiva.", en: "A bundle of newly printed banknotes, typically containing 1,000 sequentially numbered pieces." },
    seeAlso: ["faja"],
  },
  {
    slug: "filigrana",
    id: "filigrana",
    category: "Diseño",
    title: { es: "Filigrana", en: "Watermark" },
    definition: { es: "Imagen o patrón integrado en el papel o sustrato, visible principalmente al trasluz, usado como medida de seguridad.", en: "An image or pattern embedded in the paper or substrate, visible mainly when held up to light, used as a security measure." },
    seeAlso: ["registro-perfecto", "imagen-latente"],
  },
  {
    slug: "foil",
    id: "foil",
    category: "Diseño",
    title: { es: "Parche de foil", en: "Foil patch" },
    definition: { es: "Lámina metálica estampada en caliente sobre el billete, a menudo holográfica, distinta de una tinta ópticamente variable. En el 5 libras Churchill de polímero el parche del reverso lee BLENHEIM.", en: "A metallic foil stamped onto the note, often holographic, distinct from optically variable ink. On the polymer Churchill £5 the reverse patch reads BLENHEIM." },
    seeAlso: ["dispositivo-opticamente-variable-ovd", "tinta-ovi", "polimero", "holograma"],
  },
  {
    slug: "firma",
    id: "firma",
    category: "Diseño",
    title: { es: "Firma", en: "Signature" },
    definition: { es: "Rúbrica impresa de un funcionario autorizante (gobernador, ministro de hacienda, etc.) que valida la emisión del billete.", en: "The printed signature of an authorizing official (governor, finance minister, etc.) that validates the note's issuance." },
    seeAlso: ["banco-emisor"],
  },
  {
    slug: "guilloche",
    id: "guilloche",
    category: "Diseño",
    title: { es: "Guilloché", en: "Guilloche" },
    definition: { es: "Patrón ornamental de líneas curvas entrelazadas de alta precisión, usado como elemento decorativo y como barrera contra la falsificación.", en: "A precision pattern of interlacing curved lines, used both decoratively and as an anti-counterfeiting device." },
    seeAlso: ["orla", "roseton"],
  },
  {
    slug: "gem-uncirculated",
    id: "gem-uncirculated",
    category: "Conservación",
    title: { es: "Gem Uncirculated (GEM UNC)", en: "Gem Uncirculated (GEM UNC)" },
    definition: { es: "Grado Sheldon 65–66 (y superior): sin circular, con márgenes, color y originalidad excepcionales. En esta colección el 5 dólares MPC de la serie 661 está encapsulado como PMG 66 EPQ Gem Uncirculated.", en: "Sheldon grades 65–66 (and higher): uncirculated, with exceptional margins, colour, and originality. In this collection the Series 661 MPC $5 is slabbed PMG 66 EPQ Gem Uncirculated." },
    seeAlso: ["billete-sin-circular", "choice-uncirculated", "epq-calidad-de-papel-excepcional", "escala-sheldon"],
  },
  {
    slug: "funnyback",
    id: "funnyback",
    category: "Diseño",
    title: { es: "Funnyback", en: "Funnyback" },
    definition: { es: "Apodo coleccionista del reverso ornamental del 1 dólar de tamaño pequeño: un ONE grande en el centro, cruzado por ONE DOLLAR, y «ONE» en los ángulos. Lo llevan los certificados de plata series 1928 a 1934 (Fr. 1600–1606) y el United States Note serie 1928 (Fr. 1500). Los coleccionistas lo contrastan con el Gran Sello unificado de 1935. Esta colección documenta el Fr. 1600, serial H86110669A, el Fr. 1601, serial D00508932B, y el Fr. 1500, serial A01772521A.", en: "Collectors’ nickname for the ornamental reverse of the small-size $1: a large ONE at center, crossed by ONE DOLLAR, and “ONE” in the corners. Series 1928 through 1934 Silver Certificates (Fr. 1600–1606) and the Series 1928 United States Note (Fr. 1500) carry it. Collectors contrast it with the unified Great Seal reverse of 1935. This collection records Fr. 1600, serial H86110669A, Fr. 1601, serial D00508932B, and Fr. 1500, serial A01772521A." },
    seeAlso: ["certificado-de-plata", "united-states-note", "reverso", "friedberg", "dolar"],
  },
  {
    slug: "grayback",
    id: "grayback",
    category: "Monedas y divisas",
    title: { es: "Grayback", en: "Grayback" },
    definition: { es: "Apodo coloquial del papel moneda de los Estados Confederados, por el tono grisáceo de buena parte de sus impresiones, en contraste con el «greenback» federal. Wikipedia documenta siete series entre 1861 y 1864 por unos 1.700 millones de dólares.", en: "A colloquial nickname for Confederate States paper money, from the grayish tone of much of its printing, in contrast to the federal “greenback.” Wikipedia documents seven series between 1861 and 1864 totaling about $1.7 billion." },
    seeAlso: ["desmonetizado", "curso-legal", "criswell", "greenback"],
  },
  {
    slug: "greenback",
    id: "greenback",
    category: "Monedas y divisas",
    title: { es: "Greenback", en: "Greenback" },
    definition: { es: "Apodo del papel federal de Estados Unidos, nacido del reverso en tinta verde de los Demand Notes de 1861. Pasó a los United States Notes —Legal Tender Notes— de 1862, que sustituyeron a aquellos como curso legal. En contraste, el papel confederado se llama grayback. No describe un certificado de plata ni un Federal Reserve Note actual.", en: "Nickname for United States federal paper, coined from the green-ink back of the 1861 Demand Notes. It traveled to the United States Notes — Legal Tender Notes — of 1862, which replaced them as legal tender. By contrast, Confederate paper is called a grayback. It does not describe a Silver Certificate or a modern Federal Reserve Note." },
    seeAlso: ["demand-note", "united-states-note", "grayback", "curso-legal"],
  },
  {
    slug: "guardian",
    id: "guardian",
    category: "Producción",
    title: { es: "Guardian", en: "Guardian" },
    definition: { es: "Sustrato de polímero de polipropileno biaxialmente orientado desarrollado con el Reserve Bank of Australia (hoy CCL Secure). El 100 yuan del milenio chino (Pick 902) usa Guardian, con ventana del Templo del Cielo. No es Tyvek.", en: "A biaxially oriented polypropylene polymer substrate developed with the Reserve Bank of Australia (now CCL Secure). China’s millennium 100-yuan (Pick 902) uses Guardian, with a Temple of Heaven window. It is not Tyvek." },
    seeAlso: ["polimero", "tyvek", "sustrato", "ventana-transparente"],
  },
  {
    slug: "gulden",
    id: "gulden",
    category: "Monedas y divisas",
    title: { es: "Gulden", en: "Gulden / guilder" },
    definition: { es: "Florín neerlandés: unidad de cuenta desde 1434 y moneda de curso legal de los Países Bajos hasta el 27 de enero de 2002, cuando lo sustituyó el euro. De Nederlandsche Bank emitió el papel de circulación desde 1814.", en: "The Dutch florin or guilder: a unit of account from 1434 and legal tender in the Netherlands until 27 January 2002, when the euro replaced it. De Nederlandsche Bank issued circulating paper from 1814." },
    seeAlso: ["euro", "ducado", "curso-legal"],
  },
  {
    slug: "handstamp",
    id: "handstamp",
    category: "Emisión",
    title: { es: "Sello a mano (handstamp)", en: "Handstamp" },
    definition: { es: "Marca aplicada a mano con tinta sobre un billete ya impreso —a diferencia de un diseño grabado— para registrar un hecho posterior, como el pago de un interés o el endoso de una depositaría. Los cien dólares confederados T-40 de esta colección llevan sellos de pago de interés en Raleigh, Carolina del Norte, de 1864 y 1865.", en: "A mark applied by hand in ink onto an already-printed note — as opposed to an engraved design — to record a later event, such as an interest payment or a depository’s endorsement. This collection’s Confederate T-40 $100 carries interest-paid handstamps from Raleigh, North Carolina, dated 1864 and 1865." },
    seeAlso: ["resello", "sobresello"],
  },
  {
    slug: "hilo-de-seguridad",
    id: "hilo-de-seguridad",
    category: "Diseño",
    title: { es: "Hilo de seguridad", en: "Security thread" },
    definition: { es: "Banda o filamento incrustado en el sustrato del billete, visible o con ventanas expuestas, usado para dificultar la falsificación.", en: "A strip or filament embedded in the note's substrate, either visible or with exposed windows, used to deter counterfeiting." },
    seeAlso: ["sustrato"],
  },
  {
    slug: "holograma",
    id: "holograma",
    category: "Diseño",
    title: { es: "Holograma", en: "Hologram" },
    definition: {
      es: "Imagen de seguridad grabada en lámina o en un dispositivo óptico, que cambia de apariencia al inclinarse. Forma parte de la familia de OVD; no es lo mismo que una tinta OVI ni que un SPARK.",
      en: "A security image recorded in foil or in an optical device, shifting appearance when tilted. It belongs to the OVD family; it is not the same as OVI ink or SPARK.",
    },
    seeAlso: ["dispositivo-opticamente-variable-ovd", "foil", "tinta-ovi", "spark"],
  },
  {
    slug: "imagen-latente",
    id: "imagen-latente",
    category: "Diseño",
    title: { es: "Imagen latente", en: "Latent image" },
    definition: {
      es: "Motivo grabado en el intaglio que solo se lee con luz rasante o al inclinar el billete, invisible de frente. Es una medida anti-falsificación distinta de la filigrana y de la microimpresión.",
      en: "An intaglio motif readable only in raking light or when the note is tilted, invisible head-on. It is an anti-counterfeiting device distinct from the watermark and from microprinting.",
    },
    seeAlso: ["intaglio", "filigrana", "microimpresion", "dispositivo-opticamente-variable-ovd"],
  },
  {
    slug: "intaglio",
    id: "intaglio",
    category: "Producción",
    title: { es: "Intaglio", en: "Intaglio printing" },
    definition: { es: "Técnica de impresión en relieve —calcografía— donde la tinta se deposita en surcos grabados en una plancha, dejando una textura táctil perceptible en el billete.", en: "A relief printing technique — chalcography / intaglio — where ink sits in grooves engraved into a plate, leaving a tactile texture on the finished note." },
    seeAlso: ["talla-dulce", "calcografia", "offset", "imagen-latente"],
  },
  {
    slug: "incuso",
    id: "incuso",
    category: "Diseño",
    title: { es: "Incuso", en: "Incuse" },
    definition: { es: "Diseño hundido por debajo del campo, en lugar de un relieve que sobresale. En los cuartos de águila Indian Head de 1908 y 1912 de esta colección, obra de Bela Lyon Pratt, el retrato y el águila van incusos. El Liberty Head de 1878, del mismo módulo, lleva el relieve en alto. También se llama incusa la leyenda hundida en el canto.", en: "A design sunk below the field, rather than a relief that stands above it. On this collection’s 1908 and 1912 Indian Head quarter eagles, by Bela Lyon Pratt, the portrait and the eagle are incuse. The 1878 Liberty Head, of the same module, is in high relief. A legend sunk into the edge is also called incuse." },
    seeAlso: ["cuarto-de-aguila", "leyenda", "cordoncillo", "canto"],
  },
  {
    slug: "jiaozi",
    id: "jiaozi",
    category: "Emisión",
    title: { es: "Jiaozi", en: "Jiaozi" },
    definition: { es: "Primer papel moneda del mundo: pagarés privados de Sichuan a finales del siglo X y, desde 1024, el jiaozi oficial de la dinastía Song, con sello y número de serie. Precede al yuan y al renminbi modernos.", en: "The world’s first paper money: private Sichuan promissory notes in the late tenth century and, from 1024, the Song dynasty’s official jiaozi, sealed and serialled. It precedes the modern yuan and renminbi." },
    seeAlso: ["yuan-renminbi", "numeracion", "banco-emisor"],
  },
  {
    slug: "junta-de-conversion",
    id: "junta-de-conversion",
    category: "Emisión",
    title: { es: "Junta de Conversión", en: "Conversion Board" },
    definition: { es: "Organismo creado en 1909 por el gobierno de Carlos E. Restrepo, tras retirar al Banco Central de Colombia el privilegio exclusivo de emitir, para recoger el papel depreciado y sustituirlo con oro y con billetes respaldados. Hernández sitúa esa tarea junto a las rentas del Estado. Circuló el canje de los Próceres de Waterlow por la edición de la American Bank Note Company, con la fecha 20 de julio de 1915. En 1922 —Ley 5.ª, Decreto 165 y escritura 206 de la Notaría Tercera de Bogotá— quedó autorizada a resellar bonos del tesoro, antes de la apertura del Banco de la República el 23 de julio de 1923.", en: "Body created in 1909 by Carlos E. Restrepo’s government, after it revoked the Banco Central de Colombia’s exclusive right of issue, to retire depreciated paper and replace it with gold and backed notes. Hernández places that task beside state revenues. What circulated was the exchange of Waterlow’s Próceres for the American Bank Note Company edition, dated 20 July 1915. In 1922 — Law 5, Decree 165, and deed 206 at Bogotá’s Third Notary — it was authorized to overstamp treasury bonds, before the Banco de la República opened on 23 July 1923." },
    seeAlso: ["banco-emisor", "billete-provisional", "peso-oro", "resello"],
  },
  {
    slug: "kopek",
    id: "kopek",
    category: "Monedas y divisas",
    title: { es: "Kopek", en: "Kopek" },
    definition: { es: "Denominación histórica de moneda fraccionaria de Rusia, Bielorrusia y Ucrania, equivalente tradicionalmente a 1/100 de rublo.", en: "A historical fractional coin denomination of Russia, Belarus, and Ukraine, traditionally representing 1/100th of a ruble." },
    seeAlso: [],
  },
  {
    slug: "kwacha",
    id: "kwacha",
    category: "Monedas y divisas",
    title: { es: "Kwacha", en: "Kwacha" },
    definition: { es: "Unidad monetaria de Zambia y Malaui; el nombre significa “amanecer” en varias lenguas bantúes.", en: "The monetary unit of Zambia and Malawi; the name means “dawn” in several Bantu languages." },
    seeAlso: [],
  },
  {
    slug: "letras-de-credito",
    id: "letras-de-credito",
    category: "Emisión",
    title: { es: "Letras de crédito (bills of credit)", en: "Bills of credit" },
    definition: { es: "Papel moneda colonial autorizado por una legislatura para financiar un gasto público —típicamente una guerra—, sin respaldo metálico pleno. Massachusetts emitió las primeras el 10 de diciembre de 1690, antecedente directo de los Continentals de 1775.", en: "Colonial paper money authorized by a legislature to finance public spending — typically a war — without full metallic backing. Massachusetts issued the first on 10 December 1690, a direct ancestor of the 1775 Continentals." },
    seeAlso: ["billete-provisional", "curso-legal"],
  },
  {
    slug: "leu-lei",
    id: "leu-lei",
    category: "Monedas y divisas",
    title: { es: "Leu / Lei", en: "Leu / Lei" },
    definition: { es: "Unidad monetaria de Rumania; “Leu” en singular, “Lei” en plural.", en: "The monetary unit of Romania; singular “Leu,” plural “Lei.”" },
    seeAlso: [],
  },
  {
    slug: "libra",
    id: "libra",
    category: "Monedas y divisas",
    title: { es: "Libra", en: "Pound sterling" },
    definition: { es: "Unidad monetaria del Reino Unido. El 5 libras Churchill de 2016 es el primer billete de polímero de circulación ordinaria del Banco de Inglaterra.", en: "The monetary unit of the United Kingdom. The 2016 Churchill £5 is the Bank of England’s first ordinary-circulation polymer note." },
    seeAlso: ["polimero", "dolar", "euro"],
  },
  {
    slug: "libranza",
    id: "libranza",
    category: "Emisión",
    title: { es: "Libranza", en: "Bill of exchange / libranza" },
    definition: { es: "Orden de pago a plazo, a menudo redimible en especie. Las libranzas de la Gran Colombia, grabadas por Peter Maverick en Nueva York (6, 12, 18 y 30 pesos, redimibles en sal de Zipaquirá), nunca se emitieron: quedan sin firmas.", en: "A term bill of exchange, often redeemable in kind. Gran Colombia’s libranzas, engraved by Peter Maverick in New York (6, 12, 18, and 30 pesos, redeemable in Zipaquirá salt), were never issued: they survive unsigned." },
    seeAlso: ["vale-al-portador", "billete-provisional", "firma"],
  },
  {
    slug: "leyenda",
    id: "leyenda",
    category: "Diseño",
    title: { es: "Leyenda", en: "Legend" },
    definition: { es: "Inscripción textual principal que recorre el borde exterior o el margen de una moneda o medalla.", en: "The primary textual inscription running along the outer edge or border of a coin or medal." },
    seeAlso: ["anepigrafico"],
  },
  {
    slug: "libre-de-acido",
    id: "libre-de-acido",
    category: "Conservación",
    title: { es: "Libre de ácido", en: "Acid-free" },
    definition: {
      es: "Dicho de un papel, cartón o funda de archivo fabricado sin ácidos libres y, en el papel de trapo, sin lignina. El papel moneda guardado así no amarillea, no se vuelve quebradizo y queda menos expuesto a las manchas de óxido (foxing).",
      en: "Said of archival paper, board, or a sleeve made without free acids and, in rag paper, without lignin. Banknote paper stored this way does not yellow, does not turn brittle, and is less exposed to foxing.",
    },
    seeAlso: ["foxing", "poliester-mylar", "pvc"],
  },
  {
    slug: "litografia",
    id: "litografia",
    category: "Producción",
    title: { es: "Litografía", en: "Lithography" },
    definition: { es: "Técnica de impresión plana basada en la repulsión entre grasa y agua, usada históricamente por imprentas regionales para emitir billetes y vales.", en: "A flat-plate printing technique based on the repulsion of grease and water, historically used by regional print houses to issue notes and scrip." },
    seeAlso: ["offset"],
  },
  {
    slug: "offset",
    id: "offset",
    category: "Producción",
    title: { es: "Offset", en: "Offset lithography" },
    definition: { es: "Impresión plana en la que la imagen pasa de la plancha a una mantilla de caucho y de ahí al papel, sin el relieve del intaglio. Los certificados de pago militar de Vietnam se imprimieron en litografía offset a color, con planchetas, no en intaglio.", en: "Flat printing in which the image transfers from plate to rubber blanket to paper, without intaglio relief. Vietnam military payment certificates were printed in colour offset lithography, with planchettes, not intaglio." },
    seeAlso: ["litografia", "intaglio", "plancheta", "mpc"],
  },
  {
    slug: "lupa",
    id: "lupa",
    category: "Coleccionismo",
    title: { es: "Lupa", en: "Loupe" },
    definition: {
      es: "Lupa de bolsillo, por lo común de unos 10 aumentos, con la que se examinan la microimpresión, el relieve del intaglio, el estado de conservación y las señales de falsificación.",
      en: "A pocket magnifier, commonly around 10×, used to inspect microprinting, intaglio relief, condition, and signs of counterfeiting.",
    },
    seeAlso: ["microimpresion", "intaglio"],
  },
  {
    slug: "maculatura",
    id: "maculatura",
    category: "Coleccionismo",
    title: { es: "Maculatura", en: "Error note" },
    definition: { es: "Billete que escapó del control de calidad con un error de impresión, corte, pliegue o entintado. En notafilia se colecciona como error de producción, no como desgaste de circulación.", en: "A banknote that escaped quality control with a printing, cutting, folding, or inking error. In notaphily it is collected as a production error, not as wear from circulation." },
    seeAlso: ["error-de-impresion", "billete-de-reemplazo-estrella", "pliegue-de-fabrica", "error-de-corte"],
  },
  {
    slug: "marca-privy",
    id: "marca-privy",
    category: "Diseño",
    title: { es: "Marca privy", en: "Privy mark" },
    definition: { es: "Marca pequeña —símbolo, letra o leyenda breve— grabada en el cuño, distinta de la marca de ceca y de la fecha, para señalar una ocasión o una variedad. En el 1 dólar de 1776–2026 de esta colección no se ve la privy JULY 4th; esa ausencia lo separa del tipo que sí la lleva. Va en el troquel: no es un resello aplicado después de la acuñación.", en: "A small mark — a symbol, letter, or short legend — engraved in the die, distinct from the mint mark and the date, to note an occasion or a variety. This collection’s 1776–2026 $1 does not show the JULY 4th privy; that absence sets it apart from the type that carries one. It sits in the die: it is not a countermark applied after striking." },
    seeAlso: ["ceca", "resello", "emision-conmemorativa"],
  },
  {
    slug: "macuquina-cob",
    id: "macuquina-cob",
    category: "Producción",
    title: { es: "Macuquina (cob)", en: "Cobs" },
    definition: { es: "Moneda tosca de oro o plata acuñada a martillo: el metal se vertía en moldes, se adelgazaba a golpes, se cortaba con cizallas y se estampaba entre dos troqueles. En las cecas coloniales del Nuevo Reino de Granada llevan marca N.R.; las de 1 y 2 escudos de 1621 son las primeras de oro de América. La misma técnica se usó en la Península: el 2 escudos de Sevilla de Felipe II de esta colección es oro a martillo, con cospel irregular, no una pieza de Indias.", en: "A crude gold or silver coin hammer-struck from metal poured into moulds, thinned by hammer, cut with shears, and stamped between two dies. At the colonial mints of the New Kingdom of Granada they carry mintmark N.R.; the 1621 1- and 2-escudo pieces are the first gold coins of the Americas. The same technique was used on the peninsula: this collection’s Philip II Seville 2 escudos is hammered gold on an irregular planchet, not an Indies piece." },
    seeAlso: ["cospel", "cordoncillo", "tejuelo"],
  },
  {
    slug: "marcas-de-ajuste",
    id: "marcas-de-ajuste",
    category: "Producción",
    title: { es: "Marcas de ajuste", en: "Adjustment Marks" },
    definition: { es: "Rayas o limaduras hechas en un cospel antes de la acuñación para reducir su peso al patrón legal establecido.", en: "File marks made on a coin planchet before striking, used to bring its weight down to the legally prescribed standard." },
    seeAlso: ["cospel", "ensayador"],
  },
  {
    slug: "marcas-de-bolsa",
    id: "marcas-de-bolsa",
    category: "Conservación",
    title: { es: "Marcas de bolsa", en: "Bag Marks" },
    definition: { es: "Pequeñas mellas y rayones superficiales que adquieren las monedas sin circular al chocar entre sí dentro de las bolsas de tela usadas en la ceca.", en: "Minor dings and surface nicks acquired by uncirculated coins as they clash against each other inside cloth transit bags at the mint." },
    seeAlso: ["abrasiones"],
  },
  {
    slug: "marcas-de-funda-de-album",
    id: "marcas-de-funda-de-album",
    category: "Conservación",
    title: { es: "Marcas de funda de álbum", en: "Album Slide Marks" },
    definition: { es: "Líneas, con frecuencia paralelas, causadas en la superficie de una moneda por la fricción de una funda plástica dentro de un álbum de almacenamiento.", en: "Lines, frequently parallel, imparted to a coin's surface by the friction of a plastic slide inside a storage album." },
    seeAlso: ["pvc"],
  },
  {
    slug: "medalla",
    id: "medalla",
    category: "Coleccionismo",
    title: { es: "Medalla", en: "Medal" },
    definition: { es: "Pieza metálica acuñada sin valor facial, para conmemorar un hecho o una institución, distinta de la moneda de curso legal. La medalla de la ceca de Filadelfia fechada 1836 —primera acuñación a vapor, Julian MT-21— no tiene denominación ni cápsula. La exonumia la agrupa con fichas y vales.", en: "A struck metal piece with no face value, made to mark an event or an institution, distinct from a legal-tender coin. The Philadelphia Mint medal dated 1836 — First Steam Coinage, Julian MT-21 — has no denomination and no holder. Exonumia groups it with tokens and scrip." },
    seeAlso: ["exonumia", "reacunacion", "curso-legal"],
  },
  {
    slug: "mariposa",
    id: "mariposa",
    category: "Producción",
    title: { es: "Mariposa", en: "Butterfly cut" },
    definition: { es: "Error de corte: al contorno del billete le sobra un fragmento de papel en forma de ala. En la notafilia colombiana Hernández llama a esa pieza billete mariposa; no es un espécimen ni una prueba.", en: "A cutting error: a wing-shaped scrap of paper remains attached to the note’s edge. In Colombian notaphily Hernández calls that piece a butterfly note (mariposa); it is neither a specimen nor a proof." },
    seeAlso: ["error-de-impresion", "error-de-corte", "specimen", "prueba-ensayo", "hernandez"],
  },
  {
    slug: "foxing",
    id: "foxing",
    category: "Conservación",
    title: { es: "Manchas de óxido (foxing)", en: "Foxing" },
    definition: { es: "Manchas pardas de envejecimiento en el papel moneda, causadas por humedad, moho o la oxidación de partículas de hierro en la pasta. Bajan el grado aunque el resto del billete esté limpio.", en: "Brownish age spots on paper money caused by humidity, mold, or the oxidation of iron particles in the pulp. They lower the grade even when the rest of the note is otherwise clean." },
    seeAlso: ["billete-sin-circular", "epq-calidad-de-papel-excepcional", "libre-de-acido"],
  },
  {
    slug: "microimpresion",
    id: "microimpresion",
    category: "Diseño",
    title: { es: "Microimpresión", en: "Microprinting" },
    definition: { es: "Texto impreso a tamaño extremadamente pequeño, legible solo con lupa, usado como medida anti-falsificación.", en: "Text printed at extremely small scale, legible only under magnification, used as an anti-counterfeiting measure." },
    seeAlso: ["lupa", "imagen-latente"],
  },
  {
    slug: "moneda-prueba-giori",
    id: "moneda-prueba-giori",
    category: "Producción",
    title: { es: "Moneda de prueba Giori", en: "Giori test note" },
    definition: { es: "Billete de ensayo o demostración producido en prensas de intaglio multicolor asociadas a Organisation Giori / Koenig & Bauer (KBA-Giori), usado para probar planchas, tintas y mecánica —no es un Pick de circulación. Coleccionistas y el catálogo Rollins los llaman test notes. El ejemplar uniface del Lincoln Memorial de esta colección, hacia los años 1970, sin serial, es de ese tipo.", en: "A trial or demonstration note produced on multi-colour intaglio presses linked to Organisation Giori / Koenig & Bauer (KBA-Giori), used to test plates, inks, and mechanics — not a circulating Pick. Collectors and the Rollins catalogue call them test notes. This collection’s uniface Lincoln Memorial example, ca. 1970s, with no serial, is of that type." },
    seeAlso: ["prueba-ensayo", "uniface", "bep", "intaglio", "specimen"],
  },
  {
    slug: "monedas-antiguas",
    id: "monedas-antiguas",
    category: "Coleccionismo",
    title: { es: "Monedas antiguas", en: "Ancients" },
    definition: { es: "Clasificación general para las monedas históricas del mundo acuñadas desde aproximadamente el año 600 a. C. hasta el fin de la Antigüedad, hacia el 450 d. C.", en: "A general classification for historical world coins struck from approximately 600 B.C. through the fall of antiquity around 450 A.D." },
    seeAlso: [],
  },
  {
    slug: "mpc",
    id: "mpc",
    category: "Emisión",
    title: { es: "MPC (certificado de pago militar)", en: "MPC (Military Payment Certificate)" },
    metaDescription: {
      es: "El MPC es papel militar de Estados Unidos (1946–1973) para pagar tropas en ultramar. No era curso legal; un C-Day anulaba la serie.",
      en: "MPC is U.S. military paper (1946–1973) used to pay troops overseas. It was not legal tender; a secret C-Day voided the series.",
    },
    definition: { es: "Papel en dólares emitido por las fuerzas armadas de Estados Unidos entre 1946 y 1973 para pagar al personal en bases de ultramar. No era curso legal; un C-Day secreto invalidaba la serie vigente. En Vietnam circularon las series 641, 661, 681 y 692.", en: "Dollar-denominated paper issued by the U.S. armed forces from 1946 to 1973 to pay personnel on overseas bases. It was not legal tender; a secret C-Day voided the current series. In Vietnam the circulating series were 641, 661, 681, and 692." },
    seeAlso: ["c-day", "desmonetizado", "schwan", "plancheta", "offset", "dinero-mickey-mouse"],
  },
  {
    slug: "nature-print",
    id: "nature-print",
    category: "Producción",
    title: { es: "Nature print", en: "Nature print" },
    definition: { es: "Técnica de grabado que reproduce la textura real de una hoja u otro objeto orgánico presionado contra la plancha. Benjamin Franklin y, más tarde, Hall and Sellers la usaron en el papel colonial y en el Continental Currency como medida anti-falsificación difícil de replicar a mano; el reverso del 5 dólares continental de 1779 de esta colección lleva una nature print de hoja.", en: "An engraving technique that reproduces the actual texture of a leaf or other organic object pressed into the plate. Benjamin Franklin and, later, Hall and Sellers used it on colonial paper and on Continental Currency as an anti-counterfeiting device that was hard to replicate by hand; the back of this collection’s 1779 Continental $5 carries a leaf nature print." },
    seeAlso: ["calcografia", "intaglio", "letras-de-credito"],
  },
  {
    slug: "notafilia",
    id: "notafilia",
    category: "Disciplina",
    title: { es: "Notafilia", en: "Notaphily" },
    metaDescription: {
      es: "La notafilia estudia y colecciona el papel moneda: billetes, bonos y documentos afines. Es una rama de la numismática, no un sinónimo de ella.",
      en: "Notaphily is the study and collecting of paper money: banknotes, bonds, and related paper. It is a branch of numismatics, not a synonym for it.",
    },
    definition: { es: "Rama de la numismática enfocada específicamente en el coleccionismo de billetes de papel moneda.", en: "The branch of numismatics focused specifically on collecting paper banknotes." },
    seeAlso: ["numismatica"],
  },
  {
    slug: "ngc",
    id: "ngc",
    category: "Conservación",
    title: { es: "NGC", en: "NGC" },
    definition: { es: "Numismatic Guaranty Company: casa de certificación sobre todo de monedas, que encapsula y asigna un grado Sheldon o una designación Details. El buscador de Notofilia agrupa PMG, PCGS y NGC; el ducado de Utrecht de 1761 lleva certificado NGC 4685927-012.", en: "Numismatic Guaranty Company: a grading service mainly for coins, which slabs pieces and assigns a Sheldon grade or a Details designation. Notofilia’s search groups PMG, PCGS, and NGC; the 1761 Utrecht ducat holds NGC certificate 4685927-012." },
    seeAlso: ["pmg-pcgs", "encapsulado", "details-ngc", "escala-sheldon"],
  },
  {
    slug: "numero-de-plancha",
    id: "numero-de-plancha",
    category: "Producción",
    title: { es: "Número de plancha", en: "Plate number" },
    definition: {
      es: "Número —y, en el papel federal estadounidense, a menudo una letra de control— que identifica la plancha de impresión del anverso o del reverso. Sirve para distinguir variedades y, en las mulas, combina planchas que no debían ir juntas.",
      en: "A number — and, on United States federal paper, often a check letter — that identifies the face or back printing plate. It distinguishes varieties and, on mules, pairs plates that were not meant to run together.",
    },
    seeAlso: ["billete-mula", "numeracion", "bep", "firma"],
  },
  {
    slug: "numeracion",
    id: "numeracion",
    category: "Diseño",
    title: { es: "Numeración", en: "Serial numbering" },
    definition: { es: "Los dígitos únicos —a veces con prefijo de letras— estampados en un billete para su control e identificación individual.", en: "The unique digits — sometimes with a letter prefix — stamped on a note for individual tracking and identification." },
    seeAlso: ["serie", "numeracion-especial", "numero-de-plancha"],
  },
  {
    slug: "numeracion-baja",
    id: "numeracion-baja",
    category: "Coleccionismo",
    title: { es: "Numeración baja", en: "Low serial number" },
    definition: { es: "Numeración especialmente buscada por estar por debajo de 100 o de 1.000 —por ejemplo 0000007—. Los primeros números de una serie suelen alcanzar primas altas.", en: "A highly sought serial generally under 100 or 1,000 — for example 0000007. The first numbers of a series often command a strong premium." },
    seeAlso: ["numeracion-especial", "numeracion"],
  },
  {
    slug: "numeracion-binaria",
    id: "numeracion-binaria",
    category: "Coleccionismo",
    title: { es: "Numeración binaria", en: "Binary serial" },
    definition: { es: "Número de serie formado solo por ceros y unos. El 2.000 pesos de 2008 de esta colección lleva el serial 10000001: binario y capicúa a la vez.", en: "A serial number made only of zeros and ones. This collection’s 2008 2,000-peso note is serial 10000001: both binary and a radar palindrome." },
    seeAlso: ["numeracion-especial", "numeracion-radar", "numeracion"],
  },
  {
    slug: "numeracion-radar",
    id: "numeracion-radar",
    category: "Coleccionismo",
    title: { es: "Numeración capicúa (radar)", en: "Radar / palindrome note" },
    definition: { es: "Billete cuyo número de serie se lee igual de izquierda a derecha que de derecha a izquierda —un capicúa—, por ejemplo A4567654A. El 2.000 pesos de 19 de agosto de 2009 de esta colección lleva el serial 70200207: capicúa, no binario. El 1.000 pesos de 18 de agosto de 2009 lleva el 78400487, también capicúa y no binario.", en: "A banknote whose serial number reads the same forwards and backwards — a palindrome — for example A4567654A. This collection’s 19 August 2009 2,000-peso note is serial 70200207: a radar, not a binary. The 18 August 2009 1,000-peso note is 78400487, also a radar and not binary." },
    seeAlso: ["numeracion-especial"],
  },
  {
    slug: "numeracion-repetidor",
    id: "numeracion-repetidor",
    category: "Coleccionismo",
    title: { es: "Numeración repetidor", en: "Repeater serial" },
    definition: { es: "Número de serie en el que un bloque corto se repite —por ejemplo 12121212 o 12312312— o se duplica en dos mitades (12341234). Es una clase de numeración especial, distinta del capicúa y de la escalera.", en: "A serial number in which a short block repeats — for example 12121212 or 12312312 — or a two-block repeat (12341234). It is a fancy-serial class, distinct from a radar and from a ladder." },
    seeAlso: ["numeracion-especial", "numeracion-radar", "numeracion-escalera"],
  },
  {
    slug: "numeracion-escalera",
    id: "numeracion-escalera",
    category: "Coleccionismo",
    title: { es: "Numeración escalera", en: "Ladder note" },
    definition: { es: "Numeración con dígitos perfectamente consecutivos, ascendentes o descendentes —por ejemplo 1234567 o 8765432—.", en: "A serial number with perfectly sequential digits, either ascending or descending — for example 1234567 or 8765432." },
    seeAlso: ["numeracion-especial"],
  },
  {
    slug: "numeracion-especial",
    id: "numeracion-especial",
    category: "Coleccionismo",
    title: { es: "Numeración especial", en: "Fancy serial number" },
    metaDescription: {
      es: "La numeración especial es un serial con patrón: capicúa, binario, sólido, bajo, repetidor o escalera. El número identifica la pieza.",
      en: "A fancy serial is a patterned number: radar, binary, solid, low, repeater, or ladder. The number still identifies one physical note.",
    },
    definition: { es: "Numeración de serie codiciada por su patrón visual: capicúas, binarios, sólidos, números bajos, repetidores o escaleras.", en: "A highly collectible serial-number pattern: radars (palindromes), binaries, solids, low numbers, repeaters, or ladders." },
    seeAlso: ["numeracion", "numeracion-radar", "numeracion-binaria", "numeracion-solida", "numeracion-escalera", "numeracion-baja", "numeracion-repetidor"],
  },
  {
    slug: "numeracion-solida",
    id: "numeracion-solida",
    category: "Coleccionismo",
    title: { es: "Numeración sólida", en: "Solid serial" },
    definition: { es: "Número de serie formado por un solo dígito repetido —por ejemplo 8888888—.", en: "A serial number made entirely of the same repeating digit — for example 8888888." },
    seeAlso: ["numeracion-especial"],
  },
  {
    slug: "numismatica",
    id: "numismatica",
    category: "Disciplina",
    title: { es: "Numismática", en: "Numismatics" },
    metaDescription: {
      es: "La numismática estudia monedas, billetes y medallas: su historia, su arte y su lugar en una colección. Incluye la notafilia.",
      en: "Numismatics studies coins, banknotes, and medals: their history, art, and place in a collection. Notaphily sits inside it.",
    },
    definition: { es: "Disciplina que estudia monedas, billetes y medallas desde su historia, arte y valor de colección.", en: "The discipline that studies coins, banknotes, and medals — their history, artistry, and collector value." },
    seeAlso: ["notafilia"],
  },
  {
    slug: "orla",
    id: "orla",
    category: "Diseño",
    title: { es: "Orla", en: "Border / frame" },
    definition: { es: "El marco decorativo, generalmente de líneas geométricas finas, que bordea el diseño de un billete.", en: "The decorative frame — usually fine geometric linework — that borders a banknote's design." },
    seeAlso: ["guilloche"],
  },
  {
    slug: "papel-moneda-fraccionario",
    id: "papel-moneda-fraccionario",
    category: "Emisión",
    title: { es: "Papel moneda fraccionario", en: "Fractional Currency" },
    definition: { es: "Papel moneda emitido en denominaciones inferiores a la unidad monetaria básica de un país, como centavos.", en: "Paper currency issued in denominations valued at less than one basic unit of the national monetary standard, such as cents." },
    seeAlso: ["demand-note", "united-states-note", "friedberg"],
  },
  {
    slug: "patina",
    id: "patina",
    category: "Conservación",
    title: { es: "Pátina", en: "Toning" },
    definition: { es: "Coloración natural que se forma en la superficie de una moneda con el tiempo, debido a reacciones químicas con el aire y los materiales de almacenamiento.", en: "Natural coloration that forms on a coin's surface over time due to chemical reactions with air and storage materials." },
    seeAlso: ["pvc"],
  },
  {
    slug: "peso",
    id: "peso",
    category: "Monedas y divisas",
    title: { es: "Peso", en: "Peso" },
    definition: { es: "Unidad monetaria histórica que significa \"peso\" (del latín pensum) y da nombre a ocho monedas nacionales vigentes, cada una con su código ISO: peso argentino (ARS), chileno (CLP), colombiano (COP), cubano (CUP), dominicano (DOP), mexicano (MXN), filipino o piso (PHP) y uruguayo (UYU). En Colombia el papel del Banco de la República se llamó peso oro de 1923 a 1993, para señalar su convertibilidad —perdida en 1931—; desde 1993 volvió a ser, simplemente, el peso.", en: "A historic monetary unit meaning \"weight\" (from the Latin pensum) that names eight national currencies still in circulation, each with its ISO code: the Argentine (ARS), Chilean (CLP), Colombian (COP), Cuban (CUP), Dominican (DOP), Mexican (MXN), Philippine piso (PHP), and Uruguayan (UYU) pesos. In Colombia Banco de la República paper was called peso oro from 1923 to 1993, to signal convertibility — lost in 1931; from 1993 the name returned to simply the peso." },
    seeAlso: ["real", "billete-provisional", "peso-oro", "dolar"],
  },
  {
    slug: "peso-oro",
    id: "peso-oro",
    category: "Monedas y divisas",
    title: { es: "Peso oro", en: "Peso oro" },
    definition: { es: "Nombre del papel del Banco de la República de 1923 a 1993, para señalar su convertibilidad en oro —perdida en 1931—. Las fichas de peso oro de esta colección llevan esa leyenda, entre ellas el 500 pesos oro de 1977; desde 1993 el nombre volvió a ser, simplemente, el peso.", en: "The name of Banco de la República paper from 1923 to 1993, signalling gold convertibility — lost in 1931. This collection’s peso oro records carry that legend, among them the 1977 500 pesos oro; from 1993 the name returned to simply the peso." },
    seeAlso: ["peso", "curso-legal", "desmonetizado"],
  },
  {
    slug: "pick",
    id: "pick-number",
    category: "Coleccionismo",
    title: { es: "Pick number", en: "Pick number" },
    metaDescription: {
      es: "El número Pick identifica un tipo de billete en el Standard Catalog of World Paper Money. No sustituye al serial de una pieza.",
      en: "A Pick number identifies a banknote type in the Standard Catalog of World Paper Money. It does not replace a piece’s serial.",
    },
    definition: { es: "Número de referencia estándar asignado a cada billete en el Standard Catalog of World Paper Money, usado universalmente por coleccionistas para identificar variantes.", en: "The standard reference number assigned to each note in the Standard Catalog of World Paper Money, used universally by collectors to identify variants." },
    seeAlso: ["friedberg", "schwan", "banknote-book", "haxby", "criswell", "gonzalez-white", "hernandez"],
  },
  {
    slug: "planchuela",
    id: "planchuela",
    category: "Producción",
    title: { es: "Planchuela", en: "Planchet" },
    definition: { es: "Disco metálico en bruto, con el reborde ya formado, que se introduce en la prensa acuñadora para recibir el diseño.", en: "The blank metal disk, prepared with upset rims, that is loaded into a coining press to be struck with a design." },
    seeAlso: ["cospel", "plancheta"],
  },
  {
    slug: "plancheta",
    id: "plancheta",
    category: "Producción",
    title: { es: "Plancheta", en: "Planchette" },
    definition: { es: "Disco o confeti de color incrustado en la pasta del papel como elemento de seguridad, visible a simple vista o bajo luz. Los certificados de pago militar de Vietnam llevan planchetas de color; no es la planchuela ni el cospel de una moneda.", en: "A coloured disc or confetti embedded in the paper pulp as a security feature, visible in ordinary or ultraviolet light. Vietnam military payment certificates carry coloured planchettes; it is not a coin planchet or blank." },
    seeAlso: ["sustrato", "offset", "mpc", "planchuela"],
  },
  {
    slug: "pliegue-de-fabrica",
    id: "pliegue-de-fabrica",
    category: "Producción",
    title: { es: "Pliegue de fábrica", en: "As-made Crease" },
    definition: { es: "Doblez o arruga en el papel producida durante la fabricación del billete, y no por su circulación o uso posterior.", en: "A paper fold or wrinkle created during a banknote's manufacturing, rather than from later circulation or handling." },
    seeAlso: ["pliegue-y-doblez", "maculatura"],
  },
  {
    slug: "pliegue-y-doblez",
    id: "pliegue-y-doblez",
    category: "Conservación",
    title: { es: "Pliegue y doblez", en: "Fold vs. crease" },
    definition: { es: "Distinción de grado: un pliegue dobla el papel sin romper las fibras; un doblez aplasta el papel y deja una línea permanente que baja el grado. Un billete SC / UNC no admite ni uno ni otro.", en: "A grading distinction: a fold bends the paper without breaking the fibers; a crease crushes the paper and leaves a permanent line that lowers the grade. An uncirculated note admits neither." },
    seeAlso: ["billete-sin-circular", "pliegue-de-fabrica"],
  },
  {
    slug: "pinchazos-de-fajo",
    id: "pinchazos-de-fajo",
    category: "Conservación",
    title: { es: "Pinchazos de fajo", en: "Pinholes" },
    definition: {
      es: "Agujeros diminutos dejados por alfileres o grapas al reunir billetes en fajos en caja o en banco. Son daño de manipulación, no un error de imprenta; en grados altos suelen bajar la nota o impedir el EPQ o el PPQ.",
      en: "Tiny holes left by pins or staples when notes were bundled in a teller’s strap. They are handling damage, not a printing error; on high grades they usually lower the mark or cost EPQ or PPQ.",
    },
    seeAlso: ["faja", "epq-calidad-de-papel-excepcional", "ppq", "billete-sin-circular", "abrasiones"],
  },
  {
    slug: "pmg-pcgs",
    id: "pmg-pcgs",
    category: "Conservación",
    title: { es: "PMG / PCGS", en: "PMG / PCGS" },
    metaDescription: {
      es: "PMG y PCGS Banknote encapsulan billetes y asignan un grado de 1 a 70, alineado con la escala Sheldon. Para monedas, ver NGC.",
      en: "PMG and PCGS Banknote slab notes and assign a grade from 1 to 70, aligned with the Sheldon scale. For coins, see NGC.",
    },
    definition: { es: "Las dos casas de certificación de papel moneda más usadas: Paper Money Guaranty (PMG) y PCGS Banknote. Encapsulan el billete y le asignan un grado numérico de 1 a 70, alineado con la escala Sheldon. Para monedas, ver NGC.", en: "The two leading third-party paper-money grading services: Paper Money Guaranty (PMG) and PCGS Banknote. They encapsulate the note and assign a numerical grade from 1 to 70, aligned with the Sheldon scale. For coins, see NGC." },
    seeAlso: ["escala-sheldon", "epq-calidad-de-papel-excepcional", "ppq", "billete-sin-circular", "ngc", "encapsulado"],
  },
  {
    slug: "poliester-mylar",
    id: "poliester-mylar",
    category: "Conservación",
    title: { es: "Poliéster / Mylar", en: "Polyester / Mylar" },
    definition: {
      es: "Película de poliéster químicamente inerte, de calidad de archivo, usada en fundas para guardar y manipular billetes. Mylar es el nombre comercial más extendido de esa película: no cede plastificantes y el papel no se pega a la funda. Es el material de la funda; el sustrato de un billete de polímero es otro plástico, el polipropileno.",
      en: "A chemically inert, archival-quality polyester film used in sleeves for storing and handling banknotes. Mylar is the best-known trade name for that film: it does not leach plasticizers, and the paper does not stick to the sleeve. It is the sleeve material; the substrate of a polymer banknote is another plastic, polypropylene.",
    },
    seeAlso: ["pvc", "libre-de-acido", "polimero", "encapsulado"],
  },
  {
    slug: "polimero",
    id: "polimero",
    category: "Producción",
    title: { es: "Polímero", en: "Polymer" },
    definition: { es: "Sustrato plástico —comúnmente polipropileno biaxialmente orientado— usado en billetes por su durabilidad y resistencia a la falsificación.", en: "A plastic substrate — commonly biaxially oriented polypropylene — used in banknotes for its durability and counterfeit resistance." },
    seeAlso: ["sustrato", "tyvek", "guardian", "ventana-transparente", "poliester-mylar"],
  },
  {
    slug: "procedencia",
    id: "procedencia",
    category: "Coleccionismo",
    title: { es: "Procedencia", en: "Provenance" },
    definition: {
      es: "Historia documentada de quién ha poseído una pieza: colección, tesoro o casa de subastas, y con qué comprobantes. Una cadena clara de propiedad sostiene la autenticación; si el ejemplar perteneció a una colección o un hallazgo conocidos, esa historia forma parte de cómo el mercado lo lee.",
      en: "The documented history of who has owned a piece: which collection, hoard, or auction house, and on what evidence. A clear chain of ownership supports authentication; when the example belonged to a known collection or find, that history is part of how the market reads it.",
    },
    seeAlso: [],
  },
  {
    slug: "prueba-ensayo",
    id: "prueba-ensayo",
    category: "Producción",
    title: { es: "Prueba / ensayo", en: "Proof / essay" },
    definition: { es: "Impresión preliminar, sin curso legal, usada para evaluar un diseño, tinta o papel antes de aprobar la tirada definitiva. El ensayo suele ser una propuesta de diseño; la prueba, un test de plancha o color. Hernández anota que las pruebas no llevan ceros y a menudo son unifaces, a diferencia del espécimen.", en: "A preliminary, non-legal-tender print used to evaluate a design, ink, or paper before the final run is approved. An essay is typically a design proposal; a proof tests a plate or color. Hernández notes that proofs do not carry zeros and are often uniface, unlike a specimen." },
    seeAlso: ["specimen", "intaglio", "mariposa", "uniface", "moneda-prueba-giori", "reacunacion", "tirada"],
  },
  {
    slug: "ppq",
    id: "ppq",
    category: "Conservación",
    title: { es: "PPQ (Premium Paper Quality)", en: "PPQ (Premium Paper Quality)" },
    definition: {
      es: "Designación de PCGS Banknote para papel original que no ha sido lavado, planchado ni alterado cosméticamente. Es el análogo del EPQ de PMG; no sube el número Sheldon por sí sola.",
      en: "A PCGS Banknote designation for original paper that has not been washed, pressed, or cosmetically altered. It is the counterpart of PMG’s EPQ; it does not raise the Sheldon number by itself.",
    },
    seeAlso: ["epq-calidad-de-papel-excepcional", "pmg-pcgs", "billete-alterado", "billete-sin-circular", "pinchazos-de-fajo"],
  },
  {
    slug: "pvc",
    id: "pvc",
    category: "Conservación",
    title: { es: "PVC (policloruro de vinilo)", en: "PVC (polyvinyl chloride)" },
    definition: {
      es: "Plástico flexible —policloruro de vinilo, también llamado cloruro de polivinilo— de muchas fundas y álbumes baratos. Para ablandarse lleva plastificantes que, con el tiempo y con cambios de temperatura y humedad, exudan: dejan un residuo verdoso y ácido sobre las monedas y degradan la tinta y el papel de los billetes.",
      en: "A flexible plastic — polyvinyl chloride — used in many inexpensive sleeves and albums. To stay soft it carries plasticizers that, over time and with swings of temperature and humidity, exude: they leave a green, acidic residue on coins and degrade the ink and paper of banknotes.",
    },
    seeAlso: ["poliester-mylar", "libre-de-acido", "marcas-de-funda-de-album", "patina"],
  },
  {
    slug: "quetzal",
    id: "quetzal",
    category: "Monedas y divisas",
    title: { es: "Quetzal", en: "Quetzal" },
    definition: { es: "Unidad monetaria de Guatemala, llamada así por el ave nacional del país.", en: "The monetary unit of Guatemala, named after the country's national bird." },
    seeAlso: [],
  },
  {
    slug: "reacunacion",
    id: "reacunacion",
    category: "Producción",
    title: { es: "Reacuñación", en: "Restrike" },
    definition: { es: "Acuñación posterior de un tipo ya emitido, con los cuños originales o con cuños copiados, a menudo en otro metal o con otra superficie. La medalla de la primera acuñación a vapor, fechada 1836 y catalogada Julian MT-21, se registra aquí como reacuñación en bronce amarillo (PCGS 783671); esa atribución queda provisional. No es una prueba ni un ensayo.", en: "A later striking of a type already issued, from the original dies or from copy dies, often in another metal or with another surface. The First Steam Coinage medal, dated 1836 and catalogued Julian MT-21, is recorded here as a yellow-bronze restrike (PCGS 783671); that attribution stays provisional. It is not a proof or an essay." },
    seeAlso: ["medalla", "prueba-ensayo", "encapsulado"],
  },
  {
    slug: "real",
    id: "real",
    category: "Monedas y divisas",
    title: { es: "Real", en: "Real" },
    definition: { es: "Antigua unidad monetaria del Imperio Español, subdivisión del peso durante buena parte del período colonial.", en: "An old monetary unit of the Spanish Empire, a subdivision of the peso through much of the colonial period." },
    seeAlso: ["peso"],
  },
  {
    slug: "recocido",
    id: "recocido",
    category: "Producción",
    title: { es: "Recocido", en: "Annealing" },
    definition: { es: "Proceso de calentamiento y enfriamiento controlado aplicado a un troquel o a una planchuela para suavizar la estructura del metal antes de la preparación del troquel o la acuñación.", en: "The controlled heating-and-cooling process applied to a coin die or planchet to soften the metal's structure before die preparation or striking." },
    seeAlso: ["planchuela"],
  },
  {
    slug: "registro-perfecto",
    id: "registro-perfecto",
    category: "Diseño",
    title: { es: "Registro perfecto", en: "See-through register" },
    definition: { es: "Diseño de seguridad en el que elementos impresos en ambas caras del billete se alinean exactamente al mirarlo a contraluz.", en: "A security design in which elements printed on both sides of the note align exactly when held up to light." },
    seeAlso: ["filigrana"],
  },
  {
    slug: "remainder",
    id: "remainder",
    category: "Coleccionismo",
    title: { es: "Remainder (billete sin firmar)", en: "Remainder" },
    definition: { es: "Ejemplar impreso que nunca circuló: suele faltarle una o ambas firmas manuscritas, el año completo de la fecha o el número de serie. Distinto del espécimen y de la prueba; en bancos obsoletos estadounidenses (Haxby) es el estado más frecuente.", en: "A printed note that never circulated: it is typically missing one or both manuscript signatures, the completed year, or the serial. Distinct from a specimen and from a proof; on United States obsolete notes (Haxby) it is the state most often seen." },
    seeAlso: ["billete-de-banco-obsoleto", "specimen", "prueba-ensayo", "haxby"],
  },
  {
    slug: "resello",
    id: "resello",
    category: "Emisión",
    title: { es: "Resello", en: "Countermark" },
    definition: { es: "Marca oficial aplicada sobre un billete o moneda existente para revalidarlo bajo una nueva autoridad. En julio de 1923 el Banco de la República reselló certificados de oro de Medellín; en la Guerra de los Mil Días la Junta de Emisión puso el sello del Banco Nacional sobre papel de bancos privados.", en: "An official mark applied over an existing note or coin to revalidate it under a new authority. In July 1923 the Banco de la República overstamped Medellín gold certificates; in the Thousand Days’ War the Issue Board put the Banco Nacional’s seal on private-bank paper." },
    seeAlso: ["sobresello", "billete-provisional", "handstamp", "marca-privy"],
  },
  {
    slug: "retrato",
    id: "retrato",
    category: "Diseño",
    title: { es: "Retrato", en: "Portrait" },
    definition: { es: "Representación grabada del rostro de una figura histórica o gobernante, elemento central en la mayoría de los billetes.", en: "An engraved likeness of a historical figure or ruler, the central element on most banknotes." },
    seeAlso: ["vineta"],
  },
  {
    slug: "reverso",
    id: "reverso",
    category: "Diseño",
    title: { es: "Reverso", en: "Reverse" },
    definition: { es: "La cara posterior de un billete, que suele mostrar un edificio, paisaje o escena secundaria.", en: "The back face of a banknote, typically showing a building, landscape, or secondary scene." },
    seeAlso: ["anverso"],
  },
  {
    slug: "ringgit",
    id: "ringgit",
    category: "Monedas y divisas",
    title: { es: "Ringgit", en: "Ringgit" },
    definition: { es: "Unidad monetaria de Malasia y, bajo el mismo nombre histórico, de Brunéi.", en: "The monetary unit of Malaysia and, under the same historical name, of Brunei." },
    seeAlso: [],
  },
  {
    slug: "roseton",
    id: "roseton",
    category: "Diseño",
    title: { es: "Rosetón", en: "Rosette" },
    definition: { es: "Motivo circular geométrico, a menudo con el valor numérico al centro, común en billetes de banca privada del siglo XIX.", en: "A circular geometric motif, often with the numeral value at its center, common on 19th-century private-bank notes." },
    seeAlso: ["guilloche"],
  },
  {
    slug: "scrip",
    id: "scrip",
    category: "Emisión",
    title: { es: "Scrip", en: "Scrip" },
    metaDescription: {
      es: "El scrip es papel o ficha de un comercio o una comunidad, de uso limitado y por tiempo definido. No es billete de un banco central.",
      en: "Scrip is paper or a token from a business or community, for limited use and a set time. It is not a central-bank note.",
    },
    definition: { es: "Papel o ficha sustitutiva de moneda emitida por un comercio, cámara de comercio, empleador o comunidad para un uso limitado y por tiempo definido —por ejemplo un jubileo o una emergencia local— sin ser billete de un banco central. El scrip del Golden Jubilee de Baraboo (1933) es de este tipo.", en: "Substitute paper or token currency issued by a business, chamber of commerce, employer, or community for limited, time-bound use — for example a jubilee or a local emergency — rather than by a central bank. The 1933 Baraboo Golden Jubilee scrip is of this kind." },
    seeAlso: ["billete-de-necesidad", "vale-al-portador", "exonumia"],
  },
  {
    slug: "experimental-r-s",
    id: "experimental-r-s",
    category: "Emisión",
    title: { es: "Experimental R y S", en: "R and S experimental" },
    definition: { es: "Certificado de plata estadounidense de 1 dólar, serie 1935 A, con una R o una S roja abajo a la derecha. La R (Fr. 1609) marca el papel corriente del ensayo de 1944; la S (Fr. 1610), el papel especial. Cada corrida ordinaria suma 1.184.000 ejemplares. No es la sobrecarga HAWAII ni el sello amarillo. Esta colección documenta el Fr. 1609, serial S71208111C, bloque S–C, y el Fr. 1610, serial S74796042C, bloque S–C.", en: "United States Series 1935A $1 Silver Certificate with a red R or a red S at lower right. R (Fr. 1609) marks the regular paper of the 1944 test; S (Fr. 1610), the special paper. Each regular run is 1,184,000 notes. It is not the HAWAII overprint or the yellow seal. This collection records Fr. 1609, serial S71208111C, S–C block, and Fr. 1610, serial S74796042C, S–C block." },
    seeAlso: ["certificado-de-plata", "sobresello", "sello-amarillo", "sobreimpresion-hawaii", "friedberg", "bep"],
  },
  {
    slug: "sello-amarillo",
    id: "sello-amarillo",
    category: "Emisión",
    title: { es: "Sello amarillo (África del Norte)", en: "Yellow seal (North Africa)" },
    definition: { es: "Certificado de plata estadounidense con sello del Tesoro en amarillo (1, 5 y 10 dólares; series 1934, 1934 A y 1935 A), emitido para el teatro del norte de África en la Segunda Guerra Mundial: si caía en manos enemigas, el Tesoro podía declararlo sin valor. Comparte la lógica de emergencia de la sobrecarga HAWAII, pero el diagnóstico es el color del sello, no una sobreimpresión. Esta colección documenta el 1 dólar Fr. 2306, serial B52497547C, bloque B–C; el 1 dólar Fr. 2306, serial C78095129C, bloque C–C; y el 10 dólares Fr. 2309★, serial ★01160539A, bloque ★–A.", en: "United States Silver Certificate with a yellow Treasury seal ($1, $5, and $10; Series 1934, 1934A, and 1935A), issued for the North Africa theater in the Second World War: if it fell into enemy hands, the Treasury could declare it worthless. It shares the emergency logic of the HAWAII overprint, but the diagnostic is seal colour, not an overprint. This collection records the $1 Fr. 2306, serial B52497547C, B–C block; the $1 Fr. 2306, serial C78095129C, C–C block; and the $10 Fr. 2309★, serial ★01160539A, ★–A block." },
    seeAlso: ["certificado-de-plata", "experimental-r-s", "sobreimpresion-hawaii", "billete-de-necesidad", "friedberg", "bep"],
  },
  {
    slug: "serie",
    id: "serie",
    category: "Coleccionismo",
    title: { es: "Serie", en: "Series" },
    definition: { es: "En notafilia, puede referirse tanto a la tirada de impresión de una fecha de emisión como al prefijo de letras de la numeración; el sentido exacto depende del contexto.", en: "In notaphily this can mean either the print run tied to an issue date or the letter prefix of the serial number; the exact sense depends on context." },
    seeAlso: ["numeracion", "tirada"],
  },
  {
    slug: "billete-sin-circular",
    id: "sin-circular-unc",
    category: "Conservación",
    title: { es: "Sin circular (SC / UNC)", en: "Uncirculated (UNC)" },
    definition: { es: "Grado de conservación más alto (SC en español, UNC en inglés): un billete sin signos de manipulación, con esquinas vivas, sin pliegues ni dobleces, y con su crispado original de imprenta.", en: "The highest condition grade: a pristine note with no signs of handling, sharp corners, no folds or creases, and its original press crispness." },
    seeAlso: ["pliegue-y-doblez", "epq-calidad-de-papel-excepcional", "pmg-pcgs", "casi-sin-circular-au", "choice-uncirculated", "gem-uncirculated", "encapsulado"],
  },
  {
    slug: "sin-circular-brillante-bu",
    id: "sin-circular-brillante-bu",
    category: "Conservación",
    title: { es: "Sin circular brillante (BU)", en: "Brilliant Uncirculated (BU)" },
    definition: { es: "Término genérico para una moneda que nunca entró en circulación y conserva íntegro su brillo original —tipo rueda de carro o espejo— sin desgaste ni deslustre.", en: "A generic term for a coin that has never entered circulation, fully retaining its original frosty cartwheel or mirror-like luster without tarnish or friction." },
    seeAlso: ["billete-sin-circular"],
  },
  {
    slug: "sobreimpresion-hawaii",
    id: "sobreimpresion-hawaii",
    category: "Emisión",
    title: { es: "Sobreimpresión HAWAII", en: "HAWAII overprint" },
    definition: { es: "Sobrecarga «HAWAII» aplicada por el BEP en 1942–1944 a certificados de plata y Federal Reserve Notes destinados al archipiélago: sello y seriales marrones, y la palabra HAWAII en el anverso y el reverso, para poder invalidarlos si las islas caían. Esta colección documenta el 1 dólar Fr. 2300 (serial S40499058C), el 5 dólares Fr. 2302 (seriales L68013147A y L69086875A), el 10 dólares Fr. 2303 (serial L45104670B) y el 20 dólares Fr. 2305 (seriales L85934593A y L86654132A). No es el sello amarillo de África del Norte.", en: "“HAWAII” overprint applied by the BEP in 1942–1944 to Silver Certificates and Federal Reserve Notes for the islands: brown seals and serials, and the word HAWAII on face and back, so the notes could be voided if the islands fell. This collection records the $1 Fr. 2300 (serial S40499058C), the $5 Fr. 2302 (serials L68013147A and L69086875A), the $10 Fr. 2303 (serial L45104670B), and the $20 Fr. 2305 (serials L85934593A and L86654132A). It is not the North Africa yellow seal." },
    seeAlso: ["sobresello", "certificado-de-plata", "billete-reserva-federal", "sello-amarillo", "billete-de-necesidad", "friedberg", "bep"],
  },
  {
    slug: "sobresello",
    id: "sobresello",
    category: "Emisión",
    title: { es: "Sobresello", en: "Overprint" },
    definition: { es: "Texto o sello adicional impreso sobre un billete o documento ya existente para modificar su valor, vigencia o jurisdicción.", en: "Additional text or stamp printed over an already-existing note or document to alter its value, validity, or jurisdiction." },
    seeAlso: ["resello", "handstamp", "sobreimpresion-hawaii"],
  },
  {
    slug: "spark",
    id: "spark",
    category: "Diseño",
    title: { es: "SPARK", en: "SPARK" },
    definition: { es: "Tinta de seguridad magnética ópticamente variable de SICPA: al inclinar el billete cambia de color y muestra un efecto de movimiento. En el 20.000 pesos de 2017 de esta colección el anón (chirimoya) del anverso es un motivo SPARK.", en: "SICPA’s optically variable magnetic security ink: tilting the note shifts colour and shows a motion effect. On this collection’s 2017 20,000-peso note the sugar-apple (anón) on the face is a SPARK motif." },
    seeAlso: ["tinta-ovi", "dispositivo-opticamente-variable-ovd", "tinta-iridiscente"],
  },
  {
    slug: "superficies-alteradas",
    id: "superficies-alteradas",
    category: "Conservación",
    title: { es: "Superficies alteradas", en: "Altered Surfaces" },
    definition: { es: "Limpieza, retoque, inmersión química u otras modificaciones físicas que disimulan defectos y hacen una moneda menos deseable para los numismáticos avanzados.", en: "Cleaning, tooling, dipping, or other chemical and physical modifications that mask flaws and make a coin less desirable to advanced numismatists." },
    seeAlso: [],
  },
  {
    slug: "sustrato",
    id: "sustrato",
    category: "Producción",
    title: { es: "Sustrato", en: "Substrate" },
    definition: { es: "El material base sobre el que se imprime un billete: papel de algodón, polímero puro o una combinación híbrida de ambos.", en: "The base material a banknote is printed on: cotton paper, pure polymer, or a hybrid combination of both." },
    seeAlso: ["polimero", "sustrato-hibrido"],
  },
  {
    slug: "sustrato-hibrido",
    id: "sustrato-hibrido",
    category: "Producción",
    title: { es: "Sustrato híbrido", en: "Hybrid substrate" },
    definition: { es: "Material compuesto que combina capas de papel de algodón con elementos o ventanas de polímero, buscando la durabilidad plástica con la textura tradicional del papel.", en: "A composite material combining cotton-paper layers with polymer elements or windows, aiming for plastic durability with traditional paper feel." },
    seeAlso: ["sustrato", "polimero"],
  },
  {
    slug: "sucre",
    id: "sucre",
    category: "Monedas y divisas",
    title: { es: "Sucre", en: "Sucre" },
    definition: { es: "Unidad monetaria del Ecuador desde la ley del 22 de marzo de 1884 hasta la dolarización de 2000. Lleva el nombre del mariscal Antonio José de Sucre. El papel lo emitieron primero casas privadas; el monopolio estatal llegó en 1927.", en: "Ecuador’s monetary unit from the law of 22 March 1884 until dollarization in 2000. It is named for Marshal Antonio José de Sucre. Private houses issued the paper first; the state monopoly came in 1927." },
    seeAlso: ["dolar", "banco-emisor", "peso"],
  },
  {
    slug: "tala",
    id: "tala",
    category: "Monedas y divisas",
    title: { es: "Tala", en: "Tālā" },
    definition: { es: "Unidad monetaria de Samoa, derivada del término alemán “Thaler”.", en: "The monetary unit of Samoa, derived from the German term “Thaler.”" },
    seeAlso: [],
  },
  {
    slug: "tejuelo",
    id: "tejuelo",
    category: "Monedas y divisas",
    title: { es: "Tejuelo", en: "Tejuelo (gold button)" },
    definition: { es: "Botón o tejo de oro solidificado en un crisol, una de las formas en que se intercambiaba el metal en el Nuevo Reino de Granada antes de haber ceca. Junto con barras y oro en polvo, complicaba las transacciones hasta que Turrillo empezó a acuñar en 1621.", en: "A button or cake of gold solidified in a crucible, one of the forms in which metal was traded in the New Kingdom of Granada before a mint existed. Together with bars and gold dust, it complicated payments until Turrillo began striking in 1621." },
    seeAlso: ["macuquina-cob"],
  },
  {
    slug: "talla-dulce",
    id: "talla-dulce",
    category: "Producción",
    title: { es: "Talla dulce", en: "Steel/copper engraving" },
    definition: { es: "Técnica de grabado a mano sobre una plancha de acero o cobre, empleada para producir retratos y viñetas de gran detalle en billetes clásicos.", en: "A hand-engraving technique on a steel or copper plate, used to produce highly detailed portraits and vignettes on classic banknotes." },
    seeAlso: ["intaglio", "vineta", "calcografia"],
  },
  {
    slug: "tamano-grande",
    id: "tamano-grande",
    category: "Producción",
    title: { es: "Tamaño grande (horse blanket)", en: "Large-size (horse blanket)" },
    definition: { es: "Formato del papel federal de Estados Unidos anterior al recorte de 1929: unos 7,375 × 3,125 pulgadas, ocho billetes por pliego. El BEP y el U.S. Currency Education Program sitúan en 1929 el paso a 6,14 × 2,61 pulgadas —cerca de un 30 % menos— y a doce billetes por pliego; la serie impresa es 1928. Los coleccionistas llaman horse blanket a ese tamaño grande. El 2 dólares United States Note de 1917, Fr. 60, serial B50400302A, de esta vitrina es de tamaño grande.", en: "The United States federal format before the 1929 reduction: about 7.375 × 3.125 inches, eight notes per sheet. The BEP and the U.S. Currency Education Program place in 1929 the change to 6.14 × 2.61 inches — roughly 30 percent smaller — and to twelve notes per sheet; the printed series is 1928. Collectors call that large-size a horse blanket. This case’s Series 1917 United States Note $2, Fr. 60, serial B50400302A, is large-size." },
    seeAlso: ["united-states-note", "friedberg", "billete-de-banco-nacional"],
  },
  {
    slug: "tasado",
    id: "tasado",
    category: "Coleccionismo",
    title: { es: "Tasado", en: "Appraised" },
    definition: { es: "Ejemplar evaluado por un experto, certificado como auténtico y calificado explícitamente según los estándares establecidos de la industria.", en: "An item evaluated by an expert, certified as authentic, and explicitly graded according to established industry standards." },
    seeAlso: ["pmg-pcgs", "escala-sheldon", "encapsulado", "ngc"],
  },
  {
    slug: "tenge",
    id: "tenge",
    category: "Monedas y divisas",
    title: { es: "Tenge", en: "Tenge" },
    definition: { es: "Unidad monetaria de Kazajistán desde 1993.", en: "The monetary unit of Kazakhstan since 1993." },
    seeAlso: [],
  },
  {
    slug: "tirada",
    id: "tirada",
    category: "Emisión",
    title: { es: "Tirada / tiraje", en: "Mintage / print run" },
    definition: {
      es: "Cantidad de ejemplares acuñados o impresos de un tipo, una fecha o una ceca, según la cifra publicada por el emisor o el catálogo. No es el serial de un ejemplar ni la supervivencia; las tablas BanRep de producción anual miden denominación-año, no la tirada de un Pick concreto.",
      en: "The published number of pieces struck or printed for a type, date, or mint. It is neither a serial nor survival; BanRep’s annual production tables measure denomination-year totals, not the printage of a single Pick.",
    },
    seeAlso: ["serie", "ceca", "pick", "banco-emisor", "numeracion"],
  },
  {
    slug: "tinta-fluorescente-uv",
    id: "tinta-fluorescente-uv",
    category: "Producción",
    title: { es: "Tinta fluorescente UV", en: "UV fluorescent ink" },
    definition: { es: "Tinta invisible a simple vista que se ilumina bajo luz ultravioleta, usada para validar la autenticidad de un billete.", en: "Ink invisible in normal light that glows under ultraviolet light, used to help verify a note's authenticity." },
    seeAlso: [],
  },
  {
    slug: "tinta-iridiscente",
    id: "tinta-iridiscente",
    category: "Producción",
    title: { es: "Tinta iridiscente", en: "Iridescent / metallic ink" },
    definition: { es: "Tinta con partículas reflectantes que produce un brillo cambiante o metálico al inclinar el billete.", en: "Ink containing reflective particles that produces a shifting or metallic sheen when the note is tilted." },
    seeAlso: ["dispositivo-opticamente-variable-ovd", "tinta-ovi"],
  },
  {
    slug: "tinta-ovi",
    id: "tinta-ovi",
    category: "Producción",
    title: { es: "Tinta OVI", en: "Optically variable ink (OVI)" },
    definition: { es: "Tinta de seguridad que cambia de color según el ángulo de visión —por ejemplo, de verde a púrpura—. Es un tipo de dispositivo ópticamente variable impreso, distinto de las láminas holográficas.", en: "A security ink that changes color with the viewing angle — for example, from green to purple. It is a printed optically variable device, distinct from holographic foils." },
    seeAlso: ["dispositivo-opticamente-variable-ovd", "tinta-iridiscente", "spark", "foil"],
  },
  {
    slug: "treasury-note",
    id: "treasury-note",
    category: "Emisión",
    title: { es: "Treasury Note (Coin Note)", en: "Treasury Note / Coin Note" },
    definition: { es: "Papel del Tesoro de Estados Unidos autorizado por la Sherman Silver Purchase Act: el portador lo canjeaba en moneda —oro o plata, a elección del Tesoro—. Las series son 1890 y 1891. Friedberg les dedica el capítulo de Treasury or Coin Notes. La Educational Series de 1896 es un certificado de plata, no esta clase. En esta vitrina no hay aún un ejemplar con foto y serial.", en: "United States Treasury paper authorized by the Sherman Silver Purchase Act: the bearer redeemed it in coin — gold or silver, at the Treasury’s choice. The series are 1890 and 1891. Friedberg gives them the Treasury or Coin Notes chapter. The 1896 Educational Series is a Silver Certificate issue, not this class. This case does not yet hold an example with a photograph and serial." },
    seeAlso: ["certificado-de-plata", "friedberg", "curso-legal"],
  },
  {
    slug: "tyvek",
    id: "tyvek",
    category: "Producción",
    title: { es: "Tyvek", en: "Tyvek" },
    definition: { es: "Material sintético no tejido usado experimentalmente en algunas de las primeras emisiones de billetes de plástico en los años 1980.", en: "A synthetic non-woven material used experimentally in some of the earliest plastic banknote issues of the 1980s." },
    seeAlso: ["polimero", "guardian"],
  },
  {
    slug: "uniface",
    id: "uniface",
    category: "Diseño",
    title: { es: "Uniface (a una cara)", en: "Uniface" },
    definition: { es: "Dicho de un billete, prueba o espécimen impreso solo por una cara, con el reverso en blanco. El billete de prueba Giori del Lincoln Memorial de esta colección es uniface.", en: "Said of a note, proof, or specimen printed on only one side, with a blank reverse. This collection’s Giori Lincoln Memorial test note is uniface." },
    seeAlso: ["anverso", "reverso", "prueba-ensayo", "specimen", "moneda-prueba-giori"],
  },
  {
    slug: "united-states-note",
    id: "united-states-note",
    category: "Emisión",
    title: { es: "United States Note (Legal Tender)", en: "United States Note / Legal Tender Note" },
    definition: { es: "Papel federal de curso legal autorizado el 25 de febrero de 1862, también llamado Legal Tender Note o greenback. Sustituyó a los Demand Notes; el sello y los seriales rojos distinguen el tipo. El BEP entregó el último lote al Tesoro en 1971; desde el 21 de enero de 1971 no se ponen en circulación. Los ejemplares pendientes siguen siendo redimibles a la par. Esta vitrina ficha el 2 dólares de la serie 1917, Fr. 60 (P#188(4)), firmas Speelman–White, serial B50400302A, de tamaño grande; el 1 dólar de tamaño pequeño de la serie 1928, Fr. 1500 (P#377), firmas Woods–Woodin, serial A01772521A; el 5 dólares de la serie 1963, Fr. 1536 (P#383), firmas Granahan–Dillon, serial A26583630A; y el 5 dólares de la serie 1963 con estrella, Fr. 1536★ (P#383), firmas Granahan–Dillon, serial ★02955091A.", en: "Federal legal-tender paper authorized on 25 February 1862, also called a Legal Tender Note or greenback. It replaced Demand Notes; a red seal and red serials mark the type. The last BEP delivery to the Treasury was in 1971; none have been placed in circulation since 21 January 1971. Outstanding notes remain redeemable at face. This case records the Series 1917 $2, Fr. 60 (P#188(4)), Speelman–White signatures, serial B50400302A, a large-size note; the small-size Series 1928 $1, Fr. 1500 (P#377), Woods–Woodin signatures, serial A01772521A; the Series 1963 $5, Fr. 1536 (P#383), Granahan–Dillon signatures, serial A26583630A; and the Series 1963 $5 star, Fr. 1536★ (P#383), Granahan–Dillon signatures, serial ★02955091A." },
    seeAlso: ["demand-note", "greenback", "friedberg", "curso-legal", "tamano-grande"],
  },
  {
    slug: "vale-al-portador",
    id: "vale-al-portador",
    category: "Emisión",
    title: { es: "Vale al portador", en: "Bearer note" },
    definition: { es: "Documento que reconoce una deuda u obligación de pago a quien lo posea físicamente, sin necesidad de identificar a un titular específico.", en: "A document acknowledging a debt or payment obligation to whoever physically holds it, with no named holder required." },
    seeAlso: ["deuda-flotante", "cedula-hipotecaria", "libranza", "scrip"],
  },
  {
    slug: "ventana-transparente",
    id: "ventana-transparente",
    category: "Diseño",
    title: { es: "Ventana transparente", en: "Clear window" },
    definition: { es: "Apertura translúcida en un billete de polímero o híbrido, a menudo con una silueta o elemento grabado en relieve óptico.", en: "A translucent opening in a polymer or hybrid banknote, often bearing a silhouette or motif in optical relief." },
    seeAlso: ["sustrato", "polimero", "guardian"],
  },
  {
    slug: "vineta",
    id: "vineta",
    category: "Diseño",
    title: { es: "Viñeta", en: "Vignette" },
    definition: { es: "Ilustración grabada o impresa —un retrato, escena o motivo— que ocupa un área definida del diseño de un billete.", en: "An engraved or printed illustration — a portrait, scene, or motif — occupying a defined area of a banknote's design." },
    seeAlso: ["retrato", "talla-dulce"],
  },
  {
    slug: "yuan-renminbi",
    id: "yuan-renminbi",
    category: "Monedas y divisas",
    title: { es: "Yuan / Renminbi", en: "Yuan / Renminbi" },
    definition: { es: "El renminbi (人民币) es la moneda de la República Popular China, emitida por el Banco Popular de China desde 1948; el yuan es su unidad. Esta colección cuenta las cinco series de papel y los conmemorativos de polímero (100 yuan del milenio, 20 yuan de 2022).", en: "The renminbi (人民币) is the currency of the People’s Republic of China, issued by the People’s Bank of China from 1948; the yuan is its unit. This collection covers the five paper series and the polymer commemoratives (millennium 100-yuan, 2022 20-yuan)." },
    seeAlso: ["jiaozi", "polimero", "guardian"],
  },
];

export const glossaryTerms: GlossaryTerm[] = withEnglishSlugs(glossaryTermRecords);

const termsBySlug = new Map(glossaryTerms.map((term) => [term.slug, term]));
const termsBySlugEn = new Map(glossaryTerms.map((term) => [term.slugEn, term]));

export function glossaryTermBySlug(slug: string): GlossaryTerm | undefined {
  return termsBySlug.get(slug) ?? termsBySlugEn.get(slug);
}

export function glossarySlugForLocale(term: GlossaryTerm, locale: Locale): string {
  return locale === 'en' ? term.slugEn : term.slug;
}

export function glossaryPath(locale: Locale): string {
  return localizePath(GLOSSARY_PATH, locale);
}

/** Always the standalone-style URL, including folded slugs (redirect sources). */
export function glossaryTermPath(slug: string, locale: Locale): string {
  const term = glossaryTermBySlug(slug);
  const segment = term ? glossarySlugForLocale(term, locale) : slug;
  return `${glossaryPath(locale)}${segment}/`;
}

/** Public href: standalone page, or index hash for folded terms. */
export function glossaryTermHref(slug: string, locale: Locale): string {
  const term = glossaryTermBySlug(slug);
  const id = term?.id ?? slug;
  const key = term?.slug ?? slug;
  if (isStandaloneGlossaryTerm(key)) return glossaryTermPath(key, locale);
  return `${glossaryPath(locale)}#${id}`;
}

/** 301 target for a retired term URL. Query, not hash: CDN Location headers drop fragments. */
export function glossaryFoldedRedirectTarget(slug: string, locale: Locale): string {
  const term = glossaryTermBySlug(slug);
  const key = term?.slug ?? slug;
  if (isStandaloneGlossaryTerm(key) && term) return glossaryTermPath(term.slug, locale);
  const query = term ? glossarySlugForLocale(term, locale) : slug;
  return `${glossaryPath(locale)}?term=${encodeURIComponent(query)}`;
}

function addRedirect(out: Record<string, string>, from: string, to: string) {
  if (from === to) return;
  out[from] = to;
}

/**
 * Astro / worker `redirects` map. Hash fragments are stripped from `Location` headers,
 * so folded URLs land on `?term=<slug>`; the index then scrolls to `#<id>`.
 * English keepers move Spanish-slug EN URLs in one hop; folded EN uses the English query.
 */
export function glossaryRedirects(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const term of glossaryTerms) {
    const enPage = glossaryTermPath(term.slug, 'en');
    const enFolded = glossaryFoldedRedirectTarget(term.slug, 'en');
    const esFolded = glossaryFoldedRedirectTarget(term.slug, 'es');
    if (isStandaloneGlossaryTerm(term.slug)) {
      addRedirect(out, `/en/glossary/${term.slug}/`, enPage);
      addRedirect(out, `/en/glosario/${term.slug}/`, enPage);
      addRedirect(out, `/en/glosario/${term.slugEn}/`, enPage);
      continue;
    }
    addRedirect(out, `/glosario/${term.slug}/`, esFolded);
    addRedirect(out, `/en/glossary/${term.slug}/`, enFolded);
    addRedirect(out, `/en/glossary/${term.slugEn}/`, enFolded);
    addRedirect(out, `/en/glosario/${term.slug}/`, enFolded);
    addRedirect(out, `/en/glosario/${term.slugEn}/`, enFolded);
  }
  return out;
}

export function standaloneGlossaryTerms(): GlossaryTerm[] {
  return glossaryTerms.filter((term) => isStandaloneGlossaryTerm(term.slug));
}

export function foldedGlossaryTerms(): GlossaryTerm[] {
  return glossaryTerms.filter((term) => !isStandaloneGlossaryTerm(term.slug));
}

export function glossaryTermsForLocale(locale: Locale): GlossaryTerm[] {
  return [...glossaryTerms].sort((a, b) =>
    a.title[locale].localeCompare(b.title[locale], locale, { sensitivity: 'base' }),
  );
}

function fold(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function glossarySearchText(term: GlossaryTerm): string {
  return fold(
    [term.slug, term.id, term.title.es, term.title.en, term.definition.es, term.definition.en, term.category].join(' '),
  );
}

export const glossaryCopy = {
  es: {
    metaTitle: 'Glosario de Numismática y Notafilia · Notofilia',
    metaDescription:
      `Glosario bilingüe de ${glossaryTerms.length} términos de numismática y notafilia: monedas, billetes, diseño, producción y coleccionismo.`,
    kicker: 'Recurso para coleccionistas',
    title: 'Glosario de Numismática y Notafilia',
    lead: `${glossaryTerms.length} términos de monedas y billetes: diseño, producción, emisión, conservación y coleccionismo. ${STANDALONE_GLOSSARY_SLUGS.length} artículos tienen página propia; el resto está anclado en esta lista.`,
    searchLabel: 'Buscar en el glosario',
    searchPlaceholder: 'Ej. foxing, OVI, capicúa…',
    clearSearch: 'Borrar búsqueda',
    showingAll: (count: number) => `Mostrando los ${count} términos del glosario.`,
    filterLabel: 'Filtrar por categoría',
    all: 'Todas',
    seeAlso: 'Ver también:',
    empty: 'No encontramos términos para',
    reset: 'Ver todo el glosario',
    footnote: 'Términos marcados como sugeridos complementan el vocabulario ya usado en el catálogo con vocablos estándar del coleccionismo internacional.',
    back: '← Volver al glosario',
    examplesHeading: 'Ejemplos en la colección',
    readArticle: 'Leer el artículo',
    letterNav: 'Índice alfabético',
    breadcrumb: 'Migas de pan',
    home: 'Inicio',
    glossary: 'Glosario',
    termTitle: (name: string) => `${name} · Glosario de notafilia`,
  },
  en: {
    metaTitle: 'Glossary of Numismatics and Notaphily · Notofilia',
    metaDescription:
      `Bilingual glossary of ${glossaryTerms.length} numismatics and notaphily terms: coins, banknotes, design, production, and collecting.`,
    kicker: 'A resource for collectors',
    title: 'Glossary of Numismatics and Notaphily',
    lead: `${glossaryTerms.length} coin and banknote terms: design, production, issuing, conservation, and collecting. ${STANDALONE_GLOSSARY_SLUGS.length} articles have their own page; the rest are anchored in this list.`,
    searchLabel: 'Search the glossary',
    searchPlaceholder: 'E.g. foxing, OVI, ladder…',
    clearSearch: 'Clear search',
    showingAll: (count: number) => `Showing all ${count} glossary terms.`,
    filterLabel: 'Filter by category',
    all: 'All',
    seeAlso: 'See also:',
    empty: 'We didn’t find terms for',
    reset: 'See the full glossary',
    footnote: 'Terms marked as suggested complement the vocabulary already used in the catalog with standard words from international collecting.',
    back: '← Back to the glossary',
    examplesHeading: 'Examples in the collection',
    readArticle: 'Read the article',
    letterNav: 'Alphabetical index',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    glossary: 'Glossary',
    termTitle: (name: string) => `${name} · Notaphily glossary`,
  },
} as const;

export const glossaryTermSlugs = STANDALONE_GLOSSARY_SLUGS.map((slug) => `glosario/${slug}`);

