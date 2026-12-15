import type { CatalogSource, LocalizedText } from './catalog';
import { localizePath } from '../lib/locale-paths';

export const MEXICO_PATH = '/coleccion/mexico/';

export type MexicoChapterId = 'banco-de-mexico' | 'familia-aa' | 'abnc' | 'ultimo-peso';

export type MexicoChapter = {
  id: MexicoChapterId;
  years: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  body: LocalizedText;
};

export const mexicoChapters: MexicoChapter[] = [
  {
    id: 'banco-de-mexico',
    years: { es: '1925–1970', en: '1925–1970' },
    title: {
      es: 'Banco de México',
      en: 'Banco de México',
    },
    lead: {
      es: 'El instituto emisor fundado en 1925 concentró el papel de un peso en series fechadas grabadas en el extranjero.',
      en: 'The issuing institute founded in 1925 concentrated one-peso paper in dated series engraved abroad.',
    },
    body: {
      es: 'El Banco de México se constituyó en 1925 como banco central y único emisor autorizado. Durante décadas el billete de un peso —unidad de cuenta cotidiana— salió de planchas de la American Bank Note Company con fecha impresa, firmas de consejero, interventor y cajero, y seriales en tinta roja. Banxico documenta esas emisiones ABNC como papel ya desmonetizado. Esta vitrina sigue esa línea de un peso fechado hasta 1970; otras fichas se publicarán a medida que se documenten.',
      en: 'Banco de México was constituted in 1925 as the central bank and sole authorized issuer. For decades the one-peso note — the everyday unit of account — came from American Bank Note Company plates with a printed date, signatures of director, interventor, and cashier, and red serials. Banxico records those ABNC issues as demonetized paper. This case follows that dated one-peso line through 1970; further note pages will follow as pieces are documented.',
    },
  },
  {
    id: 'familia-aa',
    years: { es: '1936–1970', en: '1936–1970' },
    title: {
      es: 'Familia AA y el Calendario Azteca',
      en: 'Family AA and the Aztec Calendar',
    },
    lead: {
      es: 'La Piedra del Sol en el anverso y el Ángel de la Independencia en el reverso marcaron la tercera emisión.',
      en: 'The Sun Stone on the face and the Angel of Independence on the back marked the third issue.',
    },
    body: {
      es: 'El diseño de la familia AA —Piedra del Sol al centro del anverso, Columna de la Independencia al reverso— estuvo vigente, en la práctica, entre 1936 y 1970. Numista agrupa el tipo bajo N# 204355 (P# 59, 1957–1970) y distingue las letras de fecha; la del 22 de julio de 1970 es P# 59l. El anverso promete el pago al portador «a la vista… en efectivo»; el reverso, en rojo carmín, centra el monumento de 1910. No se inventa aquí una tirada del tipo ni de una sola fecha.',
      en: 'The Family AA design — Sun Stone at the centre of the face, Independence Column on the back — ran, in practice, from 1936 to 1970. Numista groups the type under N# 204355 (P# 59, 1957–1970) and letters the dates; 22 July 1970 is P# 59l. The face promises payment to bearer “on sight… in cash”; the carmine reverse centres the 1910 monument. This record invents no printage for the type or for a single date.',
    },
  },
  {
    id: 'abnc',
    years: { es: 'hasta 1970', en: 'through 1970' },
    title: {
      es: 'American Bank Note Company',
      en: 'American Bank Note Company',
    },
    lead: {
      es: 'El pie de imprenta de Nueva York cierra el capítulo extranjero del un peso mexicano fechado.',
      en: 'The New York imprint closes the foreign chapter of Mexico’s dated one-peso.',
    },
    body: {
      es: 'Banxico lista los billetes fabricados por la American Bank Note Company entre las emisiones desmonetizadas. El un peso de esta ficha lleva el pie «AMERICAN BANK NOTE COMPANY.» en ambas caras. La numeración cruzada en rojo, los guillochés y las viñetas de stock son el archivo de esa casa. Más tarde la producción se trasladó a instalaciones mexicanas; ese cambio no se documenta en esta pieza.',
      en: 'Banxico lists notes printed by the American Bank Note Company among its demonetized issues. The one-peso on this page carries the “AMERICAN BANK NOTE COMPANY.” imprint on both sides. Crossed red numbering, guilloche work, and stock vignettes are that house’s archive. Production later moved to Mexican plants; that shift is not documented on this piece.',
    },
  },
  {
    id: 'ultimo-peso',
    years: { es: '1970–1996', en: '1970–1996' },
    title: {
      es: 'Última fecha del un peso',
      en: 'Last dated one-peso',
    },
    lead: {
      es: 'El 22 de julio de 1970 es la última fecha Pick 59l; el papel dejó de ser de curso el 1 de enero de 1996.',
      en: '22 July 1970 is the last Pick 59l date; the paper ceased to be legal tender on 1 January 1996.',
    },
    body: {
      es: 'Entre las fechas del P# 59, Numista marca el 22 de julio de 1970 como P# 59l y la cita como la más frecuente en colecciones de sus miembros —estimación de catálogo, no tirada oficial—. Tras la reforma monetaria de los años noventa, Numista registra la desmonetización del tipo el 1 de enero de 1996. El ejemplar de esta vitrina —serie BIO, serial K000825— pertenece a esa última fecha impresa.',
      en: 'Among P# 59 dates, Numista marks 22 July 1970 as P# 59l and cites it as the most frequent in members’ collections — a catalog estimate, not an official printage. After the 1990s monetary reform, Numista records demonetization of the type on 1 January 1996. The note in this case — series BIO, serial K000825 — belongs to that last printed date.',
    },
  },
];

export const seriesSources: CatalogSource[] = [
  {
    href: 'https://www.banxico.org.mx/billetes-y-monedas/billetes-desmonetizados-fabri.html',
    es: 'Banco de México — Billetes fabricados por ABNC',
    en: 'Banco de México — Notes printed by ABNC',
    note: {
      es: 'Emisiones desmonetizadas impresas por la American Bank Note Company.',
      en: 'Demonetized issues printed by the American Bank Note Company.',
    },
  },
  {
    href: 'https://en.numista.com/catalogue/note204355.html',
    es: 'Numista — México 1 peso, N# 204355 (P# 59)',
    en: 'Numista — Mexico 1 peso, N# 204355 (P# 59)',
    note: {
      es: 'Fechas 1957–1970; 22.07.1970 = P# 59l; unos 158 × 67 mm; desmonetizado el 1 de enero de 1996.',
      en: 'Dates 1957–1970; 22.07.1970 = P# 59l; about 158 × 67 mm; demonetized 1 January 1996.',
    },
  },
  {
    href: 'https://numismaticamexicana.com.mx/billete/1-pesos-banco-de-mexico-s-a-1970',
    es: 'Pesoteca — Billete de 1 peso de 1970',
    en: 'Pesoteca — 1970 1-peso note',
    note: {
      es: 'Descripción del tipo de 1970 del Banco de México, S.A.',
      en: 'Description of the 1970 Banco de México, S.A. type.',
    },
  },
];

export const seriesCopy = {
  es: {
    metaTitle: 'México · Un peso ABNC 1936–1970 | Notofilia',
    metaDescription:
      'Papel moneda mexicano del Banco de México: familia AA, Calendario Azteca y el 1 peso del 22 de julio de 1970 (P#59l, serial K000825).',
    kicker: 'México · Notafilia',
    title: 'Un peso fechado, American Bank Note',
    lead:
      'Del Banco de México a la última fecha del un peso ABNC: Piedra del Sol, Ángel de la Independencia y el ejemplar P#59l de 1970.',
    intro: [
      'El Banco de México, fundado en 1925, concentró la emisión de papel. El billete de un peso de la familia AA —Piedra del Sol al anverso, Columna de la Independencia al reverso— se imprimió en la American Bank Note Company con fechas que Numista agrupa como P# 59 (1957–1970).',
      'La fecha del 22 de julio de 1970 (P# 59l) cierra esa línea fechada. Banxico clasifica esas emisiones ABNC como desmonetizadas; Numista sitúa el fin de curso del tipo el 1 de enero de 1996.',
      'Esta vitrina documenta un ejemplar de esa última fecha: serie BIO, serial K000825. Otras fichas se publicarán a medida que se documenten.',
    ],
    holdingsTitle: 'Piezas de la colección',
    holdingsIntro:
      '1 peso del Banco de México, México, D.F., 22 de julio de 1970 (P#59l, serie BIO, serial K000825).',
    holdingsAria: 'Billetes de México en la colección',
    viewNote: 'Ver la ficha',
    pickLabel: 'Pick',
    serialLabel: 'Serie',
    viewChapter: 'Leer el capítulo',
    sourcesTitle: 'Fuentes',
    eraLabel: 'Época',
    parentLink: 'Colección Virtual Notafilia',
  },
  en: {
    metaTitle: 'Mexico · Dated one-peso ABNC 1936–1970 | Notofilia',
    metaDescription:
      'Mexican paper money of Banco de México: Family AA, Aztec Calendar, and the 1-peso of 22 July 1970 (P#59l, serial K000825).',
    kicker: 'Mexico · Notaphily',
    title: 'Dated one-peso, American Bank Note',
    lead:
      'From Banco de México to the last ABNC one-peso date: Sun Stone, Angel of Independence, and the 1970 P#59l example.',
    intro: [
      'Banco de México, founded in 1925, held the monopoly of issue. The Family AA one-peso — Sun Stone on the face, Independence Column on the back — was printed by the American Bank Note Company on dates Numista groups as P# 59 (1957–1970).',
      '22 July 1970 (P# 59l) closes that dated line. Banxico classifies those ABNC issues as demonetized; Numista places the end of legal tender for the type on 1 January 1996.',
      'This case documents one example of that last date: series BIO, serial K000825. Further note pages will follow as pieces are documented.',
    ],
    holdingsTitle: 'Notes in the collection',
    holdingsIntro:
      'Banco de México 1-peso, Mexico City, 22 July 1970 (P#59l, series BIO, serial K000825).',
    holdingsAria: 'Mexico banknotes in the collection',
    viewNote: 'Open the note page',
    pickLabel: 'Pick',
    serialLabel: 'Serial',
    viewChapter: 'Read the chapter',
    sourcesTitle: 'Sources',
    eraLabel: 'Period',
    parentLink: 'Virtual Notaphily Collection',
  },
} as const;

export type MexicoNoteId = '1-peso-1970-calendario-azteca';

export type MexicoNoteImages = {
  composite: string;
  front: string;
  back: string;
  frontWidth: number;
  frontHeight: number;
  backWidth: number;
  backHeight: number;
};

export type MexicoNotePiece = {
  id: string;
  pick: string;
  serial: string;
  serial_display: string;
  serial_kind: 'low' | 'fancy' | 'ordinary';
  signatures: LocalizedText;
  printed: LocalizedText;
  images: MexicoNoteImages;
  title: LocalizedText;
  lead: LocalizedText;
  description: LocalizedText;
  frontCaption: LocalizedText;
  backCaption: LocalizedText;
  scarcity: LocalizedText;
  population: LocalizedText;
  grade: LocalizedText;
  sources: CatalogSource[];
};

export type MexicoNote = {
  id: MexicoNoteId;
  path: string;
  pick: string;
  serial: string;
  serial_display: string;
  serial_kind: 'low' | 'fancy' | 'ordinary';
  signatures: LocalizedText;
  printed: LocalizedText;
  images: MexicoNoteImages;
  title: LocalizedText;
  kicker: LocalizedText;
  lead: LocalizedText;
  description: LocalizedText;
  frontCaption: LocalizedText;
  backCaption: LocalizedText;
  scarcity: LocalizedText;
  population: LocalizedText;
  grade: LocalizedText;
  sources: CatalogSource[];
  pieces?: MexicoNotePiece[];
};

export const mexicoNotes: MexicoNote[] = [
  {
    id: '1-peso-1970-calendario-azteca',
    path: '/coleccion/mexico/1-peso-1970-calendario-azteca/',
    pick: 'P#59l',
    serial: 'K000825',
    serial_display: 'K000825',
    serial_kind: 'ordinary',
    signatures: {
      es: 'Tres firmas impresas: Consejero; Interventor de la Comisión Nacional Bancaria; Cajero. Los nombres no se transcriben con certeza a partir de esta fotografía',
      en: 'Three printed signatures: Director (Consejero); Interventor of the National Banking Commission; Cashier. The names are not transcribed with certainty from this photograph',
    },
    printed: {
      es: 'American Bank Note Company. Fecha impresa: México, D.F., 22-VII-1970. Serie BIO (letras). Formato publicado: unos 158 × 67 mm (Numista). Familia AA. Esta ficha no inventa una tirada para el tipo ni para el serial K000825.',
      en: 'American Bank Note Company. Printed date: Mexico City, 22-VII-1970. Series BIO (letters). Published size: about 158 × 67 mm (Numista). Family AA. This record does not invent a printage for the type or for serial K000825.',
    },
    images: {
      composite: '/images/catalog/mexico/mexico-banco-de-mexico-1-peso-1970-k000825-composite.jpg',
      front: '/images/catalog/mexico/mexico-banco-de-mexico-1-peso-1970-k000825-front.jpg',
      back: '/images/catalog/mexico/mexico-banco-de-mexico-1-peso-1970-k000825-back.jpg',
      frontWidth: 1360,
      frontHeight: 580,
      backWidth: 1360,
      backHeight: 580,
    },
    title: {
      es: '1 peso · Banco de México · 1970',
      en: '1 Peso · Banco de México · 1970',
    },
    kicker: {
      es: 'México · Banco de México · Familia AA',
      en: 'Mexico · Banco de México · Family AA',
    },
    lead: {
      es: 'Un peso del Banco de México, S.A., pagadero al portador. Fecha México, D.F., 22 de julio de 1970; serie BIO; serial rojo K000825, dos veces.',
      en: 'One-peso note of Banco de México, S.A., payable to bearer. Dated Mexico City, 22 July 1970; series BIO; red serial K000825 twice.',
    },
    description: {
      es: 'Este 1 peso pertenece a la última fecha del tipo Pick 59 (Numista N# 204355): el 22 de julio de 1970, letra l. El anverso, en negro sobre fondo policromado, centra la Piedra del Sol —el monolito mexica conocido como Calendario Azteca— flanqueada por medallones con el 1 y la leyenda «PAGARÁ UN PESO A LA VISTA AL PORTADOR EN EFECTIVO.» El emisor va como «EL BANCO DE MEXICO S.A.»; la serie BIO aparece dos veces en rojo; la fecha, con «MEXICO, D.F.» a la izquierda. Tres firmas al pie: Consejero, Interventor de la Comisión Nacional Bancaria y Cajero; los nombres no se leen aquí con certeza. El reverso, en rojo carmín, muestra la Columna de la Independencia (Ángel de la Independencia, 1910) y dos sellos institucionales oscuros. Al pie de ambas caras, «AMERICAN BANK NOTE COMPANY.» No es un billete de la reforma de los años noventa: es papel ABNC de la tercera emisión, ya desmonetizado. La pieza se muestra sin encapsular.',
      en: 'This 1-peso belongs to the last date of type Pick 59 (Numista N# 204355): 22 July 1970, letter l. The face, black on a multicolour underprint, centres the Sun Stone — the Mexica monolith known as the Aztec Calendar — flanked by medallions with the 1 and the legend “PAGARÁ UN PESO A LA VISTA AL PORTADOR EN EFECTIVO.” The issuer reads “EL BANCO DE MEXICO S.A.”; series BIO appears twice in red; the date, with “MEXICO, D.F.” at left. Three signatures at the foot: Director, Interventor of the National Banking Commission, and Cashier; the names are not read here with certainty. The carmine reverse shows the Independence Column (Angel of Independence, 1910) and two dark institutional seals. At the foot of both sides, “AMERICAN BANK NOTE COMPANY.” It is not a note of the 1990s reform: it is ABNC paper of the third issue, now demonetized. The piece is shown unslabbed.',
    },
    frontCaption: {
      es: 'Anverso del 1 peso P#59l, serie BIO, serial K000825: Piedra del Sol, México, D.F., 22 de julio de 1970.',
      en: 'Face of the 1-peso P#59l, series BIO, serial K000825: Sun Stone, Mexico City, 22 July 1970.',
    },
    backCaption: {
      es: 'Reverso carmín del 1 peso P#59l, serial K000825: Columna de la Independencia y pie de la American Bank Note Company.',
      en: 'Carmine back of the 1-peso P#59l, serial K000825: Independence Column and American Bank Note Company imprint.',
    },
    scarcity: {
      es: 'Numista lista el 22 de julio de 1970 como P# 59l dentro de N# 204355 y marca esa fecha como la más frecuente entre quienes poseen el tipo; esa cifra es una estimación de población de catálogo, no una tirada oficial. El serial K000825 lleva el contador 825 en seis dígitos (tres ceros iniciales): queda por debajo de 1.000, pero no entra en la clase de número bajo (1–100) del clasificador de esta colección. No se ha verificado una tirada de Banxico para esa fecha ni para la letra BIO. Esta ficha no inventa una cifra de impresión ni un precio.',
      en: 'Numista lists 22 July 1970 as P# 59l under N# 204355 and marks that date as the most frequent among owners of the type; that figure is a catalog-population estimate, not an official printage. Serial K000825 carries counter 825 on six digits (three leading zeros): it sits under 1,000, but it is not a low serial (1–100) under this site’s classifier. No Banxico printage for that date or for letter BIO has been verified. This record invents neither a print figure nor a price.',
    },
    population: {
      es: 'No se ha verificado de forma independiente un censo PMG o PCGS para K000825. La pieza se presenta sin encapsular, con sellos institucionales en el reverso y manejo ligero.',
      en: 'A PMG or PCGS census for K000825 has not been independently verified. The note is shown unslabbed, with institutional seals on the back and light handling.',
    },
    grade: {
      es: 'Sin encapsular; manejo ligero y sellos de circulación (colección privada)',
      en: 'Unslabbed; light handling and circulating seals (private collection)',
    },
    sources: [
      {
        href: 'https://en.numista.com/catalogue/note204355.html',
        es: 'Numista — México 1 peso, N# 204355 (P# 59)',
        en: 'Numista — Mexico 1 peso, N# 204355 (P# 59)',
        note: {
          es: '22.07.1970: P# 59l; familia AA; unos 158 × 67 mm; ABNC. No publica el serial K000825.',
          en: '22.07.1970: P# 59l; Family AA; about 158 × 67 mm; ABNC. It does not publish serial K000825.',
        },
      },
      {
        href: 'https://www.banxico.org.mx/billetes-y-monedas/billetes-desmonetizados-fabri.html',
        es: 'Banco de México — Billetes fabricados por ABNC',
        en: 'Banco de México — Notes printed by ABNC',
        note: {
          es: 'Confirma el corpus ABNC desmonetizado; no identifica este serial.',
          en: 'Confirms the demonetized ABNC corpus; it does not identify this serial.',
        },
      },
      {
        href: 'https://numismaticamexicana.com.mx/billete/1-pesos-banco-de-mexico-s-a-1970',
        es: 'Pesoteca — Billete de 1 peso de 1970',
        en: 'Pesoteca — 1970 1-peso note',
        note: {
          es: 'Descripción del tipo de 1970. No se cita un precio en esta ficha.',
          en: 'Description of the 1970 type. No price is quoted on this record.',
        },
      },
    ],
  },
];

export const notePageCopy = {
  es: {
    collectionLink: 'México',
    frontHeading: 'Anverso',
    backHeading: 'Reverso',
    aboutHeading: 'La pieza',
    scarcityHeading: 'Rareza e impresión',
    populationHeading: 'Población',
    factsHeading: 'Datos de catálogo',
    sourcesHeading: 'Fuentes',
    printedLabel: 'Impresión',
    signaturesLabel: 'Firmas',
    serialLabel: 'Número de serie',
    serialsLabel: 'Números de serie',
    exampleHeading: 'Ejemplar',
    pickLabel: 'Referencia Pick',
    gradeLabel: 'Conservación',
    expandImage: 'Ampliar imagen',
    closeLightbox: 'Cerrar',
  },
  en: {
    collectionLink: 'Mexico',
    frontHeading: 'Face',
    backHeading: 'Back',
    aboutHeading: 'The note',
    scarcityHeading: 'Scarcity and printage',
    populationHeading: 'Population',
    factsHeading: 'Catalog facts',
    sourcesHeading: 'Sources',
    printedLabel: 'Printage',
    signaturesLabel: 'Signatures',
    serialLabel: 'Serial number',
    serialsLabel: 'Serial numbers',
    exampleHeading: 'Example',
    pickLabel: 'Pick reference',
    gradeLabel: 'Condition',
    expandImage: 'Enlarge image',
    closeLightbox: 'Close',
  },
} as const;

export function noteById(id: string): MexicoNote | undefined {
  return mexicoNotes.find((note) => note.id === id);
}

export function notePieces(note: MexicoNote): MexicoNotePiece[] {
  if (note.pieces?.length) {
    return [...note.pieces].sort((a, b) => a.serial.localeCompare(b.serial, 'en', { numeric: true }));
  }
  return [
    {
      id: note.id,
      pick: note.pick,
      serial: note.serial,
      serial_display: note.serial_display,
      serial_kind: note.serial_kind,
      signatures: note.signatures,
      printed: note.printed,
      images: note.images,
      title: note.title,
      lead: note.lead,
      description: note.description,
      frontCaption: note.frontCaption,
      backCaption: note.backCaption,
      scarcity: note.scarcity,
      population: note.population,
      grade: note.grade,
      sources: note.sources,
    },
  ];
}

export function groupsSameTypeHoldings(_note: MexicoNote): boolean {
  return false;
}

export function noteSerialLine(note: MexicoNote): string {
  return note.serial_display;
}

export function notePath(note: MexicoNote, locale: 'es' | 'en'): string {
  return localizePath(note.path, locale);
}

export const mexicoNoteSlugs = mexicoNotes.map((note) => note.path.replace(/^\/|\/$/g, ''));

export function seriesPath(locale: 'es' | 'en'): string {
  return locale === 'en' ? '/en/collection/mexico/' : MEXICO_PATH;
}

export function chapterHref(id: MexicoChapterId): string {
  return `#${id}`;
}

export const dedicatedCatalogPaths = new Set<string>(['coleccion/mexico', ...mexicoNoteSlugs]);
