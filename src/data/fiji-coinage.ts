import type { CatalogSource, LocalizedText } from './catalog';

export const NUMISMATICS_PATH = '/coleccion/numismatica/';
export const FIJI_COINAGE_PATH = '/coleccion/fiyi-numismatica/';
export const FIJI_COINAGE_PATH_EN = '/collection/fiji-numismatics/';

/** Finished poster for the series band. Same file in both locales. Card sibling is 800px wide. */
export const FIJI_COINAGE_HERO = {
  src: '/uploads/fiyi-numismatica-dolar-tapa-coca-cola-hero.jpg',
  width: 1024,
  height: 438,
} as const;

export type FijiCoinageChapterId = 'tapa-coca-cola';

export type FijiCoinageChapter = {
  id: FijiCoinageChapterId;
  years: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  body: LocalizedText;
};

export const fijiCoinageChapters: FijiCoinageChapter[] = [
  {
    id: 'tapa-coca-cola',
    years: { es: '2018', en: '2018' },
    title: {
      es: 'Tapa de Coca-Cola',
      en: 'Coca-Cola bottle cap',
    },
    lead: {
      es: 'Un dólar de plata .999, con forma de tapa de botella y el logotipo rojo de Coca-Cola.',
      en: 'A .999 silver dollar, shaped as a bottle cap, with the red Coca-Cola logo.',
    },
    body: {
      es: 'La Colección Virtual abre Fiyi con el ejemplar de 2018 encapsulado por NGC, certificado 4417680-048, en PF 68 Ultra Cameo. El anverso lleva el escudo y las leyendas FIJI 2018, 6g, .999 FINE SILVER y 1 DOLLAR. El reverso reproduce la tapa roja. Numista reúne 2018 y 2020 en el mismo tipo, N#131407, KM# 705. Esta ficha se queda en la pieza fechada 2018.',
      en: 'The Virtual Collection opens Fiji with the 2018 example slabbed by NGC, certificate 4417680-048, as PF 68 Ultra Cameo. The obverse carries the arms and the legends FIJI 2018, 6g, .999 FINE SILVER, and 1 DOLLAR. The reverse reproduces the red cap. Numista gathers 2018 and 2020 under one type, N#131407, KM# 705. This record stays with the piece dated 2018.',
    },
  },
];

export const seriesSources: CatalogSource[] = [
  {
    href: 'https://en.numista.com/131407',
    es: 'Numista — 1 dólar Coca-Cola, Fiyi (N#131407, KM# 705)',
    en: 'Numista — 1 Dollar Coca-Cola, Fiji (N#131407, KM# 705)',
    note: {
      es: 'Tipo no circulante, plata .999, 6 g, forma de tapa. Fechas 2018 y 2020. Esta pieza es la de 2018.',
      en: 'Non-circulating type, .999 silver, 6 g, bottle-cap shape. Dates 2018 and 2020. This piece is the 2018.',
    },
  },
  {
    href: 'https://northshorenumismaticsociety.org/coca-cola-bottle-cap-coin/',
    es: 'North Shore Numismatic Society — Coca-Cola Bottle Cap Coin (23 de febrero de 2018)',
    en: 'North Shore Numismatic Society — Coca-Cola Bottle Cap Coin (23 February 2018)',
    note: {
      es: 'Publica una tirada de 25.000 y una ley de 99,99 %. La ley no coincide con el .999 grabado. La tirada no se adopta como cifra oficial.',
      en: 'It publishes a mintage of 25,000 and a fineness of 99.99%. The fineness does not match the engraved .999. The mintage is not adopted as an official figure.',
    },
  },
];

export const seriesCopy = {
  es: {
    metaTitle: 'Fiyi · Numismática | Notofilia',
    metaDescription:
      '1 dólar de Fiyi, 2018: tapa de Coca-Cola en plata .999, 6 g, NGC PF 68 Ultra Cameo, certificado 4417680-048. Ceca y tirada sin confirmar.',
    kicker: 'Fiyi · Numismática',
    title: 'Tapa de Coca-Cola, 2018',
    heroAlt:
      'Cartel de Fiyi · Numismática: mapa de las islas, guerrero fijiano, prensa de acuñación y el dólar de 2018 con forma de tapa de Coca-Cola. Es una ilustración, no el escaneo de la pieza de la colección.',
    intro: [
      'La Colección Virtual abre Fiyi con un dólar de 2018 en plata .999, de 6 g, acuñado con forma de tapa de botella. El anverso lleva el escudo. El reverso lleva el logotipo de Coca-Cola en rojo.',
      'El ejemplar está encapsulado por NGC como PF 68 Ultra Cameo, certificado 4417680-048. La ceca y la tirada no quedan fijadas por un parte de fabricación.',
    ],
    sourcesTitle: 'Fuentes',
    parentLink: 'Numismática',
  },
  en: {
    metaTitle: 'Fiji · Numismatics | Notofilia',
    metaDescription:
      'Fiji 1 dollar, 2018: Coca-Cola bottle cap in .999 silver, 6 g, NGC PF 68 Ultra Cameo, certificate 4417680-048. Mint and mintage unconfirmed.',
    kicker: 'Fiji · Numismatics',
    title: 'Coca-Cola bottle cap, 2018',
    heroAlt:
      'Fiji · Numismatics poster: island map, Fijian warrior, coin press, and the 2018 dollar shaped as a Coca-Cola bottle cap. An illustration, not a scan of the collection piece.',
    intro: [
      'The Virtual Collection opens Fiji with a 2018 dollar in .999 silver, 6 g, struck in the shape of a bottle cap. The obverse carries the arms. The reverse carries the Coca-Cola logo in red.',
      'The example is slabbed by NGC as PF 68 Ultra Cameo, certificate 4417680-048. The mint and the mintage are not fixed by a production report.',
    ],
    sourcesTitle: 'Sources',
    parentLink: 'Numismatics',
  },
} as const;

export type FijiCoinId = '1-dolar-2018-tapa-coca-cola';

export type FijiCoin = {
  id: FijiCoinId;
  path: string;
  pathEn: string;
  chapterId: FijiCoinageChapterId;
  year: string;
  mint: LocalizedText;
  denomination: LocalizedText;
  composition: LocalizedText;
  weight: LocalizedText;
  diameter: LocalizedText;
  edge: LocalizedText;
  references: string;
  referencesNote?: LocalizedText;
  grade: LocalizedText;
  cert_number: string;
  cert_grader: string;
  no_serial_reason: string;
  images?: {
    composite: string;
    front: string;
    back: string;
    width: number;
    height: number;
    faceWidth: number;
    faceHeight: number;
  };
  title: LocalizedText;
  kicker: LocalizedText;
  lead: LocalizedText;
  description: LocalizedText;
  history: LocalizedText;
  obverseLegend: LocalizedText;
  reverseLegend: LocalizedText;
  frontCaption: LocalizedText;
  backCaption: LocalizedText;
  scarcity: LocalizedText;
  certification: LocalizedText;
  sources: CatalogSource[];
};

export const fijiCoins: FijiCoin[] = [
  {
    id: '1-dolar-2018-tapa-coca-cola',
    path: '/coleccion/fiyi-numismatica/1-dolar-2018-tapa-coca-cola/',
    pathEn: '/en/collection/fiji-numismatics/1-dollar-2018-coca-cola-bottle-cap/',
    chapterId: 'tapa-coca-cola',
    year: '2018',
    mint: {
      es: 'Sin confirmar. Numista nombra Crown Mint, en Scottsdale; otras fichas nombran otras cecas.',
      en: 'Unconfirmed. Numista names Crown Mint, in Scottsdale; other listings name other mints.',
    },
    denomination: {
      es: '1 dólar',
      en: '1 dollar',
    },
    composition: {
      es: 'Plata .999, ley grabada en el anverso.',
      en: '.999 fine silver, fineness engraved on the obverse.',
    },
    weight: {
      es: '6 g, grabados en el anverso.',
      en: '6 g, engraved on the obverse.',
    },
    diameter: {
      es: 'No medido. Numista da 32 mm; fichas comerciales, 32,6 mm.',
      en: 'Not measured. Numista gives 32 mm; commercial listings, 32.6 mm.',
    },
    edge: {
      es: 'Corona de tapa de botella, vista en la fotografía. Los dientes no se cuentan.',
      en: 'Bottle-cap crown, seen in the photograph. The teeth are not counted.',
    },
    references: 'KM# 705',
    referencesNote: {
      es: 'Numista N#131407. El número reúne 2018 y 2020. Esta pieza está fechada 2018.',
      en: 'Numista N#131407. The number gathers 2018 and 2020. This piece is dated 2018.',
    },
    grade: {
      es: 'NGC PF 68 Ultra Cameo',
      en: 'NGC PF 68 Ultra Cameo',
    },
    cert_number: '4417680-048',
    cert_grader: 'NGC',
    no_serial_reason:
      'Milled Fiji 2018 1-dollar commemorative in the shape of a bottle cap: the type does not carry a serial number. Identity is NGC certificate 4417680-048.',
    images: {
      composite: '/images/catalog/fiji/fiji-2018-dollar-coca-cola-bottle-cap-composite.png',
      front: '/images/catalog/fiji/fiji-2018-dollar-coca-cola-bottle-cap-front.png',
      back: '/images/catalog/fiji/fiji-2018-dollar-coca-cola-bottle-cap-back.png',
      width: 819,
      height: 545,
      faceWidth: 410,
      faceHeight: 545,
    },
    title: {
      es: '1 dólar · Tapa Coca-Cola · 2018',
      en: '1 dollar · Coca-Cola bottle cap · 2018',
    },
    kicker: {
      es: 'Fiyi · Numismática',
      en: 'Fiji · Numismatics',
    },
    lead: {
      es: '1 dólar de Fiyi de 2018, plata .999 y 6 g, en forma de tapa de Coca-Cola. Escudo y logotipo rojo. NGC PF 68 Ultra Cameo, certificado 4417680-048.',
      en: 'A 2018 Fiji 1 dollar in .999 silver, 6 g, shaped as a Coca-Cola bottle cap. Arms and a red logo. NGC PF 68 Ultra Cameo, certificate 4417680-048.',
    },
    description: {
      es: 'Esta pieza es un dólar de Fiyi de 2018. El anverso muestra el escudo, con dos figuras de pie y una embarcación en la cimera, y las leyendas FIJI 2018, 6g, .999 FINE SILVER y 1 DOLLAR. El reverso es una tapa roja con el logotipo Coca-Cola en blanco. El canto es la corona ondulada de una tapa; en la fotografía del anverso se ve un filete rojo junto a esa corona. Los 6 g y la ley .999 están grabados, así que la plata fina ronda las 0,193 oz t. Las fotografías conservan cada cara del encapsulado. El eje de cuños no se mide en estas dos caras por separado. Numista anota el tipo en alineación medalla.',
      en: 'This piece is a 2018 dollar of Fiji. The obverse shows the arms, with two standing figures and a vessel on the crest, and the legends FIJI 2018, 6g, .999 FINE SILVER, and 1 DOLLAR. The reverse is a red cap with the Coca-Cola logo in white. The edge is the crimped crown of a cap; the obverse photograph shows a red fillet beside that crown. The 6 g and the .999 fineness are engraved, so the fine silver is about 0.193 troy oz. The photographs keep each face of the holder. Die axis is not measured from these two faces separately. Numista records the type in medal alignment.',
    },
    history: {
      es: 'Fiyi denominó esta pieza en 1 DOLLAR. Numista la clasifica como moneda no circulante de la serie Coca-Cola. Los distribuidores la presentan como producto con licencia de The Coca-Cola Company; el contrato no está en esta ficha. La misma ficha de Numista incluye una fecha 2020, dentro de una serie de cuatro piezas en una máquina expendedora. Esta moneda lee 2018 y no es esa pieza. La ceca no queda fijada: Numista atribuye el tipo a Crown Mint, en Scottsdale (Arizona), y escribe Scottdales. Otras fichas comerciales nombran New Century Mint, Commonwealth Mint o Coin Invest Trust. Esta ficha no elige entre esos nombres.',
      en: 'Fiji denominated this piece 1 DOLLAR. Numista classifies it as a non-circulating coin in the Coca-Cola series. Dealers present it as a product licensed by The Coca-Cola Company; the contract is not in this record. The same Numista page includes a 2020 date, within a set of four pieces in a vending machine. This coin reads 2018 and is not that piece. The mint is not settled: Numista attributes the type to Crown Mint, in Scottsdale, Arizona, and spells it Scottdales. Other commercial listings name New Century Mint, Commonwealth Mint, or Coin Invest Trust. This record does not choose among those names.',
    },
    obverseLegend: {
      es: 'FIJI 2018 · 6g · .999 FINE SILVER · 1 DOLLAR. La cinta del escudo no se transcribe: en esta fotografía no se lee con seguridad.',
      en: 'FIJI 2018 · 6g · .999 FINE SILVER · 1 DOLLAR. The ribbon on the arms is not transcribed: it cannot be read with certainty in this photograph.',
    },
    reverseLegend: {
      es: 'Coca-Cola, en la escritura del logotipo, sobre la tapa roja.',
      en: 'Coca-Cola, in the script of the logo, on the red cap.',
    },
    frontCaption: {
      es: 'Anverso encapsulado: escudo de Fiyi, FIJI 2018, 6g, .999 FINE SILVER y 1 DOLLAR. La etiqueta de este lado es el holograma de NGC.',
      en: 'Slabbed obverse: arms of Fiji, FIJI 2018, 6g, .999 FINE SILVER, and 1 DOLLAR. The label on this side is the NGC hologram.',
    },
    backCaption: {
      es: 'Reverso encapsulado: tapa roja con el logotipo Coca-Cola. La etiqueta lee 2018 Fiji $1, Coca-Cola Bottle Cap, PF 68 ULTRA CAMEO, 4417680-048 y 万事如意 JOYFUL AND PROSPEROUS.',
      en: 'Slabbed reverse: red cap with the Coca-Cola logo. The label reads 2018 Fiji $1, Coca-Cola Bottle Cap, PF 68 ULTRA CAMEO, 4417680-048, and 万事如意 JOYFUL AND PROSPEROUS.',
    },
    scarcity: {
      es: 'Numista da al tipo N#131407 un índice de rareza 50 entre sus socios. Ese índice no es un censo de supervivencia. La North Shore Numismatic Society y varias fichas comerciales publican una tirada de 25.000. No hay un parte de ceca, y esta ficha no adopta esa cifra como tirada oficial. La nota de la sociedad da además una ley de 99,99 %, distinta del .999 grabado; no se usa. No se publica un precio.',
      en: 'Numista gives type N#131407 a rarity index of 50 among its members. That index is not a survival census. The North Shore Numismatic Society and several commercial listings publish a mintage of 25,000. There is no mint report, and this record does not adopt that figure as an official mintage. The society note also gives a fineness of 99.99%, different from the engraved .999; it is not used. No price is published.',
    },
    certification: {
      es: 'NGC graduó este ejemplar PF 68 Ultra Cameo. El certificado 4417680-048 está impreso en la etiqueta del reverso, junto con 2018 Fiji $1, Coca-Cola Bottle Cap y el lema 万事如意 JOYFUL AND PROSPEROUS, con faroles. El anverso del encapsulado lleva el holograma de NGC. La fotografía de presentación está retocada; el archivo conserva el encapsulado, el número y el holograma. No sustituye la consulta del certificado. El tipo no lleva número de serie.',
      en: 'NGC graded this example PF 68 Ultra Cameo. Certificate 4417680-048 is printed on the reverse label, together with 2018 Fiji $1, Coca-Cola Bottle Cap, and the motto 万事如意 JOYFUL AND PROSPEROUS, with lanterns. The obverse of the holder carries the NGC hologram. The presentation photograph is retouched; the archive keeps the holder, the number, and the hologram. It does not replace a lookup of the certificate. The type carries no serial number.',
    },
    sources: [
      {
        href: 'https://www.ngccoin.com/certlookup/4417680-048/68/',
        es: 'NGC — Verificación del certificado 4417680-048',
        en: 'NGC — Certificate lookup 4417680-048',
        note: {
          es: 'Consulta pública del número impreso en la etiqueta. El grado de esta ficha es el que lee el encapsulado: PF 68 Ultra Cameo.',
          en: 'Public lookup of the number printed on the label. The grade in this record is the one the holder reads: PF 68 Ultra Cameo.',
        },
      },
      {
        href: 'https://en.numista.com/131407',
        es: 'Numista — 1 dólar Coca-Cola, Fiyi (N#131407, KM# 705)',
        en: 'Numista — 1 Dollar Coca-Cola, Fiji (N#131407, KM# 705)',
        note: {
          es: 'Plata .999, 6 g, 32 mm, forma de tapa, moneda no circulante. La letra de ejemplo usa la fecha 2020.',
          en: 'Silver .999, 6 g, 32 mm, bottle-cap shape, non-circulating coin. The sample lettering uses the date 2020.',
        },
      },
      {
        href: 'https://northshorenumismaticsociety.org/coca-cola-bottle-cap-coin/',
        es: 'North Shore Numismatic Society — Coca-Cola Bottle Cap Coin (23 de febrero de 2018)',
        en: 'North Shore Numismatic Society — Coca-Cola Bottle Cap Coin (23 February 2018)',
        note: {
          es: 'Tirada publicada de 25.000, no adoptada aquí como cifra oficial. La ley de 99,99 % de esa nota no se usa.',
          en: 'A published mintage of 25,000, not adopted here as an official figure. The 99.99% fineness in that note is not used.',
        },
      },
    ],
  },
];

export const coinPageCopy = {
  es: {
    collectionLink: 'Numismática',
    seriesLink: 'Fiyi · Numismática',
    frontHeading: 'Anverso',
    backHeading: 'Reverso',
    aboutHeading: 'La pieza',
    historyHeading: 'Historia',
    legendsHeading: 'Leyendas',
    scarcityHeading: 'Rareza y tipo',
    certificationHeading: 'Certificación',
    factsHeading: 'Datos de catálogo',
    sourcesHeading: 'Fuentes',
    yearLabel: 'Año',
    mintLabel: 'Ceca',
    denominationLabel: 'Denominación',
    compositionLabel: 'Composición',
    weightLabel: 'Peso',
    diameterLabel: 'Diámetro',
    edgeLabel: 'Canto',
    referencesLabel: 'Referencias',
    gradeLabel: 'Conservación',
    certificateLabel: 'Certificado',
    expandImage: 'Ampliar imagen',
    closeLightbox: 'Cerrar',
    viewCoin: 'Ver la ficha',
    holdingsTitle: 'Piezas de la colección',
    holdingsIntro:
      'Un dólar de 2018 con forma de tapa de Coca-Cola, plata .999, encapsulado NGC PF 68 Ultra Cameo, certificado 4417680-048. Las demás fichas se publicarán a medida que se documenten.',
    relatedLead: 'Otra pieza de la colección de Fiyi.',
  },
  en: {
    collectionLink: 'Numismatics',
    seriesLink: 'Fiji · Numismatics',
    frontHeading: 'Obverse',
    backHeading: 'Reverse',
    aboutHeading: 'The coin',
    historyHeading: 'History',
    legendsHeading: 'Legends',
    scarcityHeading: 'Scarcity and type',
    certificationHeading: 'Certification',
    factsHeading: 'Catalog facts',
    sourcesHeading: 'Sources',
    yearLabel: 'Year',
    mintLabel: 'Mint',
    denominationLabel: 'Denomination',
    compositionLabel: 'Composition',
    weightLabel: 'Weight',
    diameterLabel: 'Diameter',
    edgeLabel: 'Edge',
    referencesLabel: 'References',
    gradeLabel: 'Condition',
    certificateLabel: 'Certificate',
    expandImage: 'Enlarge image',
    closeLightbox: 'Close',
    viewCoin: 'Open the coin page',
    holdingsTitle: 'Coins in the collection',
    holdingsIntro:
      'A 2018 dollar shaped as a Coca-Cola bottle cap, .999 silver, slabbed NGC PF 68 Ultra Cameo, certificate 4417680-048. Further coin pages will be published as they are documented.',
    relatedLead: 'Another piece in the Fiji collection.',
  },
} as const;

export function coinById(id: string): FijiCoin | undefined {
  return fijiCoins.find((coin) => coin.id === id);
}

export function coinagePath(locale: 'es' | 'en'): string {
  return locale === 'en' ? `/en${FIJI_COINAGE_PATH_EN}` : FIJI_COINAGE_PATH;
}

export function coinPath(coin: FijiCoin, locale: 'es' | 'en'): string {
  return locale === 'en' ? coin.pathEn : coin.path;
}

export const fijiCoinSlugs = fijiCoins.map((coin) => coin.path.replace(/^\/|\/$/g, ''));

export const fijiCoinageDedicatedSlugs = [
  FIJI_COINAGE_PATH,
  FIJI_COINAGE_PATH_EN,
  ...fijiCoins.flatMap((coin) => [coin.path, coin.pathEn]),
].map((path) => path.replace(/^\/en(?=\/)/, '').replace(/^\/|\/$/g, ''));
