export type Locale = 'es' | 'en';

export const SITE_AUTHOR = 'Yezid Acosta';
export const DEFAULT_OG_IMAGE = '/images/quetzal-billete-cinco-quetzales-guatemala.jpg';

/** Describes DEFAULT_OG_IMAGE. Used when a page does not pass its own og:image. */
export const DEFAULT_OG_IMAGE_ALT = {
  es: 'Quetzal en el billete de 5 quetzales del Banco de Guatemala, serial C41963255D',
  en: 'Quetzal on the Banco de Guatemala 5 quetzales note, serial C41963255D',
} as const;

type PathPair = {
  es: string;
  en: string;
  /** Other unprefixed paths that resolve to the same pair (legacy EN-under-/coleccion/). */
  aliases?: string[];
};

/** Longest-prefix pairs. Trailing slashes required. */
export const PATH_PREFIX_PAIRS: PathPair[] = [
  {
    es: '/coleccion/estados-unidos/10-dolares-sello-amarillo-1934a-estrella/',
    en: '/collection/united-states/10-dollars-yellow-seal-1934a-star/',
    aliases: ['/coleccion/united-states/10-dollars-yellow-seal-1934a-star/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-sello-amarillo-1935a-c78095129c/',
    en: '/collection/united-states/1-dollar-yellow-seal-1935a-c78095129c/',
    aliases: ['/coleccion/united-states/1-dollar-yellow-seal-1935a-c78095129c/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-experimental-r-1935a/',
    en: '/collection/united-states/1-dollar-r-experimental-1935a/',
    aliases: ['/coleccion/united-states/1-dollar-r-experimental-1935a/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-experimental-s-1935a/',
    en: '/collection/united-states/1-dollar-s-experimental-1935a/',
    aliases: ['/coleccion/united-states/1-dollar-s-experimental-1935a/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-sello-amarillo-1935a/',
    en: '/collection/united-states/1-dollar-yellow-seal-1935a/',
    aliases: ['/coleccion/united-states/1-dollar-yellow-seal-1935a/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-hawaii-1935a/',
    en: '/collection/united-states/1-dollar-hawaii-1935a/',
    aliases: ['/coleccion/united-states/1-dollar-hawaii-1935a/'],
  },
  {
    es: '/coleccion/estados-unidos/20-dolares-hawaii-1934a/',
    en: '/collection/united-states/20-dollars-hawaii-1934a/',
    aliases: ['/coleccion/united-states/20-dollars-hawaii-1934a/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-hawaii-1934a/',
    en: '/collection/united-states/5-dollars-hawaii-1934a/',
    aliases: ['/coleccion/united-states/5-dollars-hawaii-1934a/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-hawaii-1934a/',
    en: '/collection/united-states/10-dollars-hawaii-1934a/',
    aliases: ['/coleccion/united-states/10-dollars-hawaii-1934a/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-certificado-plata-1896/',
    en: '/collection/united-states/1-dollar-silver-certificate-1896/',
    aliases: ['/coleccion/united-states/1-dollar-silver-certificate-1896/'],
  },
  {
    es: '/coleccion/estados-unidos/tim-prusmack/1-dolar-educational-1896-12-250/',
    en: '/collection/united-states/tim-prusmack/educational-1-dollar-1896-print-12-250/',
    aliases: ['/coleccion/united-states/tim-prusmack/educational-1-dollar-1896-print-12-250/'],
  },
  {
    es: '/coleccion/estados-unidos/2-dolares-certificado-plata-1896/',
    en: '/collection/united-states/2-dollars-silver-certificate-1896/',
    aliases: ['/coleccion/united-states/2-dollars-silver-certificate-1896/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-certificado-plata-1896/',
    en: '/collection/united-states/5-dollars-silver-certificate-1896/',
    aliases: ['/coleccion/united-states/5-dollars-silver-certificate-1896/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-certificado-plata-1928/',
    en: '/collection/united-states/1-dollar-silver-certificate-1928/',
    aliases: ['/coleccion/united-states/1-dollar-silver-certificate-1928/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-certificado-plata-1928a/',
    en: '/collection/united-states/1-dollar-silver-certificate-1928a/',
    aliases: ['/coleccion/united-states/1-dollar-silver-certificate-1928a/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-certificado-plata-1957b/',
    en: '/collection/united-states/1-dollar-silver-certificate-1957b/',
    aliases: ['/coleccion/united-states/1-dollar-silver-certificate-1957b/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-certificado-plata-1935a/',
    en: '/collection/united-states/1-dollar-silver-certificate-1935a/',
    aliases: ['/coleccion/united-states/1-dollar-silver-certificate-1935a/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-certificado-plata-1935c-estrella/',
    en: '/collection/united-states/1-dollar-silver-certificate-1935c-star/',
    aliases: ['/coleccion/united-states/1-dollar-silver-certificate-1935c-star/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-serie-2003-atlanta/',
    en: '/collection/united-states/1-dollar-series-2003-atlanta/',
    aliases: ['/coleccion/united-states/1-dollar-series-2003-atlanta/'],
  },
  {
    es: '/coleccion/estados-unidos/2-dolares-serie-2003-san-luis/',
    en: '/collection/united-states/2-dollars-series-2003-st-louis/',
    aliases: ['/coleccion/united-states/2-dollars-series-2003-st-louis/'],
  },
  {
    es: '/coleccion/estados-unidos/2-dolares-serie-2003-minneapolis/',
    en: '/collection/united-states/2-dollars-series-2003-minneapolis/',
    aliases: ['/coleccion/united-states/2-dollars-series-2003-minneapolis/'],
  },
  {
    es: '/coleccion/estados-unidos/2-dolares-serie-1917/',
    en: '/collection/united-states/2-dollars-series-1917/',
    aliases: ['/coleccion/united-states/2-dollars-series-1917/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-serie-1907/',
    en: '/collection/united-states/5-dollars-series-1907/',
    aliases: ['/coleccion/united-states/5-dollars-series-1907/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-certificado-oro-1922/',
    en: '/collection/united-states/10-dollars-gold-certificate-1922/',
    aliases: ['/coleccion/united-states/10-dollars-gold-certificate-1922/'],
  },
  {
    es: '/coleccion/estados-unidos/50-centavos-fraccionarios-1875/',
    en: '/collection/united-states/50-cents-fractional-1875/',
    aliases: ['/coleccion/united-states/50-cents-fractional-1875/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-serie-1917/',
    en: '/collection/united-states/1-dollar-series-1917/',
    aliases: ['/coleccion/united-states/1-dollar-series-1917/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-serie-1928/',
    en: '/collection/united-states/1-dollar-series-1928/',
    aliases: ['/coleccion/united-states/1-dollar-series-1928/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-serie-1963/',
    en: '/collection/united-states/5-dollars-series-1963/',
    aliases: ['/coleccion/united-states/5-dollars-series-1963/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-serie-1963-estrella/',
    en: '/collection/united-states/5-dollars-series-1963-star/',
    aliases: ['/coleccion/united-states/5-dollars-series-1963-star/'],
  },
  {
    es: '/coleccion/estados-unidos/1-dolar-state-bank-new-brunswick/',
    en: '/collection/united-states/1-dollar-state-bank-new-brunswick/',
    aliases: ['/coleccion/united-states/1-dollar-state-bank-new-brunswick/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934-chicago/',
    en: '/collection/united-states/10-dollars-series-1934-chicago/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934-chicago/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934a-chicago/',
    en: '/collection/united-states/10-dollars-series-1934a-chicago/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934a-chicago/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934a-cleveland/',
    en: '/collection/united-states/10-dollars-series-1934a-cleveland/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934a-cleveland/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934a-filadelfia/',
    en: '/collection/united-states/10-dollars-series-1934a-philadelphia/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934a-philadelphia/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934a-nueva-york/',
    en: '/collection/united-states/10-dollars-series-1934a-new-york/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934a-new-york/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934c-kansas-city/',
    en: '/collection/united-states/10-dollars-series-1934c-kansas-city/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934c-kansas-city/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-serie-1934d-richmond/',
    en: '/collection/united-states/10-dollars-series-1934d-richmond/',
    aliases: ['/coleccion/united-states/10-dollars-series-1934d-richmond/'],
  },
  {
    es: '/coleccion/estados-unidos/1000-dolares-serie-1934a-nueva-york/',
    en: '/collection/united-states/1000-dollars-series-1934a-new-york/',
    aliases: ['/coleccion/united-states/1000-dollars-series-1934a-new-york/'],
  },
  {
    es: '/coleccion/estados-unidos/500-dolares-serie-1934a-nueva-york/',
    en: '/collection/united-states/500-dollars-series-1934a-new-york/',
    aliases: ['/coleccion/united-states/500-dollars-series-1934a-new-york/'],
  },
  {
    es: '/coleccion/estados-unidos/20-dolares-confederados-1864/',
    en: '/collection/united-states/20-dollars-confederate-1864/',
    aliases: ['/coleccion/united-states/20-dollars-confederate-1864/'],
  },
  {
    es: '/coleccion/estados-unidos/10-centavos-fraccional-1874/',
    en: '/collection/united-states/10-cents-fractional-currency-1874/',
    aliases: ['/coleccion/united-states/10-cents-fractional-currency-1874/'],
  },
  {
    es: '/coleccion/estados-unidos/15-centavos-fraccional-1869/',
    en: '/collection/united-states/15-cents-fractional-currency-1869/',
    aliases: ['/coleccion/united-states/15-cents-fractional-currency-1869/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-city-bank-new-haven/',
    en: '/collection/united-states/5-dollars-city-bank-new-haven/',
    aliases: ['/coleccion/united-states/5-dollars-city-bank-new-haven/'],
  },
  {
    es: '/coleccion/estados-unidos/50-dolares-canal-bank-nueva-orleans/',
    en: '/collection/united-states/50-dollars-canal-bank-new-orleans/',
    aliases: ['/coleccion/united-states/50-dollars-canal-bank-new-orleans/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-continental-1779/',
    en: '/collection/united-states/5-dollars-continental-1779/',
    aliases: ['/coleccion/united-states/5-dollars-continental-1779/'],
  },
  {
    es: '/coleccion/estados-unidos/5-chelines-pensilvania-1773/',
    en: '/collection/united-states/5-shillings-pennsylvania-1773/',
    aliases: ['/coleccion/united-states/5-shillings-pennsylvania-1773/'],
  },
  {
    es: '/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/',
    en: '/collection/united-states/2-shillings-6-pence-pennsylvania-1773/',
    aliases: ['/coleccion/united-states/2-shillings-6-pence-pennsylvania-1773/'],
  },
  {
    es: '/coleccion/estados-unidos/20-chelines-connecticut-1780/',
    en: '/collection/united-states/20-shillings-connecticut-1780/',
    aliases: ['/coleccion/united-states/20-shillings-connecticut-1780/'],
  },
  {
    es: '/coleccion/estados-unidos/20-chelines-rhode-island-1786/',
    en: '/collection/united-states/20-shillings-rhode-island-1786/',
    aliases: ['/coleccion/united-states/20-shillings-rhode-island-1786/'],
  },
  {
    es: '/coleccion/estados-unidos/6-chelines-nueva-jersey-1776/',
    en: '/collection/united-states/6-shillings-new-jersey-1776/',
    aliases: ['/coleccion/united-states/6-shillings-new-jersey-1776/'],
  },
  {
    es: '/coleccion/estados-unidos/5-dolares-confederados-1864/',
    en: '/collection/united-states/5-dollars-confederate-1864/',
    aliases: ['/coleccion/united-states/5-dollars-confederate-1864/'],
  },
  {
    es: '/coleccion/estados-unidos/10-dolares-confederados-1864/',
    en: '/collection/united-states/10-dollars-confederate-1864/',
    aliases: ['/coleccion/united-states/10-dollars-confederate-1864/'],
  },
  {
    es: '/coleccion/estados-unidos/100-dolares-confederados-1862/',
    en: '/collection/united-states/100-dollars-confederate-1862/',
    aliases: ['/coleccion/united-states/100-dollars-confederate-1862/'],
  },
  {
    es: '/coleccion/estados-unidos/100-dolares-confederados-1862-t41/',
    en: '/collection/united-states/100-dollars-confederate-1862-t41/',
    aliases: ['/coleccion/united-states/100-dollars-confederate-1862-t41/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc/5-centavos-serie-481/',
    en: '/collection/united-states/mpc/5-cents-series-481/',
    aliases: ['/coleccion/united-states/mpc/5-cents-series-481/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc/',
    en: '/collection/united-states/mpc/',
    aliases: ['/coleccion/united-states/mpc/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc-vietnam/20-dolares-serie-692/',
    en: '/collection/united-states/mpc-vietnam/20-dollars-series-692/',
    aliases: ['/coleccion/united-states/mpc-vietnam/20-dollars-series-692/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc-vietnam/5-dolares-serie-661/',
    en: '/collection/united-states/mpc-vietnam/5-dollars-series-661/',
    aliases: ['/coleccion/united-states/mpc-vietnam/5-dollars-series-661/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc-vietnam/10-dolares-serie-641/',
    en: '/collection/united-states/mpc-vietnam/10-dollars-series-641/',
    aliases: ['/coleccion/united-states/mpc-vietnam/10-dollars-series-641/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc-vietnam/1-dolar-serie-681/',
    en: '/collection/united-states/mpc-vietnam/1-dollar-series-681/',
    aliases: ['/coleccion/united-states/mpc-vietnam/1-dollar-series-681/'],
  },
  {
    es: '/coleccion/estados-unidos/mpc-vietnam/',
    en: '/collection/united-states/mpc-vietnam/',
    aliases: ['/coleccion/united-states/mpc-vietnam/'],
  },
  {
    es: '/coleccion/estados-unidos/rency/life-is-beautiful-life-spray/',
    en: '/collection/united-states/rency/life-is-beautiful-life-spray/',
    aliases: [
      '/coleccion/united-states/rency/life-is-beautiful-life-spray/',
      '/coleccion/estados-unidos/renci/life-is-beautiful-life-spray/',
      '/collection/united-states/renci/life-is-beautiful-life-spray/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/rency/trump-never-surrender/',
    en: '/collection/united-states/rency/trump-never-surrender/',
    aliases: [
      '/coleccion/united-states/rency/trump-never-surrender/',
      '/coleccion/estados-unidos/renci/trump-never-surrender/',
      '/collection/united-states/renci/trump-never-surrender/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/rency/warhol-basquiat-life-is-beautiful/',
    en: '/collection/united-states/rency/warhol-basquiat-life-is-beautiful/',
    aliases: [
      '/coleccion/united-states/rency/warhol-basquiat-life-is-beautiful/',
      '/coleccion/estados-unidos/renci/warhol-basquiat-life-is-beautiful/',
      '/collection/united-states/renci/warhol-basquiat-life-is-beautiful/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/rency/pele-the-beautiful-game/',
    en: '/collection/united-states/rency/pele-the-beautiful-game/',
    aliases: [
      '/coleccion/united-states/rency/pele-the-beautiful-game/',
      '/coleccion/estados-unidos/renci/pele-the-beautiful-game/',
      '/collection/united-states/renci/pele-the-beautiful-game/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/rency/messi-you-have-to-fight-to-reach-your-dream/',
    en: '/collection/united-states/rency/messi-you-have-to-fight-to-reach-your-dream/',
    aliases: [
      '/coleccion/united-states/rency/messi-you-have-to-fight-to-reach-your-dream/',
      '/coleccion/estados-unidos/renci/messi-you-have-to-fight-to-reach-your-dream/',
      '/collection/united-states/renci/messi-you-have-to-fight-to-reach-your-dream/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/rency/',
    en: '/collection/united-states/rency/',
    aliases: [
      '/coleccion/united-states/rency/',
      '/coleccion/estados-unidos/renci/',
      '/collection/united-states/renci/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/billete-prueba-giori-lincoln-memorial/',
    en: '/collection/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
    aliases: [
      '/coleccion/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
      '/coleccion/estados-unidos/miscelaneos/nota-prueba-giori-lincoln-memorial/',
    ],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/1-dolar-serie-2006-dallas-wheres-george/',
    en: '/collection/united-states/miscellaneous/1-dollar-series-2006-dallas-wheres-george/',
    aliases: ['/coleccion/united-states/miscellaneous/1-dollar-series-2006-dallas-wheres-george/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/1-dolar-ringling-bros-a2002/',
    en: '/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/1-dollar-ringling-bros-a2002/',
    aliases: ['/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/1-dollar-ringling-bros-a2002/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/10-centavos-chas-ringling-a2844/',
    en: '/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/10-cents-chas-ringling-a2844/',
    aliases: ['/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/10-cents-chas-ringling-a2844/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/15-centavos-al-t-ringling-a2819/',
    en: '/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/15-cents-al-t-ringling-a2819/',
    aliases: ['/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/15-cents-al-t-ringling-a2819/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/50-centavos-a-c-ringling-a1054/',
    en: '/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/50-cents-a-c-ringling-a1054/',
    aliases: ['/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/50-cents-a-c-ringling-a1054/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/5-centavos-john-ringling-a4895/',
    en: '/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/5-cents-john-ringling-a4895/',
    aliases: ['/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/5-cents-john-ringling-a4895/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/',
    en: '/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/',
    aliases: ['/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/'],
  },
  {
    es: '/coleccion/estados-unidos/miscelaneos/',
    en: '/collection/united-states/miscellaneous/',
    aliases: ['/coleccion/united-states/miscellaneous/'],
  },
  {
    es: '/coleccion/estados-unidos/moneda-colonial/',
    en: '/collection/united-states/colonial-paper/',
    aliases: ['/coleccion/united-states/colonial-paper/'],
  },
  {
    es: '/coleccion/estados-unidos/serie-educativa-1896/',
    en: '/collection/united-states/educational-series-1896/',
    aliases: ['/coleccion/united-states/educational-series-1896/'],
  },
  {
    es: '/coleccion/estados-unidos/billetes-obsoletos/',
    en: '/collection/united-states/obsolete-notes/',
    aliases: ['/coleccion/united-states/obsolete-notes/'],
  },
  {
    es: '/coleccion/estados-unidos/',
    en: '/collection/united-states/',
    aliases: ['/coleccion/united-states/'],
  },
  {
    es: '/coleccion/filipinas/5-pesos-banco-nacional-1916/',
    en: '/collection/philippines/5-pesos-national-bank-1916/',
  },
  { es: '/coleccion/filipinas/', en: '/collection/philippines/' },
  {
    es: '/coleccion/puerto-rico/junta-central-1-peso-1869/',
    en: '/collection/puerto-rico/central-board-1-peso-1869/',
  },
  {
    es: '/coleccion/puerto-rico/junta-central-cuba-1869/',
    en: '/collection/puerto-rico/central-board-receipt-1869/',
  },
  {
    es: '/coleccion/puerto-rico/billete-de-canje-1-peso-1895/',
    en: '/collection/puerto-rico/1-peso-exchange-note-1895/',
  },
  {
    es: '/coleccion/puerto-rico/tesoreria-nacional-25-pesos-1813/',
    en: '/collection/puerto-rico/national-treasury-25-pesos-1813/',
  },
  {
    es: '/coleccion/ecuador/1-sucre-1901/',
    en: '/collection/ecuador/1-sucre-1901/',
  },
  {
    es: '/coleccion/ecuador/100-sucres-1993/',
    en: '/collection/ecuador/100-sucres-1993/',
  },
  {
    es: '/coleccion/ecuador/10-sucres-1983-specimen/',
    en: '/collection/ecuador/10-sucres-1983-specimen/',
  },
  {
    es: '/coleccion/mexico/1-peso-1970-calendario-azteca/',
    en: '/collection/mexico/1-peso-1970-calendario-azteca/',
  },
  { es: '/coleccion/notafilia/catalogo/', en: '/collection/notaphily/catalog/' },
  {
    es: '/coleccion/notafilia/moneda-prueba-giori/',
    en: '/collection/notaphily/giori-test-notes/',
    aliases: ['/collection/notaphily/giori-test-currency/'],
  },
  {
    es: '/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/',
    en: '/collection/notaphily/world-war-ii-emergency-banknotes/',
  },
  { es: '/coleccion/colombia/banca-libre/', en: '/collection/colombia/free-banking/' },
  { es: '/coleccion/colombia/catalogo/', en: '/collection/colombia/catalog/' },
  { es: '/coleccion/colombia-numismatica/2-escudos-bogota-nd-felipe-v/', en: '/collection/colombia-numismatics/2-escudos-bogota-nd-philip-v/' },
  { es: '/coleccion/colombia-numismatica/2-escudos-popayan-1791-p-sf/', en: '/collection/colombia-numismatics/2-escudos-popayan-1791-p-sf/' },
  { es: '/coleccion/colombia/independencia/', en: '/collection/colombia/independence/' },
  { es: '/coleccion/colombia/banco-nacional/', en: '/collection/colombia/banco-nacional/' },
  { es: '/coleccion/colombia/banco-central/', en: '/collection/colombia/banco-central/' },
  { es: '/coleccion/colombia/junta-conversion/', en: '/collection/colombia/conversion-board/' },
  { es: '/coleccion/colombia/banco-de-la-republica/', en: '/collection/colombia/banco-de-la-republica/' },
  { es: '/coleccion/colombia/familias-modernas/', en: '/collection/colombia/modern-families/' },
  { es: '/coleccion/colombia/tiquetes/', en: '/collection/colombia/tickets/' },
  { es: '/coleccion/colombia/errores/', en: '/collection/colombia/errors/' },
  { es: '/coleccion/colombia/bonos-politicos/', en: '/collection/colombia/political-bonds/' },
  { es: '/editorial/', en: '/editorial/' },
  { es: '/identificar/billetes-falsos/', en: '/identify/counterfeit-notes/' },
  { es: '/blog/como-se-valora-un-billete-colombiano/', en: '/blog/how-colombian-banknotes-are-valued/' },
  { es: '/blog/grados-deterioro-billete-colombiano/', en: '/blog/colombian-banknote-degradation-grades/' },
  { es: '/blog/errores-impresion-billete-50000-precio/', en: '/blog/printing-errors-50000-peso-note-price/' },
  { es: '/blog/cacique-calarca-trascendencia-numismatica/', en: '/blog/cacique-calarca-numismatic-afterlife/' },
  { es: '/blog/fidel-castro-en-billete-colombiano/', en: '/blog/fidel-castro-on-colombian-1000-peso-note/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-bogota-1795-nr-jj/', en: '/collection/colombia-numismatics/1-escudo-bogota-1795-nr-jj/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-bogota-1811-nr-jf/', en: '/collection/colombia-numismatics/1-escudo-bogota-1811-nr-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-bogota-1820-nr-jf/', en: '/collection/colombia-numismatics/1-escudo-bogota-1820-nr-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-popayan-1795-p-jf/', en: '/collection/colombia-numismatics/1-escudo-popayan-1795-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-popayan-1797-p-jf/', en: '/collection/colombia-numismatics/1-escudo-popayan-1797-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-popayan-1800-p-jf/', en: '/collection/colombia-numismatics/1-escudo-popayan-1800-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-popayan-1801-p-jf/', en: '/collection/colombia-numismatics/1-escudo-popayan-1801-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-bogota-1802-nr-jj/', en: '/collection/colombia-numismatics/1-escudo-bogota-1802-nr-jj/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-popayan-1806-p-jf/', en: '/collection/colombia-numismatics/1-escudo-popayan-1806-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-popayan-1808-p-jf/', en: '/collection/colombia-numismatics/1-escudo-popayan-1808-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-escudo-carlos-iv-popayan-1792-1808/', en: '/collection/colombia-numismatics/1-escudo-charles-iv-popayan-1792-1808/' },
  { es: '/coleccion/colombia-numismatica/casa-de-moneda-de-santa-fe-de-nuevo-reino/', en: '/collection/colombia-numismatics/santa-fe-de-nuevo-reino-mint/' },
  {
    es: '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/manzano_10_1901/',
    en: '/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/manzano_10_1901/',
    aliases: [
      '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/10-1901/',
      '/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/10-1901/',
    ],
  },
  {
    es: '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/',
    en: '/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/',
  },
  {
    es: '/coleccion/colombia-numismatica/fichas-de-hacienda/am-de-la-cuadra-una-mitad-1855/',
    en: '/collection/colombia-numismatics/hacienda-tokens/am-de-la-cuadra-una-mitad-1855/',
  },
  { es: '/coleccion/colombia-numismatica/fichas-de-hacienda/', en: '/collection/colombia-numismatics/hacienda-tokens/' },
  { es: '/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/', en: '/collection/colombia-numismatics/8-escudos-popayan-1801-p-jf/' },
  { es: '/coleccion/colombia-numismatica/1-real-bogota-1810-nr-jf/', en: '/collection/colombia-numismatics/1-real-bogota-1810-nr-jf/' },
  { es: '/coleccion/colombia-numismatica/8-reales-bogota-1821-ba-jf/', en: '/collection/colombia-numismatics/8-reales-bogota-1821-ba-jf/' },
  { es: '/coleccion/colombia-numismatica/1-peso-bogota-1826-jf/', en: '/collection/colombia-numismatics/1-peso-bogota-1826-jf/' },
  { es: '/coleccion/colombia-numismatica/2-reales-cartagena-1812-1814/', en: '/collection/colombia-numismatics/2-reales-cartagena-1812-1814/' },
  { es: '/coleccion/colombia-numismatica/5-centavos-lazareto-1901/', en: '/collection/colombia-numismatics/5-centavos-lazareto-1901/' },
  { es: '/coleccion/colombia-numismatica/10-centavos-lazareto-1901/', en: '/collection/colombia-numismatics/10-centavos-lazareto-1901/' },
  { es: '/coleccion/colombia-numismatica/2-centavos-lazareto-1921/', en: '/collection/colombia-numismatics/2-centavos-lazareto-1921/' },
  { es: '/coleccion/colombia-numismatica/50-centavos-lazareto-1921/', en: '/collection/colombia-numismatics/50-centavos-lazareto-1921/' },
  { es: '/coleccion/colombia-numismatica/50-centavos-santander-1902/', en: '/collection/colombia-numismatics/50-centavos-santander-1902/' },
  { es: '/coleccion/colombia-numismatica/20-centavos-santander-1902/', en: '/collection/colombia-numismatics/20-centavos-santander-1902/' },
  { es: '/coleccion/colombia-numismatica/10-centavos-santander-1902/', en: '/collection/colombia-numismatics/10-centavos-santander-1902/' },
  { es: '/coleccion/colombia-numismatica/50-centavos-1916-km193-1/', en: '/collection/colombia-numismatics/50-centavos-1916-km193-1/' },
  { es: '/coleccion/colombia-numismatica/coscojas-de-santander/', en: '/collection/colombia-numismatics/santander-coscojas/' },
  { es: '/coleccion/colombia-numismatica/catalogo/', en: '/collection/colombia-numismatics/catalog/' },
  { es: '/coleccion/colombia-numismatica/', en: '/collection/colombia-numismatics/' },
  {
    es: '/coleccion/polimero-mundial/asia/malasia/5-ringgit-abdul-rahman/',
    en: '/collection/world-polymer/asia/malaysia/5-ringgit-abdul-rahman/',
  },
  { es: '/coleccion/polimero-mundial/asia/malasia/', en: '/collection/world-polymer/asia/malaysia/' },
  { es: '/coleccion/polimero-mundial/asia/', en: '/collection/world-polymer/asia/' },
  {
    es: '/coleccion/polimero-mundial/europa/inglaterra/5-libras-churchill/',
    en: '/collection/world-polymer/europe/england/5-pounds-churchill/',
  },
  { es: '/coleccion/polimero-mundial/europa/inglaterra/', en: '/collection/world-polymer/europe/england/' },
  { es: '/coleccion/polimero-mundial/europa/', en: '/collection/world-polymer/europe/' },
  {
    es: '/coleccion/polimero-mundial/canada/5-dolares-laurier/',
    en: '/collection/world-polymer/canada/5-dollars-laurier/',
  },
  { es: '/coleccion/polimero-mundial/canada/', en: '/collection/world-polymer/canada/' },
  { es: '/coleccion/polimero-mundial/america-del-norte/', en: '/collection/world-polymer/north-america/' },
  { es: '/coleccion/polimero-mundial/', en: '/collection/world-polymer/' },
  { es: '/coleccion/paises-bajos-numismatica/', en: '/collection/netherlands-numismatics/' },
  { es: '/coleccion/estados-unidos-numismatica/fichas-hard-times/', en: '/collection/united-states-numismatics/hard-times-tokens/' },
  { es: '/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/', en: '/collection/united-states-numismatics/ht-34-1837-donkey-turtle/' },
  { es: '/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/', en: '/collection/united-states-numismatics/ht-181-circa-1835-boar-bristles/' },
  { es: '/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/', en: '/collection/united-states-numismatics/ht-10a-1834-running-boar/' },
  { es: '/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/', en: '/collection/united-states-numismatics/ht-16-1841-daniel-webster/' },
  { es: '/coleccion/estados-unidos-numismatica/medalla-1836-primera-acunacion-a-vapor/', en: '/collection/united-states-numismatics/medal-1836-first-steam-coinage/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/', en: '/collection/united-states-numismatics/1-dollar-trump-1776-2026/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-aguila-plata-1988/', en: '/collection/united-states-numismatics/1-dollar-american-silver-eagle-1988/' },
  { es: '/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/', en: '/collection/united-states-numismatics/2-50-dollars-1878-liberty-head/' },
  { es: '/coleccion/estados-unidos-numismatica/cuarto-de-aguila-indian-head-1908-1929/', en: '/collection/united-states-numismatics/indian-head-quarter-eagle-1908-1929/' },
  { es: '/coleccion/estados-unidos-numismatica/2-50-dolares-1908-cabeza-de-indio/', en: '/collection/united-states-numismatics/2-50-dollars-1908-indian-head/' },
  { es: '/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/', en: '/collection/united-states-numismatics/2-50-dollars-1912-indian-head/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/', en: '/collection/united-states-numismatics/1-dollar-gold-1856-large-head/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/', en: '/collection/united-states-numismatics/1-dollar-morgan-1878-cc/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/', en: '/collection/united-states-numismatics/1-dollar-morgan-1885-cc/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1891-cc/', en: '/collection/united-states-numismatics/1-dollar-morgan-1891-cc/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/', en: '/collection/united-states-numismatics/1-dollar-morgan-1893/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/', en: '/collection/united-states-numismatics/1-dollar-morgan-1893-cc/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/', en: '/collection/united-states-numismatics/1-dollar-morgan-1893-s/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1884-s/', en: '/collection/united-states-numismatics/1-dollar-morgan-1884-s/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/', en: '/collection/united-states-numismatics/1-dollar-morgan-1887-s/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883-cc/', en: '/collection/united-states-numismatics/1-dollar-morgan-1883-cc/' },
  { es: '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/', en: '/collection/united-states-numismatics/1-dollar-morgan-1883/' },
  {
    es: '/coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904/',
    en: '/collection/united-states-numismatics/morgan-silver-dollars-original-run-1878-1904/',
    aliases: ['/coleccion/united-states-numismatics/morgan-silver-dollars-original-run-1878-1904/'],
  },
  {
    es: '/coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026/',
    en: '/collection/united-states-numismatics/american-silver-eagle-1986-2026/',
    aliases: ['/coleccion/united-states-numismatics/american-silver-eagle-1986-2026/'],
  },
  { es: '/coleccion/estados-unidos-numismatica/', en: '/collection/united-states-numismatics/' },
  { es: '/coleccion/espana-numismatica/medio-escudo-madrid-1757-jb/', en: '/collection/spain-numismatics/half-escudo-madrid-1757-jb/' },
  { es: '/coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/', en: '/collection/spain-numismatics/2-escudos-seville-philip-ii-s-d/' },
  { es: '/coleccion/espana-numismatica/', en: '/collection/spain-numismatics/' },
  { es: '/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/cuarto-almud/', en: '/collection/puerto-rico-numismatics/hacienda-vega-redonda/cuarto-almud/' },
  { es: '/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/medio-almud/', en: '/collection/puerto-rico-numismatics/hacienda-vega-redonda/medio-almud/' },
  { es: '/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/un-almud/', en: '/collection/puerto-rico-numismatics/hacienda-vega-redonda/un-almud/' },
  { es: '/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/dos-almudes/', en: '/collection/puerto-rico-numismatics/hacienda-vega-redonda/dos-almudes/' },
  { es: '/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/', en: '/collection/puerto-rico-numismatics/hacienda-vega-redonda/' },
  { es: '/coleccion/puerto-rico-numismatica/1-peso-1895-pgv/', en: '/collection/puerto-rico-numismatics/1-peso-1895-pgv/' },
  { es: '/coleccion/puerto-rico-numismatica/40-centavos-1896-pgv/', en: '/collection/puerto-rico-numismatics/40-centavos-1896-pgv/' },
  { es: '/coleccion/puerto-rico-numismatica/20-centavos-1895-pgv/', en: '/collection/puerto-rico-numismatics/20-centavos-1895-pgv/' },
  { es: '/coleccion/puerto-rico-numismatica/10-centavos-alfonso-xiii-pgv/', en: '/collection/puerto-rico-numismatics/10-centavos-alfonso-xiii-pgv/' },
  { es: '/coleccion/puerto-rico-numismatica/', en: '/collection/puerto-rico-numismatics/' },
  {
    es: '/coleccion/liberia-numismatica/20-dolares-1997-dragon-hong-kong/',
    en: '/collection/liberia-numismatics/20-dollars-1997-dragon-hong-kong/',
  },
  { es: '/coleccion/liberia-numismatica/', en: '/collection/liberia-numismatics/' },
  {
    es: '/coleccion/fiyi-numismatica/1-dolar-2018-tapa-coca-cola/',
    en: '/collection/fiji-numismatics/1-dollar-2018-coca-cola-bottle-cap/',
  },
  { es: '/coleccion/fiyi-numismatica/', en: '/collection/fiji-numismatics/' },
  { es: '/coleccion/paises-bajos/', en: '/collection/netherlands/' },
  {
    es: '/coleccion/numismatica/numismatica-de-los-lazaretos/',
    en: '/collection/numismatics/numismatics-of-the-lazarettos/',
  },
  { es: '/coleccion/numismatica/', en: '/collection/numismatics/' },
  { es: '/coleccion/notafilia/', en: '/collection/notaphily/' },
  { es: '/coleccion/espana/', en: '/collection/spain/' },
  { es: '/coleccion/', en: '/collection/' },
  { es: '/glosario/', en: '/glossary/' },
  { es: '/noticias/', en: '/news/' },
  { es: '/contacto/', en: '/contact/' },
  { es: '/acerca-de/', en: '/about/' },
  {
    es: '/notofilia-vs-catalogos-billetes-colombianos/',
    en: '/notofilia-vs-colombian-banknote-catalogs/',
  },
  { es: '/buscar/', en: '/search/' },
  { es: '/identificar/', en: '/identify/' },
  { es: '/herramientas/numeracion-especial/', en: '/tools/fancy-serial-checker/' },
  { es: '/politica-privacidad-cookies/', en: '/privacy-cookies/' },
  { es: '/blog/mejores-empresas-certificacion-monedas-billetes/', en: '/blog/best-coin-and-banknote-grading-companies/' },
  { es: '/blog/mylar-si-plastico-no-como-guardar-billetes/', en: '/blog/mylar-yes-plastic-no-how-to-store-banknotes/' },
  { es: '/blog/tres-imprentas-misterio-pie-imprenta-billetes-colombianos/', en: '/blog/three-imprints-colombian-banknote-printer/' },
  { es: '/blog/como-empezar-coleccion-billetes/', en: '/blog/how-to-start-a-banknote-collection/' },
  { es: '/blog/como-identificar-billetes-falsos/', en: '/blog/how-to-identify-counterfeit-banknotes/' },
  { es: '/blog/diferencia-numismatica-notafilia/', en: '/blog/difference-between-numismatics-and-notaphily/' },
  { es: '/blog/numeros-serie-especiales-billetes/', en: '/blog/special-serial-numbers-on-banknotes/' },
  { es: '/blog/origenes-banca-comercial-colombia-banca-libre/', en: '/blog/origins-of-commercial-banking-colombia-free-banking/' },
  { es: '/blog/origenes-banca-comercial-puerto-rico/', en: '/blog/origins-of-commercial-banking-puerto-rico/' },
  { es: '/blog/personajes-billetes-colombia/', en: '/blog/figures-on-colombian-banknotes/' },
];

const PAIRS_BY_LENGTH = [...PATH_PREFIX_PAIRS].sort(
  (a, b) => Math.max(b.es.length, b.en.length) - Math.max(a.es.length, a.en.length),
);

export function stripEnPrefix(path: string): string {
  return path.replace(/^\/en(?=\/|$)/, '') || '/';
}

export function ensureTrailingSlash(path: string): string {
  if (path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

function splitHash(path: string): { pathname: string; hash: string; search: string } {
  const hashIndex = path.indexOf('#');
  const withHash = hashIndex === -1 ? path : path.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex);
  const searchIndex = withHash.indexOf('?');
  if (searchIndex === -1) return { pathname: withHash, hash, search: '' };
  return { pathname: withHash.slice(0, searchIndex), search: withHash.slice(searchIndex), hash };
}

import { rewriteContentLastSegment } from './content-slugs.ts';

export function rewriteUnprefixedPath(pathname: string, locale: Locale): string {
  if (pathname === '/' || pathname === '') return '/';
  const slashed = ensureTrailingSlash(pathname.startsWith('/') ? pathname : `/${pathname}`);

  let rewritten = slashed;
  for (const { es, en, aliases = [] } of PAIRS_BY_LENGTH) {
    if (slashed === es || slashed.startsWith(es)) {
      rewritten = locale === 'en' ? `${en}${slashed.slice(es.length)}` : slashed;
      break;
    }
    if (slashed === en || slashed.startsWith(en)) {
      rewritten = locale === 'es' ? `${es}${slashed.slice(en.length)}` : slashed;
      break;
    }
    let aliasHit = false;
    for (const alias of aliases) {
      if (slashed === alias || slashed.startsWith(alias)) {
        const rest = slashed.slice(alias.length);
        rewritten = locale === 'en' ? `${en}${rest}` : `${es}${rest}`;
        aliasHit = true;
        break;
      }
    }
    if (aliasHit) break;
  }

  return rewriteContentLastSegment(rewritten, locale);
}

export function localizePath(path: string, locale: Locale): string {
  if (path.startsWith('http')) return path;
  const { pathname, hash, search } = splitHash(path);
  const unprefixed = stripEnPrefix(pathname);
  const rewritten = rewriteUnprefixedPath(unprefixed, locale);
  const suffix = `${search}${hash}`;
  if (locale === 'es') return `${rewritten}${suffix}`;
  if (rewritten === '/') return `/en/${suffix}`;
  return `/en${rewritten}${suffix}`;
}

export function otherLocalePath(path: string, locale: Locale): string {
  return localizePath(path, locale === 'es' ? 'en' : 'es');
}

/** Legacy English URLs that must 301 to the translated tree. */
export function englishRedirects(): Record<string, string> {
  const redirects: Record<string, string> = {};
  const seen = new Set<string>();

  const add = (from: string, to: string) => {
    if (from === to || seen.has(from)) return;
    seen.add(from);
    redirects[from] = to;
  };

  const legacyEnglishPrefixes = [
    '/en/coleccion/estados-unidos/10-dolares-sello-amarillo-1934a-estrella/',
    '/en/coleccion/united-states/10-dollars-yellow-seal-1934a-star/',
    '/en/coleccion/estados-unidos/1-dolar-sello-amarillo-1935a-c78095129c/',
    '/en/coleccion/united-states/1-dollar-yellow-seal-1935a-c78095129c/',
    '/en/coleccion/estados-unidos/1-dolar-experimental-r-1935a/',
    '/en/coleccion/united-states/1-dollar-r-experimental-1935a/',
    '/en/coleccion/estados-unidos/1-dolar-experimental-s-1935a/',
    '/en/coleccion/united-states/1-dollar-s-experimental-1935a/',
    '/en/coleccion/estados-unidos/1-dolar-sello-amarillo-1935a/',
    '/en/coleccion/united-states/1-dollar-yellow-seal-1935a/',
    '/en/coleccion/estados-unidos/1-dolar-hawaii-1935a/',
    '/en/coleccion/united-states/1-dollar-hawaii-1935a/',
    '/en/coleccion/estados-unidos/20-dolares-hawaii-1934a/',
    '/en/coleccion/united-states/20-dollars-hawaii-1934a/',
    '/en/coleccion/estados-unidos/5-dolares-hawaii-1934a/',
    '/en/coleccion/united-states/5-dollars-hawaii-1934a/',
    '/en/coleccion/estados-unidos/10-dolares-hawaii-1934a/',
    '/en/coleccion/united-states/10-dollars-hawaii-1934a/',
    '/en/coleccion/estados-unidos/1-dolar-certificado-plata-1896/',
    '/en/coleccion/united-states/1-dollar-silver-certificate-1896/',
    '/en/coleccion/estados-unidos/2-dolares-certificado-plata-1896/',
    '/en/coleccion/united-states/2-dollars-silver-certificate-1896/',
    '/en/coleccion/estados-unidos/5-dolares-certificado-plata-1896/',
    '/en/coleccion/united-states/5-dollars-silver-certificate-1896/',
    '/en/coleccion/estados-unidos/1-dolar-certificado-plata-1928/',
    '/en/coleccion/united-states/1-dollar-silver-certificate-1928/',
    '/en/coleccion/estados-unidos/1-dolar-certificado-plata-1928a/',
    '/en/coleccion/united-states/1-dollar-silver-certificate-1928a/',
    '/en/coleccion/estados-unidos/1-dolar-serie-1928/',
    '/en/coleccion/united-states/1-dollar-series-1928/',
    '/en/coleccion/estados-unidos/5-dolares-serie-1963-estrella/',
    '/en/coleccion/united-states/5-dollars-series-1963-star/',
    '/en/coleccion/estados-unidos/1-dolar-certificado-plata-1957b/',
    '/en/coleccion/united-states/1-dollar-silver-certificate-1957b/',
    '/en/coleccion/estados-unidos/1-dolar-certificado-plata-1935a/',
    '/en/coleccion/united-states/1-dollar-silver-certificate-1935a/',
    '/en/coleccion/estados-unidos/1-dolar-certificado-plata-1935c-estrella/',
    '/en/coleccion/united-states/1-dollar-silver-certificate-1935c-star/',
    '/en/coleccion/estados-unidos/1-dolar-serie-2003-atlanta/',
    '/en/coleccion/estados-unidos/2-dolares-serie-2003-san-luis/',
    '/en/coleccion/estados-unidos/2-dolares-serie-2003-minneapolis/',
    '/en/coleccion/united-states/2-dollars-series-2003-minneapolis/',
    '/en/coleccion/estados-unidos/1-dolar-state-bank-new-brunswick/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934-chicago/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934a-chicago/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934a-cleveland/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934a-filadelfia/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934a-nueva-york/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934c-kansas-city/',
    '/en/coleccion/estados-unidos/10-dolares-serie-1934d-richmond/',
    '/en/coleccion/estados-unidos/1000-dolares-serie-1934a-nueva-york/',
    '/en/coleccion/estados-unidos/500-dolares-serie-1934a-nueva-york/',
    '/en/coleccion/estados-unidos/20-dolares-confederados-1864/',
    '/en/coleccion/estados-unidos/5-dolares-city-bank-new-haven/',
    '/en/coleccion/estados-unidos/10-centavos-fraccional-1874/',
    '/en/coleccion/united-states/10-cents-fractional-currency-1874/',
    '/en/coleccion/estados-unidos/15-centavos-fraccional-1869/',
    '/en/coleccion/united-states/15-cents-fractional-currency-1869/',
    '/en/coleccion/estados-unidos/5-dolares-continental-1779/',
    '/en/coleccion/estados-unidos/5-chelines-pensilvania-1773/',
    '/en/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/',
    '/en/coleccion/estados-unidos/20-chelines-connecticut-1780/',
    '/en/coleccion/estados-unidos/6-chelines-nueva-jersey-1776/',
    '/en/coleccion/estados-unidos/5-dolares-confederados-1864/',
    '/en/coleccion/estados-unidos/10-dolares-confederados-1864/',
    '/en/coleccion/united-states/1-dollar-series-2003-atlanta/',
    '/en/coleccion/united-states/1-dollar-state-bank-new-brunswick/',
    '/en/coleccion/estados-unidos/mpc/5-centavos-serie-481/',
    '/en/coleccion/estados-unidos/mpc/',
    '/en/coleccion/estados-unidos/mpc-vietnam/20-dolares-serie-692/',
    '/en/coleccion/estados-unidos/mpc-vietnam/5-dolares-serie-661/',
    '/en/coleccion/united-states/10-dollars-series-1934-chicago/',
    '/en/coleccion/united-states/10-dollars-series-1934a-chicago/',
    '/en/coleccion/united-states/10-dollars-series-1934a-cleveland/',
    '/en/coleccion/united-states/10-dollars-series-1934a-philadelphia/',
    '/en/coleccion/united-states/10-dollars-series-1934a-new-york/',
    '/en/coleccion/united-states/10-dollars-series-1934c-kansas-city/',
    '/en/coleccion/united-states/10-dollars-series-1934d-richmond/',
    '/en/coleccion/united-states/1000-dollars-series-1934a-new-york/',
    '/en/coleccion/united-states/500-dollars-series-1934a-new-york/',
    '/en/coleccion/united-states/20-dollars-confederate-1864/',
    '/en/coleccion/united-states/5-dollars-city-bank-new-haven/',
    '/en/coleccion/united-states/5-dollars-continental-1779/',
    '/en/coleccion/united-states/5-shillings-pennsylvania-1773/',
    '/en/coleccion/united-states/2-shillings-6-pence-pennsylvania-1773/',
    '/en/coleccion/united-states/20-shillings-connecticut-1780/',
    '/en/coleccion/united-states/6-shillings-new-jersey-1776/',
    '/en/coleccion/united-states/5-dollars-confederate-1864/',
    '/en/coleccion/united-states/10-dollars-confederate-1864/',
    '/en/coleccion/estados-unidos/mpc-vietnam/10-dolares-serie-641/',
    '/en/coleccion/estados-unidos/mpc-vietnam/1-dolar-serie-681/',
    '/en/coleccion/estados-unidos/rency/life-is-beautiful-life-spray/',
    '/en/coleccion/estados-unidos/rency/trump-never-surrender/',
    '/en/coleccion/estados-unidos/rency/warhol-basquiat-life-is-beautiful/',
    '/en/coleccion/estados-unidos/rency/pele-the-beautiful-game/',
    '/en/coleccion/estados-unidos/rency/messi-you-have-to-fight-to-reach-your-dream/',
    '/en/coleccion/estados-unidos/rency/',
    '/en/coleccion/estados-unidos/moneda-colonial/',
    '/en/coleccion/estados-unidos/serie-educativa-1896/',
    '/en/coleccion/estados-unidos/billetes-obsoletos/',
    '/en/coleccion/estados-unidos/miscelaneos/billete-prueba-giori-lincoln-memorial/',
    '/en/coleccion/estados-unidos/miscelaneos/nota-prueba-giori-lincoln-memorial/',
    '/en/coleccion/estados-unidos/miscelaneos/1-dolar-serie-2006-dallas-wheres-george/',
    '/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/1-dolar-ringling-bros-a2002/',
    '/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/10-centavos-chas-ringling-a2844/',
    '/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/15-centavos-al-t-ringling-a2819/',
    '/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/50-centavos-a-c-ringling-a1054/',
    '/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/5-centavos-john-ringling-a4895/',
    '/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/',
    '/en/coleccion/estados-unidos/miscelaneos/',
    '/en/coleccion/estados-unidos/mpc-vietnam/',
    '/en/coleccion/estados-unidos/',
    '/en/coleccion/united-states/mpc/5-cents-series-481/',
    '/en/coleccion/united-states/mpc/',
    '/en/coleccion/united-states/mpc-vietnam/20-dollars-series-692/',
    '/en/coleccion/united-states/mpc-vietnam/5-dollars-series-661/',
    '/en/coleccion/united-states/mpc-vietnam/10-dollars-series-641/',
    '/en/coleccion/united-states/mpc-vietnam/1-dollar-series-681/',
    '/en/coleccion/united-states/rency/life-is-beautiful-life-spray/',
    '/en/coleccion/united-states/rency/trump-never-surrender/',
    '/en/coleccion/united-states/rency/warhol-basquiat-life-is-beautiful/',
    '/en/coleccion/united-states/rency/pele-the-beautiful-game/',
    '/en/coleccion/united-states/rency/messi-you-have-to-fight-to-reach-your-dream/',
    '/en/coleccion/united-states/rency/',
    '/en/coleccion/united-states/colonial-paper/',
    '/en/coleccion/united-states/educational-series-1896/',
    '/en/coleccion/united-states/obsolete-notes/',
    '/en/coleccion/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
    '/en/coleccion/united-states/miscellaneous/1-dollar-series-2006-dallas-wheres-george/',
    '/en/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/1-dollar-ringling-bros-a2002/',
    '/en/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/10-cents-chas-ringling-a2844/',
    '/en/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/15-cents-al-t-ringling-a2819/',
    '/en/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/5-cents-john-ringling-a4895/',
    '/en/coleccion/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/',
    '/en/coleccion/united-states/miscellaneous/',
    '/en/coleccion/united-states/mpc-vietnam/',
    '/en/coleccion/united-states/',
    '/en/coleccion/filipinas/1-peso/',
    '/en/coleccion/filipinas/2-pesos/',
    '/en/coleccion/filipinas/5-pesos/',
    '/en/coleccion/filipinas/5-pesos-banco-nacional-1916/',
    '/en/coleccion/filipinas/20-pesos/',
    '/en/coleccion/filipinas/',
    '/en/coleccion/colombia-numismatica/2-escudos-bogota-nd-felipe-v/',
    '/en/coleccion/colombia-numismatica/2-escudos-popayan-1791-p-sf/',
    '/en/coleccion/colombia-numismatica/1-escudo-bogota-1795-nr-jj/',
    '/en/coleccion/colombia-numismatica/1-escudo-bogota-1811-nr-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-bogota-1820-nr-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-popayan-1795-p-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-popayan-1797-p-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-popayan-1800-p-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-popayan-1801-p-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-bogota-1802-nr-jj/',
    '/en/coleccion/colombia-numismatica/1-escudo-popayan-1806-p-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-popayan-1808-p-jf/',
    '/en/coleccion/colombia-numismatica/1-escudo-carlos-iv-popayan-1792-1808/',
    '/en/coleccion/colombia-numismatica/casa-de-moneda-de-santa-fe-de-nuevo-reino/',
    '/en/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/10-1901/',
    '/en/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/manzano_10_1901/',
    '/en/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/',
    '/en/coleccion/colombia-numismatica/fichas-de-hacienda/',
    '/en/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/',
    '/en/coleccion/colombia-numismatica/1-real-bogota-1810-nr-jf/',
    '/en/coleccion/colombia-numismatica/8-reales-bogota-1821-ba-jf/',
    '/en/coleccion/colombia-numismatica/1-peso-bogota-1826-jf/',
    '/en/coleccion/colombia-numismatica/2-reales-cartagena-1812-1814/',
    '/en/coleccion/colombia-numismatica/1-4-real-santa-marta-1820/',
    '/en/coleccion/colombia-numismatica/5-centavos-lazareto-1901/',
    '/en/coleccion/colombia-numismatica/10-centavos-lazareto-1901/',
    '/en/coleccion/colombia-numismatica/2-centavos-lazareto-1921/',
    '/en/coleccion/colombia-numismatica/50-centavos-lazareto-1921/',
    '/en/coleccion/colombia-numismatica/50-centavos-santander-1902/',
    '/en/coleccion/colombia-numismatica/20-centavos-santander-1902/',
    '/en/coleccion/colombia-numismatica/10-centavos-santander-1902/',
    '/en/coleccion/colombia-numismatica/50-centavos-1916-km193-1/',
    '/en/coleccion/colombia-numismatica/coscojas-de-santander/',
    '/en/coleccion/colombia-numismatica/catalogo/',
    '/en/coleccion/colombia-numismatica/',
    '/en/coleccion/colombia/catalogo/',
    '/en/coleccion/polimero-mundial/asia/malasia/5-ringgit-abdul-rahman/',
    '/en/coleccion/polimero-mundial/asia/malasia/',
    '/en/coleccion/polimero-mundial/asia/',
    '/en/coleccion/polimero-mundial/europa/inglaterra/5-libras-churchill/',
    '/en/coleccion/polimero-mundial/europa/inglaterra/',
    '/en/coleccion/polimero-mundial/europa/',
    '/en/coleccion/polimero-mundial/canada/5-dolares-laurier/',
    '/en/coleccion/polimero-mundial/canada/',
    '/en/coleccion/polimero-mundial/america-del-norte/',
    '/en/coleccion/polimero-mundial/',
    '/en/coleccion/paises-bajos/',
    '/en/coleccion/numismatica/',
    '/en/coleccion/notafilia/catalogo/',
    '/en/coleccion/notafilia/',
    '/en/coleccion/espana/',
    '/en/coleccion/china/100-yuan/',
    '/en/coleccion/china/',
    '/en/coleccion/colombia/banca-libre/',
    '/en/coleccion/colombia/5-pesos-rio-hacha-1883/',
    '/en/coleccion/colombia/5-pesos-banco-hipotecario-1881/',
    '/en/coleccion/colombia/1-peso-tolima-1901/',
    '/en/coleccion/colombia/1-peso-oro-1940/',
    '/en/coleccion/colombia/1-peso-oro-1945/',
    '/en/coleccion/colombia/medio-peso-oro-1953/',
    '/en/coleccion/colombia/1-peso-oro-1954/',
    '/en/coleccion/colombia/1-peso-oro-1959/',
    '/en/coleccion/colombia/1-peso-oro-1959-1977/',
    '/en/coleccion/colombia/1-peso-oro-1973/',
    '/en/coleccion/colombia/1-peso-oro-1974/',
    '/en/coleccion/colombia/10-pesos-oro-1943/',
    '/en/coleccion/colombia/5-pesos-oro-1960/',
    '/en/coleccion/colombia/5-pesos-oro-1979/',
    '/en/coleccion/colombia/5-pesos-oro-1980/',
    '/en/coleccion/colombia/2-pesos-oro-1944/',
    '/en/coleccion/colombia/2-pesos-oro-1955/',
    '/en/coleccion/colombia/2-pesos-oro-1977/',
    '/en/coleccion/colombia/500-pesos-oro-1977/',
    '/en/coleccion/colombia/10-pesos-oro-1976/',
    '/en/coleccion/colombia/10-pesos-oro-1979/',
    '/en/coleccion/colombia/10-pesos-oro-1980-00000100/',
    '/en/coleccion/colombia/20-pesos-oro-1983/',
    '/en/coleccion/colombia/50-pesos-oro-1974/',
    '/en/coleccion/colombia/50-pesos-oro-1984/',
    '/en/coleccion/colombia/100-pesos-oro-1980/',
    '/en/coleccion/colombia/100-pesos-oro-1980-08648220/',
    '/en/coleccion/colombia/200-pesos-oro-1989/',
    '/en/coleccion/colombia/1000-pesos-oro-1979/',
    '/en/coleccion/colombia/1000-pesos-2010/',
    '/en/coleccion/colombia/1000-pesos-2009/',
    '/en/coleccion/colombia/2000-pesos-oro-1983/',
    '/en/coleccion/colombia/5000-pesos-oro-1992/',
    '/en/coleccion/colombia/5000-pesos-oro-1993/',
    '/en/coleccion/colombia/10000-pesos-1994/',
    '/en/coleccion/colombia/2000-pesos-2008/',
    '/en/coleccion/colombia/2000-pesos-2009/',
    '/en/coleccion/colombia/20000-pesos-2017/',
    '/en/coleccion/colombia/2000-pesos-2015/',
    '/en/coleccion/colombia/1000-pesos-error-2000/',
    '/en/coleccion/colombia/1000-pesos-error-2008/',
    '/en/coleccion/colombia/1000-pesos-error-2011/',
    '/en/coleccion/colombia/5000-pesos-error-2010/',
    '/en/coleccion/colombia/50000-pesos-error-2008/',
    '/en/coleccion/colombia/50000-pesos-error-2015/',
    '/en/coleccion/colombia/tiquete-estudiantil-15-centavos/',
    '/en/coleccion/colombia/bono-reconquista-del-poder-10-pesos-serie-c-2380/',
    '/en/coleccion/colombia/independencia/',
    '/en/coleccion/colombia/banca-libre/',
    '/en/coleccion/colombia/banco-nacional/',
    '/en/coleccion/colombia/banco-central/',
    '/en/coleccion/colombia/junta-conversion/',
    '/en/coleccion/colombia/banco-de-la-republica/',
    '/en/coleccion/colombia/familias-modernas/',
    '/en/coleccion/colombia/tiquetes/',
    '/en/coleccion/colombia/errores/',
    '/en/coleccion/colombia/bonos-politicos/',
    '/en/identificar/billetes-falsos/',
    '/en/blog/como-se-valora-un-billete-colombiano/',
    '/en/blog/grados-deterioro-billete-colombiano/',
    '/en/blog/errores-impresion-billete-50000-precio/',
    '/en/blog/cacique-calarca-trascendencia-numismatica/',
    '/en/blog/fidel-castro-en-billete-colombiano/',
    '/en/coleccion/colombia/',
    '/en/coleccion/ecuador/1-sucre-1901/',
    '/en/coleccion/ecuador/100-sucres-1993/',
    '/en/coleccion/ecuador/10-sucres-1983-specimen/',
    '/en/coleccion/ecuador/',
    '/en/coleccion/mexico/1-peso-1970-calendario-azteca/',
    '/en/coleccion/mexico/',
    '/en/coleccion/guatemala/',
    '/en/coleccion/lazarettos/',
    '/en/coleccion/numismatica/numismatica-de-los-lazaretos/',
    '/en/coleccion/puerto-rico/junta-central-cuba-1869/',
    '/en/coleccion/puerto-rico/junta-central-1-peso-1869/',
    '/en/coleccion/puerto-rico/billete-de-canje-1-peso-1895/',
    '/en/coleccion/puerto-rico/tesoreria-nacional-25-pesos-1813/',
    '/en/coleccion/puerto-rico/',
    '/en/coleccion/',
    '/en/glosario/',
    '/en/noticias/',
    '/en/contacto/',
    '/en/acerca-de/',
    '/en/buscar/',
    '/en/identificar/',
    '/en/herramientas/numeracion-especial/',
    '/en/politica-privacidad-cookies/',
    '/en/coleccion/paises-bajos-numismatica/ducado-utrecht-1761/',
    '/en/coleccion/paises-bajos-numismatica/',
    '/en/paises-bajos-numismatica/ducado-utrecht-1761/',
    '/en/paises-bajos-numismatica/',
    '/en/coleccion/estados-unidos-numismatica/fichas-hard-times/',
    '/en/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/',
    '/en/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/',
    '/en/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/',
    '/en/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/',
    '/en/coleccion/estados-unidos-numismatica/medalla-1836-primera-acunacion-a-vapor/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-aguila-plata-1988/',
    '/en/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/',
    '/en/coleccion/estados-unidos-numismatica/cuarto-de-aguila-indian-head-1908-1929/',
    '/en/coleccion/estados-unidos-numismatica/2-50-dolares-1908-cabeza-de-indio/',
    '/en/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1891-cc/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1884-s/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883-cc/',
    '/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/',
    '/en/coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904/',
    '/en/coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026/',
    '/en/coleccion/estados-unidos-numismatica/',
    '/en/coleccion/espana-numismatica/medio-escudo-madrid-1757-jb/',
    '/en/coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/',
    '/en/coleccion/espana-numismatica/',
    '/en/espana-numismatica/medio-escudo-madrid-1757-jb/',
    '/en/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/',
    '/en/espana-numismatica/',
    '/en/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/cuarto-almud/',
    '/en/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/medio-almud/',
    '/en/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/un-almud/',
    '/en/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/dos-almudes/',
    '/en/coleccion/puerto-rico-numismatica/hacienda-vega-redonda/',
    '/en/puerto-rico-numismatica/hacienda-vega-redonda/cuarto-almud/',
    '/en/puerto-rico-numismatica/hacienda-vega-redonda/medio-almud/',
    '/en/puerto-rico-numismatica/hacienda-vega-redonda/un-almud/',
    '/en/puerto-rico-numismatica/hacienda-vega-redonda/dos-almudes/',
    '/en/puerto-rico-numismatica/hacienda-vega-redonda/',
    '/en/coleccion/puerto-rico-numismatica/1-peso-1895-pgv/',
    '/en/coleccion/puerto-rico-numismatica/40-centavos-1896-pgv/',
    '/en/coleccion/puerto-rico-numismatica/20-centavos-1895-pgv/',
    '/en/coleccion/puerto-rico-numismatica/10-centavos-alfonso-xiii-pgv/',
    '/en/coleccion/puerto-rico-numismatica/',
    '/en/puerto-rico-numismatica/1-peso-1895-pgv/',
    '/en/puerto-rico-numismatica/40-centavos-1896-pgv/',
    '/en/puerto-rico-numismatica/20-centavos-1895-pgv/',
    '/en/puerto-rico-numismatica/10-centavos-alfonso-xiii-pgv/',
    '/en/puerto-rico-numismatica/',
    '/en/coleccion/liberia-numismatica/20-dolares-1997-dragon-hong-kong/',
    '/en/coleccion/liberia-numismatica/',
    '/en/liberia-numismatica/20-dolares-1997-dragon-hong-kong/',
    '/en/liberia-numismatica/',
    '/en/coleccion/fiyi-numismatica/1-dolar-2018-tapa-coca-cola/',
    '/en/coleccion/fiyi-numismatica/',
    '/en/fiyi-numismatica/1-dolar-2018-tapa-coca-cola/',
    '/en/fiyi-numismatica/',
    '/en/coleccion/united-states-numismatics/hard-times-tokens/',
    '/en/coleccion/united-states-numismatics/ht-34-1837-donkey-turtle/',
    '/en/coleccion/united-states-numismatics/ht-181-circa-1835-boar-bristles/',
    '/en/coleccion/united-states-numismatics/ht-10a-1834-running-boar/',
    '/en/coleccion/united-states-numismatics/ht-16-1841-daniel-webster/',
    '/en/coleccion/united-states-numismatics/medal-1836-first-steam-coinage/',
    '/en/coleccion/united-states-numismatics/1-dollar-trump-1776-2026/',
    '/en/coleccion/united-states-numismatics/2-50-dollars-1878-liberty-head/',
    '/en/coleccion/united-states-numismatics/2-50-dollars-1908-indian-head/',
    '/en/coleccion/united-states-numismatics/2-50-dollars-1912-indian-head/',
    '/en/coleccion/united-states-numismatics/1-dollar-gold-1856-large-head/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1878-cc/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1884-s/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1887-s/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1883-cc/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1883/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1885-cc/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1891-cc/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1893/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1893-cc/',
    '/en/coleccion/united-states-numismatics/1-dollar-morgan-1893-s/',
    '/en/coleccion/united-states-numismatics/morgan-silver-dollars-original-run-1878-1904/',
    '/en/coleccion/united-states-numismatics/american-silver-eagle-1986-2026/',
    '/en/coleccion/united-states-numismatics/',
    '/en/blog/mejores-empresas-certificacion-monedas-billetes/',
    '/en/blog/mylar-si-plastico-no-como-guardar-billetes/',
    '/en/blog/tres-imprentas-misterio-pie-imprenta-billetes-colombianos/',
    '/en/blog/como-empezar-coleccion-billetes/',
    '/en/blog/como-identificar-billetes-falsos/',
    '/en/blog/diferencia-numismatica-notafilia/',
    '/en/blog/numeros-serie-especiales-billetes/',
    '/en/blog/origenes-banca-comercial-colombia-banca-libre/',
    '/en/blog/origenes-banca-comercial-puerto-rico/',
    '/en/blog/personajes-billetes-colombia/',
    '/en/coleccion/notafilia/moneda-prueba-giori/',
    '/en/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/',
    '/en/collection/notaphily/giori-test-currency/',
  ];

  for (const from of legacyEnglishPrefixes) {
    add(from, localizePath(from, 'en'));
  }

  // Retired tools hub. The fancy-serial checker is the page that remains.
  add('/en/herramientas/', '/en/tools/fancy-serial-checker/');
  add(
    '/en/coleccion/colombia-numismatica/50-centavos-lazareto-1931/',
    '/en/collection/colombia-numismatics/50-centavos-lazareto-1921/',
  );

  return redirects;
}

/** Kept so data modules can register extra exact pairs without a circular import. */
export function addLocalePair(_esPath: string, _enPath: string) {
  // Prefix pairs above already cover USA, About, MPC notes, and Netherlands coinage.
}

/** Path without hash, used when a catalog href (ficha#piece) becomes a stub slug. */
export function hrefToContentSlug(href: string): string {
  return href.split('#')[0].replace(/^\/|\/$/g, '');
}

export function englishContentSlug(esSlug: string): string {
  return localizePath(`/${esSlug.replace(/^\/|\/$/g, '')}/`, 'en')
    .replace(/^\/en\/?/, '')
    .replace(/\/$/, '');
}
