import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { englishContentSlug, englishRedirects, hrefToContentSlug, localizePath, otherLocalePath, PATH_PREFIX_PAIRS } from './locale-paths.ts';

describe('locale path mapping', () => {
  it('translates collection, glossary, news, and contact slugs', () => {
    assert.equal(localizePath('/coleccion/filipinas/5-pesos/', 'en'), '/en/collection/philippines/5-pesos/');
    assert.equal(
      localizePath('/coleccion/filipinas/5-pesos-banco-nacional-1916/', 'en'),
      '/en/collection/philippines/5-pesos-national-bank-1916/',
    );
    assert.equal(
      localizePath('/en/collection/philippines/5-pesos-national-bank-1916/', 'es'),
      '/coleccion/filipinas/5-pesos-banco-nacional-1916/',
    );
    assert.equal(localizePath('/en/collection/philippines/', 'es'), '/coleccion/filipinas/');
    assert.equal(
      localizePath('/coleccion/puerto-rico/junta-central-cuba-1869/', 'en'),
      '/en/collection/puerto-rico/central-board-receipt-1869/',
    );
    assert.equal(
      localizePath('/en/collection/puerto-rico/central-board-receipt-1869/', 'es'),
      '/coleccion/puerto-rico/junta-central-cuba-1869/',
    );
    assert.equal(
      localizePath('/coleccion/puerto-rico/junta-central-1-peso-1869/', 'en'),
      '/en/collection/puerto-rico/central-board-1-peso-1869/',
    );
    assert.equal(
      localizePath('/en/collection/puerto-rico/central-board-1-peso-1869/', 'es'),
      '/coleccion/puerto-rico/junta-central-1-peso-1869/',
    );
    assert.equal(
      localizePath('/coleccion/puerto-rico/billete-de-canje-1-peso-1895/', 'en'),
      '/en/collection/puerto-rico/1-peso-exchange-note-1895/',
    );
    assert.equal(
      localizePath('/en/collection/puerto-rico/1-peso-exchange-note-1895/', 'es'),
      '/coleccion/puerto-rico/billete-de-canje-1-peso-1895/',
    );
    assert.equal(
      localizePath('/coleccion/puerto-rico/tesoreria-nacional-25-pesos-1813/', 'en'),
      '/en/collection/puerto-rico/national-treasury-25-pesos-1813/',
    );
    assert.equal(
      localizePath('/en/collection/puerto-rico/national-treasury-25-pesos-1813/', 'es'),
      '/coleccion/puerto-rico/tesoreria-nacional-25-pesos-1813/',
    );
    assert.equal(localizePath('/glosario/notafilia/', 'en'), '/en/glossary/notaphily/');
    assert.equal(localizePath('/glosario/polimero/', 'en'), '/en/glossary/polymer/');
    assert.equal(localizePath('/glosario/#libra', 'en'), '/en/glossary/#libra');
    assert.equal(localizePath('/glosario/?term=libra', 'en'), '/en/glossary/?term=libra');
    assert.equal(localizePath('/noticias/', 'en'), '/en/news/');
    assert.equal(localizePath('/editorial/', 'en'), '/en/editorial/');
    assert.equal(localizePath('/identificar/billetes-falsos/', 'en'), '/en/identify/counterfeit-notes/');
    assert.equal(localizePath('/coleccion/colombia/banca-libre/', 'en'), '/en/collection/colombia/free-banking/');
    assert.equal(
      localizePath('/blog/como-se-valora-un-billete-colombiano/', 'en'),
      '/en/blog/how-colombian-banknotes-are-valued/',
    );
    assert.equal(localizePath('/contacto/', 'en'), '/en/contact/');
    assert.equal(localizePath('/contacto/?motivo=error', 'en'), '/en/contact/?motivo=error');
    assert.equal(otherLocalePath('/en/contact/?motivo=error', 'en'), '/contacto/?motivo=error');
    assert.equal(localizePath('/coleccion/polimero-mundial/', 'en'), '/en/collection/world-polymer/');
    assert.equal(
      localizePath('/coleccion/polimero-mundial/asia/', 'en'),
      '/en/collection/world-polymer/asia/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/asia/malasia/', 'en'),
      '/en/collection/world-polymer/asia/malaysia/',
    );
    assert.equal(
      localizePath('/en/collection/world-polymer/asia/malaysia/', 'es'),
      '/coleccion/polimero-mundial/asia/malasia/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/asia/malasia/5-ringgit-abdul-rahman/', 'en'),
      '/en/collection/world-polymer/asia/malaysia/5-ringgit-abdul-rahman/',
    );
    assert.equal(
      localizePath('/en/collection/world-polymer/asia/malaysia/5-ringgit-abdul-rahman/', 'es'),
      '/coleccion/polimero-mundial/asia/malasia/5-ringgit-abdul-rahman/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/europa/', 'en'),
      '/en/collection/world-polymer/europe/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/europa/inglaterra/', 'en'),
      '/en/collection/world-polymer/europe/england/',
    );
    assert.equal(
      localizePath('/en/collection/world-polymer/europe/england/', 'es'),
      '/coleccion/polimero-mundial/europa/inglaterra/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/europa/inglaterra/5-libras-churchill/', 'en'),
      '/en/collection/world-polymer/europe/england/5-pounds-churchill/',
    );
    assert.equal(
      localizePath('/en/collection/world-polymer/europe/england/5-pounds-churchill/', 'es'),
      '/coleccion/polimero-mundial/europa/inglaterra/5-libras-churchill/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/america-del-norte/', 'en'),
      '/en/collection/world-polymer/north-america/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/canada/', 'en'),
      '/en/collection/world-polymer/canada/',
    );
    assert.equal(
      localizePath('/en/collection/world-polymer/canada/', 'es'),
      '/coleccion/polimero-mundial/canada/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/canada/5-dolares-laurier/', 'en'),
      '/en/collection/world-polymer/canada/5-dollars-laurier/',
    );
    assert.equal(
      localizePath('/en/collection/world-polymer/canada/5-dollars-laurier/', 'es'),
      '/coleccion/polimero-mundial/canada/5-dolares-laurier/',
    );
    assert.equal(localizePath('/coleccion/notafilia/', 'en'), '/en/collection/notaphily/');
    assert.equal(localizePath('/coleccion/espana/', 'en'), '/en/collection/spain/');
    assert.equal(localizePath('/coleccion/paises-bajos-numismatica/', 'en'), '/en/collection/netherlands-numismatics/');
    assert.equal(
      localizePath('/coleccion/paises-bajos-numismatica/ducado-utrecht-1761/', 'en'),
      '/en/collection/netherlands-numismatics/ducado-utrecht-1761/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/', 'en'),
      '/en/collection/united-states-numismatics/',
    );
    assert.equal(localizePath('/coleccion/espana-numismatica/', 'en'), '/en/collection/spain-numismatics/');
    assert.equal(
      localizePath('/coleccion/puerto-rico-numismatica/', 'en'),
      '/en/collection/puerto-rico-numismatics/',
    );
    assert.equal(
      localizePath('/coleccion/puerto-rico-numismatica/20-centavos-1895-pgv/', 'en'),
      '/en/collection/puerto-rico-numismatics/20-centavos-1895-pgv/',
    );
    assert.equal(
      localizePath('/coleccion/espana-numismatica/medio-escudo-madrid-1757-jb/', 'en'),
      '/en/collection/spain-numismatics/half-escudo-madrid-1757-jb/',
    );
    assert.equal(
      localizePath('/coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/', 'en'),
      '/en/collection/spain-numismatics/2-escudos-seville-philip-ii-s-d/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/fichas-hard-times/', 'en'),
      '/en/collection/united-states-numismatics/hard-times-tokens/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/', 'en'),
      '/en/collection/united-states-numismatics/ht-34-1837-donkey-turtle/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/', 'en'),
      '/en/collection/united-states-numismatics/ht-181-circa-1835-boar-bristles/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/', 'en'),
      '/en/collection/united-states-numismatics/ht-10a-1834-running-boar/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/', 'en'),
      '/en/collection/united-states-numismatics/ht-16-1841-daniel-webster/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-trump-1776-2026/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/', 'en'),
      '/en/collection/united-states-numismatics/2-50-dollars-1878-liberty-head/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/2-50-dolares-1908-cabeza-de-indio/', 'en'),
      '/en/collection/united-states-numismatics/2-50-dollars-1908-indian-head/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/', 'en'),
      '/en/collection/united-states-numismatics/2-50-dollars-1912-indian-head/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-gold-1856-large-head/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1878-cc/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1885-cc/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1891-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1891-cc/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893-cc/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893-s/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1884-s/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1884-s/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1887-s/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883-cc/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1883-cc/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/', 'en'),
      '/en/collection/united-states-numismatics/1-dollar-morgan-1883/',
    );
    assert.equal(localizePath('/acerca-de/', 'en'), '/en/about/');
    assert.equal(
      localizePath('/notofilia-vs-catalogos-billetes-colombianos/', 'en'),
      '/en/notofilia-vs-colombian-banknote-catalogs/',
    );
    assert.equal(
      localizePath('/coleccion/notafilia/moneda-prueba-giori/', 'en'),
      '/en/collection/notaphily/giori-test-notes/',
    );
    assert.equal(
      localizePath('/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/', 'en'),
      '/en/collection/notaphily/world-war-ii-emergency-banknotes/',
    );
    assert.equal(
      localizePath('/en/collection/notaphily/world-war-ii-emergency-banknotes/', 'es'),
      '/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/',
    );
    assert.equal(
      localizePath('/en/collection/notaphily/giori-test-notes/', 'es'),
      '/coleccion/notafilia/moneda-prueba-giori/',
    );
    assert.equal(
      localizePath('/en/collection/notaphily/giori-test-currency/', 'es'),
      '/coleccion/notafilia/moneda-prueba-giori/',
    );
    assert.equal(localizePath('/coleccion/colombia/banca-libre/', 'en'), '/en/collection/colombia/free-banking/');
    assert.equal(localizePath('/en/collection/colombia/free-banking/', 'es'), '/coleccion/colombia/banca-libre/');
    assert.equal(
      localizePath('/en/notofilia-vs-colombian-banknote-catalogs/', 'es'),
      '/notofilia-vs-catalogos-billetes-colombianos/',
    );
    assert.equal(localizePath('/buscar/', 'en'), '/en/search/');
    assert.equal(localizePath('/buscar/?q=colombiano', 'en'), '/en/search/?q=colombiano');
    assert.equal(localizePath('/identificar/', 'en'), '/en/identify/');
    assert.equal(localizePath('/en/identify/', 'es'), '/identificar/');
    assert.equal(
      localizePath('/herramientas/numeracion-especial/', 'en'),
      '/en/tools/fancy-serial-checker/',
    );
    assert.equal(
      localizePath('/en/tools/fancy-serial-checker/', 'es'),
      '/herramientas/numeracion-especial/',
    );
    assert.equal(otherLocalePath('/en/collection/united-states/', 'en'), '/coleccion/estados-unidos/');
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-serie-2003-atlanta/', 'en'),
      '/en/collection/united-states/1-dollar-series-2003-atlanta/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/2-dolares-serie-2003-san-luis/', 'en'),
      '/en/collection/united-states/2-dollars-series-2003-st-louis/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/2-dolares-serie-2003-minneapolis/', 'en'),
      '/en/collection/united-states/2-dollars-series-2003-minneapolis/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/2-dolares-serie-1917/', 'en'),
      '/en/collection/united-states/2-dollars-series-1917/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-serie-1917/', 'en'),
      '/en/collection/united-states/1-dollar-series-1917/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-serie-1928/', 'en'),
      '/en/collection/united-states/1-dollar-series-1928/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-serie-1963/', 'en'),
      '/en/collection/united-states/5-dollars-series-1963/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-serie-1907/', 'en'),
      '/en/collection/united-states/5-dollars-series-1907/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-certificado-oro-1922/', 'en'),
      '/en/collection/united-states/10-dollars-gold-certificate-1922/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/50-centavos-fraccionarios-1875/', 'en'),
      '/en/collection/united-states/50-cents-fractional-1875/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/15-centavos-fraccional-1869/', 'en'),
      '/en/collection/united-states/15-cents-fractional-currency-1869/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-hawaii-1934a/', 'en'),
      '/en/collection/united-states/10-dollars-hawaii-1934a/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934-chicago/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934-chicago/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934a-chicago/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934a-chicago/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934a-cleveland/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934a-cleveland/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934a-filadelfia/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934a-philadelphia/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934a-nueva-york/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934a-new-york/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934c-kansas-city/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934c-kansas-city/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-serie-1934d-richmond/', 'en'),
      '/en/collection/united-states/10-dollars-series-1934d-richmond/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/500-dolares-serie-1934a-nueva-york/', 'en'),
      '/en/collection/united-states/500-dollars-series-1934a-new-york/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1000-dolares-serie-1934a-nueva-york/', 'en'),
      '/en/collection/united-states/1000-dollars-series-1934a-new-york/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-certificado-plata-1928/', 'en'),
      '/en/collection/united-states/1-dollar-silver-certificate-1928/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-certificado-plata-1928a/', 'en'),
      '/en/collection/united-states/1-dollar-silver-certificate-1928a/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-certificado-plata-1957b/', 'en'),
      '/en/collection/united-states/1-dollar-silver-certificate-1957b/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-certificado-plata-1935a/', 'en'),
      '/en/collection/united-states/1-dollar-silver-certificate-1935a/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-sello-amarillo-1934a-estrella/', 'en'),
      '/en/collection/united-states/10-dollars-yellow-seal-1934a-star/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-certificado-plata-1935c-estrella/', 'en'),
      '/en/collection/united-states/1-dollar-silver-certificate-1935c-star/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-serie-1963-estrella/', 'en'),
      '/en/collection/united-states/5-dollars-series-1963-star/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/1-dolar-state-bank-new-brunswick/', 'en'),
      '/en/collection/united-states/1-dollar-state-bank-new-brunswick/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/20-dolares-confederados-1864/', 'en'),
      '/en/collection/united-states/20-dollars-confederate-1864/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-city-bank-new-haven/', 'en'),
      '/en/collection/united-states/5-dollars-city-bank-new-haven/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-continental-1779/', 'en'),
      '/en/collection/united-states/5-dollars-continental-1779/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-chelines-pensilvania-1773/', 'en'),
      '/en/collection/united-states/5-shillings-pennsylvania-1773/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/', 'en'),
      '/en/collection/united-states/2-shillings-6-pence-pennsylvania-1773/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/6-chelines-nueva-jersey-1776/', 'en'),
      '/en/collection/united-states/6-shillings-new-jersey-1776/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-confederados-1864/', 'en'),
      '/en/collection/united-states/5-dollars-confederate-1864/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/10-dolares-confederados-1864/', 'en'),
      '/en/collection/united-states/10-dollars-confederate-1864/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/mpc/5-centavos-serie-481/', 'en'),
      '/en/collection/united-states/mpc/5-cents-series-481/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/mpc/', 'en'),
      '/en/collection/united-states/mpc/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/mpc-vietnam/5-dolares-serie-661/', 'en'),
      '/en/collection/united-states/mpc-vietnam/5-dollars-series-661/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/miscelaneos/', 'en'),
      '/en/collection/united-states/miscellaneous/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/moneda-colonial/', 'en'),
      '/en/collection/united-states/colonial-paper/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/billetes-obsoletos/', 'en'),
      '/en/collection/united-states/obsolete-notes/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/rency/', 'en'),
      '/en/collection/united-states/rency/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/rency/pele-the-beautiful-game/', 'en'),
      '/en/collection/united-states/rency/pele-the-beautiful-game/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/rency/messi-you-have-to-fight-to-reach-your-dream/', 'en'),
      '/en/collection/united-states/rency/messi-you-have-to-fight-to-reach-your-dream/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/rency/life-is-beautiful-life-spray/', 'en'),
      '/en/collection/united-states/rency/life-is-beautiful-life-spray/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/rency/trump-never-surrender/', 'en'),
      '/en/collection/united-states/rency/trump-never-surrender/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/rency/warhol-basquiat-life-is-beautiful/', 'en'),
      '/en/collection/united-states/rency/warhol-basquiat-life-is-beautiful/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/renci/', 'en'),
      '/en/collection/united-states/rency/',
    );
    assert.equal(
      localizePath('/collection/united-states/renci/', 'en'),
      '/en/collection/united-states/rency/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/renci/pele-the-beautiful-game/', 'es'),
      '/coleccion/estados-unidos/rency/pele-the-beautiful-game/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/miscelaneos/billete-prueba-giori-lincoln-memorial/', 'en'),
      '/en/collection/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/miscelaneos/nota-prueba-giori-lincoln-memorial/', 'es'),
      '/coleccion/estados-unidos/miscelaneos/billete-prueba-giori-lincoln-memorial/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/miscelaneos/nota-prueba-giori-lincoln-memorial/', 'en'),
      '/en/collection/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/miscelaneos/1-dolar-serie-2006-dallas-wheres-george/', 'en'),
      '/en/collection/united-states/miscellaneous/1-dollar-series-2006-dallas-wheres-george/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/', 'en'),
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/',
    );
    assert.equal(
      localizePath(
        '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/5-centavos-john-ringling-a4895/',
        'en',
      ),
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/5-cents-john-ringling-a4895/',
    );
    assert.equal(
      localizePath(
        '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/10-centavos-chas-ringling-a2844/',
        'en',
      ),
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/10-cents-chas-ringling-a2844/',
    );
    assert.equal(
      localizePath(
        '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/15-centavos-al-t-ringling-a2819/',
        'en',
      ),
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/15-cents-al-t-ringling-a2819/',
    );
    assert.equal(
      localizePath(
        '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/50-centavos-a-c-ringling-a1054/',
        'en',
      ),
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/50-cents-a-c-ringling-a1054/',
    );
    assert.equal(
      localizePath(
        '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/1-dolar-ringling-bros-a2002/',
        'en',
      ),
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/1-dollar-ringling-bros-a2002/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-rio-hacha-1883/', 'en'),
      '/en/collection/colombia/5-pesos-rio-hacha-1883/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/tiquete-estudiantil-15-centavos/', 'en'),
      '/en/collection/colombia/tiquete-estudiantil-15-centavos/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/bono-reconquista-del-poder-10-pesos-serie-c-2380/', 'en'),
      '/en/collection/colombia/bono-reconquista-del-poder-10-pesos-serie-c-2380/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-tolima-1901/', 'en'),
      '/en/collection/colombia/1-peso-tolima-1901/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-oro-1940/', 'en'),
      '/en/collection/colombia/1-peso-oro-1940/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-oro-1945/', 'en'),
      '/en/collection/colombia/1-peso-oro-1945/',
    );
    assert.equal(
      englishRedirects()['/en/coleccion/colombia/1-peso-oro-1940/'],
      '/en/collection/colombia/1-peso-oro-1940/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/medio-peso-oro-1953/', 'en'),
      '/en/collection/colombia/medio-peso-oro-1953/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-oro-1954/', 'en'),
      '/en/collection/colombia/1-peso-oro-1954/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-oro-1959/', 'en'),
      '/en/collection/colombia/1-peso-oro-1959/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-oro-1959-1977/', 'en'),
      '/en/collection/colombia/1-peso-oro-1959-1977/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1-peso-oro-1959-1977/#1-peso-oro-1974', 'en'),
      '/en/collection/colombia/1-peso-oro-1959-1977/#1-peso-oro-1974',
    );
    assert.equal(
      localizePath('/coleccion/colombia/10-pesos-oro-1943/', 'en'),
      '/en/collection/colombia/10-pesos-oro-1943/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-oro-1960/', 'en'),
      '/en/collection/colombia/5-pesos-oro-1960/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-oro-1977/', 'en'),
      '/en/collection/colombia/5-pesos-oro-1977/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-oro-1979/', 'en'),
      '/en/collection/colombia/5-pesos-oro-1979/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-oro-1980/', 'en'),
      '/en/collection/colombia/5-pesos-oro-1980/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-oro-1980-00011943/', 'en'),
      '/en/collection/colombia/5-pesos-oro-1980-00011943/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2-pesos-oro-1944/#2-pesos-oro-1955', 'en'),
      '/en/collection/colombia/2-pesos-oro-1944/#2-pesos-oro-1955',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2-pesos-oro-1976/', 'en'),
      '/en/collection/colombia/2-pesos-oro-1976/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2-pesos-oro-1977/', 'en'),
      '/en/collection/colombia/2-pesos-oro-1977/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/500-pesos-oro-1977/', 'en'),
      '/en/collection/colombia/500-pesos-oro-1977/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2-pesos-oro-1955/', 'en'),
      '/en/collection/colombia/2-pesos-oro-1955/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/10-pesos-oro-1976/', 'en'),
      '/en/collection/colombia/10-pesos-oro-1976/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/10-pesos-oro-1979/', 'en'),
      '/en/collection/colombia/10-pesos-oro-1979/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/10-pesos-oro-1980-00000100/', 'en'),
      '/en/collection/colombia/10-pesos-oro-1980-00000100/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/20-pesos-oro-1983/', 'en'),
      '/en/collection/colombia/20-pesos-oro-1983/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/50-pesos-oro-1974/', 'en'),
      '/en/collection/colombia/50-pesos-oro-1974/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/50-pesos-oro-1984/', 'en'),
      '/en/collection/colombia/50-pesos-oro-1984/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/100-pesos-oro-1980/', 'en'),
      '/en/collection/colombia/100-pesos-oro-1980/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/200-pesos-oro-1989/', 'en'),
      '/en/collection/colombia/200-pesos-oro-1989/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1000-pesos-oro-1979/', 'en'),
      '/en/collection/colombia/1000-pesos-oro-1979/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2000-pesos-oro-1983/', 'en'),
      '/en/collection/colombia/2000-pesos-oro-1983/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5000-pesos-oro-1992/', 'en'),
      '/en/collection/colombia/5000-pesos-oro-1992/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5000-pesos-oro-1993/', 'en'),
      '/en/collection/colombia/5000-pesos-oro-1993/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/10000-pesos-1994/', 'en'),
      '/en/collection/colombia/10000-pesos-1994/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2000-pesos-2008/', 'en'),
      '/en/collection/colombia/2000-pesos-2008/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/20000-pesos-2017/', 'en'),
      '/en/collection/colombia/20000-pesos-2017/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/2000-pesos-2015/', 'en'),
      '/en/collection/colombia/2000-pesos-2015/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1000-pesos-error-2000/', 'en'),
      '/en/collection/colombia/1000-pesos-error-2000/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1000-pesos-error-2008/', 'en'),
      '/en/collection/colombia/1000-pesos-error-2008/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/1000-pesos-error-2011/', 'en'),
      '/en/collection/colombia/1000-pesos-error-2011/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5000-pesos-error-2010/', 'en'),
      '/en/collection/colombia/5000-pesos-error-2010/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/50000-pesos-error-2008/', 'en'),
      '/en/collection/colombia/50000-pesos-error-2008/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/50000-pesos-error-2015/', 'en'),
      '/en/collection/colombia/50000-pesos-error-2015/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/5-pesos-banco-hipotecario-1881/', 'en'),
      '/en/collection/colombia/5-pesos-banco-hipotecario-1881/',
    );
    assert.equal(localizePath('/coleccion/notafilia/catalogo/', 'en'), '/en/collection/notaphily/catalog/');
    assert.equal(localizePath('/en/collection/notaphily/catalog/', 'es'), '/coleccion/notafilia/catalogo/');
    assert.equal(localizePath('/coleccion/colombia/catalogo/', 'en'), '/en/collection/colombia/catalog/');
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/catalogo/', 'en'),
      '/en/collection/colombia-numismatics/catalog/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/coscojas-de-santander/', 'en'),
      '/en/collection/colombia-numismatics/santander-coscojas/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/2-escudos-bogota-nd-felipe-v/', 'en'),
      '/en/collection/colombia-numismatics/2-escudos-bogota-nd-philip-v/',
    );
    assert.equal(
      englishContentSlug('coleccion/colombia-numismatica/2-escudos-bogota-nd-felipe-v'),
      'collection/colombia-numismatics/2-escudos-bogota-nd-philip-v',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/2-escudos-popayan-1791-p-sf/', 'en'),
      '/en/collection/colombia-numismatics/2-escudos-popayan-1791-p-sf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-bogota-1795-nr-jj/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-bogota-1795-nr-jj/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-bogota-1811-nr-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-bogota-1811-nr-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-bogota-1820-nr-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-bogota-1820-nr-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-popayan-1795-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-popayan-1795-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-popayan-1797-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-popayan-1797-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-popayan-1800-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-popayan-1800-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-popayan-1801-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-popayan-1801-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-bogota-1802-nr-jj/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-bogota-1802-nr-jj/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-popayan-1806-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-popayan-1806-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-popayan-1808-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-popayan-1808-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-escudo-carlos-iv-popayan-1792-1808/', 'en'),
      '/en/collection/colombia-numismatics/1-escudo-charles-iv-popayan-1792-1808/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/casa-de-moneda-de-santa-fe-de-nuevo-reino/', 'en'),
      '/en/collection/colombia-numismatics/santa-fe-de-nuevo-reino-mint/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/fichas-de-hacienda/', 'en'),
      '/en/collection/colombia-numismatics/hacienda-tokens/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/', 'en'),
      '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/', 'en'),
      '/en/collection/colombia-numismatics/8-escudos-popayan-1801-p-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-real-bogota-1810-nr-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-real-bogota-1810-nr-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/8-reales-bogota-1821-ba-jf/', 'en'),
      '/en/collection/colombia-numismatics/8-reales-bogota-1821-ba-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/1-peso-bogota-1826-jf/', 'en'),
      '/en/collection/colombia-numismatics/1-peso-bogota-1826-jf/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/2-reales-cartagena-1812-1814/', 'en'),
      '/en/collection/colombia-numismatics/2-reales-cartagena-1812-1814/',
    );
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/50-centavos-1916-km193-1/', 'en'),
      '/en/collection/colombia-numismatics/50-centavos-1916-km193-1/',
    );
    assert.equal(localizePath('/en/collection/colombia/catalog/', 'es'), '/coleccion/colombia/catalogo/');
  });

  it('keeps hreflang pairs reciprocal', () => {
    const es = '/coleccion/filipinas/';
    const en = localizePath(es, 'en');
    assert.equal(otherLocalePath(en, 'en'), es);
    assert.equal(otherLocalePath(es, 'es'), en);
  });

  it('maps blog article slugs and englishContentSlug', () => {
    assert.equal(
      localizePath('/blog/como-empezar-coleccion-billetes/', 'en'),
      '/en/blog/how-to-start-a-banknote-collection/',
    );
    assert.equal(
      localizePath('/blog/cacique-calarca-trascendencia-numismatica/', 'en'),
      '/en/blog/cacique-calarca-numismatic-afterlife/',
    );
    assert.equal(
      otherLocalePath('/en/blog/cacique-calarca-numismatic-afterlife/', 'en'),
      '/blog/cacique-calarca-trascendencia-numismatica/',
    );
    assert.equal(
      localizePath('/blog/fidel-castro-en-billete-colombiano/', 'en'),
      '/en/blog/fidel-castro-on-colombian-1000-peso-note/',
    );
    assert.equal(
      otherLocalePath('/en/blog/fidel-castro-on-colombian-1000-peso-note/', 'en'),
      '/blog/fidel-castro-en-billete-colombiano/',
    );
    assert.equal(
      localizePath('/blog/grados-deterioro-billete-colombiano/', 'en'),
      '/en/blog/colombian-banknote-degradation-grades/',
    );
    assert.equal(
      otherLocalePath('/en/blog/colombian-banknote-degradation-grades/', 'en'),
      '/blog/grados-deterioro-billete-colombiano/',
    );
    assert.equal(
      localizePath('/blog/errores-impresion-billete-50000-precio/', 'en'),
      '/en/blog/printing-errors-50000-peso-note-price/',
    );
    assert.equal(
      otherLocalePath('/en/blog/printing-errors-50000-peso-note-price/', 'en'),
      '/blog/errores-impresion-billete-50000-precio/',
    );
    assert.equal(
      localizePath('/blog/mejores-empresas-certificacion-monedas-billetes/', 'en'),
      '/en/blog/best-coin-and-banknote-grading-companies/',
    );
    assert.equal(
      otherLocalePath('/en/blog/best-coin-and-banknote-grading-companies/', 'en'),
      '/blog/mejores-empresas-certificacion-monedas-billetes/',
    );
    assert.equal(englishContentSlug('coleccion/espana'), 'collection/spain');
    assert.equal(englishContentSlug('coleccion/espana-numismatica'), 'collection/spain-numismatics');
    assert.equal(englishContentSlug('coleccion/puerto-rico-numismatica'), 'collection/puerto-rico-numismatics');
    assert.equal(
      englishContentSlug('coleccion/puerto-rico-numismatica/20-centavos-1895-pgv'),
      'collection/puerto-rico-numismatics/20-centavos-1895-pgv',
    );
    assert.equal(
      englishContentSlug('coleccion/puerto-rico-numismatica/10-centavos-alfonso-xiii-pgv'),
      'collection/puerto-rico-numismatics/10-centavos-alfonso-xiii-pgv',
    );
    assert.equal(
      englishContentSlug('coleccion/espana-numismatica/medio-escudo-madrid-1757-jb'),
      'collection/spain-numismatics/half-escudo-madrid-1757-jb',
    );
    assert.equal(
      englishContentSlug('coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d'),
      'collection/spain-numismatics/2-escudos-seville-philip-ii-s-d',
    );
    assert.equal(
      englishContentSlug('coleccion/polimero-mundial/asia/malasia'),
      'collection/world-polymer/asia/malaysia',
    );
    assert.equal(
      englishContentSlug('coleccion/polimero-mundial/europa/inglaterra'),
      'collection/world-polymer/europe/england',
    );
    assert.equal(
      englishContentSlug('coleccion/polimero-mundial/canada'),
      'collection/world-polymer/canada',
    );
    assert.equal(englishContentSlug('noticias'), 'news');
    assert.equal(
      PATH_PREFIX_PAIRS.some(
        (pair) =>
          pair.es.includes('/blog/circo-ringling') ||
          pair.en.includes('/blog/ringling-bros') ||
          pair.es.includes('circo-ringling-bros-barnum-bailey') ||
          pair.en.includes('ringling-bros-barnum-bailey'),
      ),
      false,
    );
  });

  it('redirects old English Spanish slugs', () => {
    const redirects = englishRedirects();
    assert.equal(redirects['/en/blog/circo-ringling-bros-barnum-bailey/'], undefined);
    assert.equal(
      redirects['/en/blog/mejores-empresas-certificacion-monedas-billetes/'],
      '/en/blog/best-coin-and-banknote-grading-companies/',
    );
    assert.equal(
      redirects['/en/coleccion/polimero-mundial/asia/malasia/'],
      '/en/collection/world-polymer/asia/malaysia/',
    );
    assert.equal(
      redirects['/en/coleccion/polimero-mundial/asia/malasia/5-ringgit-abdul-rahman/'],
      '/en/collection/world-polymer/asia/malaysia/5-ringgit-abdul-rahman/',
    );
    assert.equal(
      redirects['/en/coleccion/polimero-mundial/europa/inglaterra/'],
      '/en/collection/world-polymer/europe/england/',
    );
    assert.equal(
      redirects['/en/coleccion/polimero-mundial/europa/inglaterra/5-libras-churchill/'],
      '/en/collection/world-polymer/europe/england/5-pounds-churchill/',
    );
    assert.equal(
      redirects['/en/coleccion/polimero-mundial/canada/'],
      '/en/collection/world-polymer/canada/',
    );
    assert.equal(
      redirects['/en/coleccion/polimero-mundial/canada/5-dolares-laurier/'],
      '/en/collection/world-polymer/canada/5-dollars-laurier/',
    );
    assert.equal(
      redirects['/en/coleccion/numismatica/numismatica-de-los-lazaretos/'],
      '/en/collection/numismatics/numismatics-of-the-lazarettos/',
    );
    assert.equal(redirects['/en/coleccion/'], '/en/collection/');
    assert.equal(redirects['/en/coleccion/filipinas/'], '/en/collection/philippines/');
    assert.equal(
      redirects['/en/coleccion/filipinas/5-pesos-banco-nacional-1916/'],
      '/en/collection/philippines/5-pesos-national-bank-1916/',
    );
    assert.equal(
      redirects['/en/coleccion/puerto-rico/billete-de-canje-1-peso-1895/'],
      '/en/collection/puerto-rico/1-peso-exchange-note-1895/',
    );
    assert.equal(
      redirects['/en/coleccion/puerto-rico/tesoreria-nacional-25-pesos-1813/'],
      '/en/collection/puerto-rico/national-treasury-25-pesos-1813/',
    );
    assert.equal(redirects['/en/coleccion/notafilia/catalogo/'], '/en/collection/notaphily/catalog/');
    assert.equal(
      redirects['/en/coleccion/notafilia/moneda-prueba-giori/'],
      '/en/collection/notaphily/giori-test-notes/',
    );
    assert.equal(
      redirects['/en/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/'],
      '/en/collection/notaphily/world-war-ii-emergency-banknotes/',
    );
    assert.equal(
      redirects['/en/collection/notaphily/giori-test-currency/'],
      '/en/collection/notaphily/giori-test-notes/',
    );
    assert.equal(redirects['/en/coleccion/colombia/catalogo/'], '/en/collection/colombia/catalog/');
    assert.equal(redirects['/en/coleccion/colombia/banca-libre/'], '/en/collection/colombia/free-banking/');
    assert.equal(redirects['/en/identificar/billetes-falsos/'], '/en/identify/counterfeit-notes/');
    assert.equal(
      redirects['/en/blog/como-se-valora-un-billete-colombiano/'],
      '/en/blog/how-colombian-banknotes-are-valued/',
    );
    assert.equal(
      redirects['/en/blog/grados-deterioro-billete-colombiano/'],
      '/en/blog/colombian-banknote-degradation-grades/',
    );
    assert.equal(
      redirects['/en/blog/errores-impresion-billete-50000-precio/'],
      '/en/blog/printing-errors-50000-peso-note-price/',
    );
    assert.equal(
      redirects['/en/blog/cacique-calarca-trascendencia-numismatica/'],
      '/en/blog/cacique-calarca-numismatic-afterlife/',
    );
    assert.equal(
      redirects['/en/blog/fidel-castro-en-billete-colombiano/'],
      '/en/blog/fidel-castro-on-colombian-1000-peso-note/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia/5000-pesos-error-2010/'],
      '/en/collection/colombia/5000-pesos-error-2010/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/catalogo/'],
      '/en/collection/colombia-numismatics/catalog/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/2-escudos-bogota-nd-felipe-v/'],
      '/en/collection/colombia-numismatics/2-escudos-bogota-nd-philip-v/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/2-escudos-popayan-1791-p-sf/'],
      '/en/collection/colombia-numismatics/2-escudos-popayan-1791-p-sf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-bogota-1795-nr-jj/'],
      '/en/collection/colombia-numismatics/1-escudo-bogota-1795-nr-jj/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-bogota-1811-nr-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-bogota-1811-nr-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-bogota-1820-nr-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-bogota-1820-nr-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-popayan-1795-p-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-popayan-1795-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-popayan-1797-p-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-popayan-1797-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-popayan-1800-p-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-popayan-1800-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-popayan-1801-p-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-popayan-1801-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-bogota-1802-nr-jj/'],
      '/en/collection/colombia-numismatics/1-escudo-bogota-1802-nr-jj/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-popayan-1806-p-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-popayan-1806-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-escudo-popayan-1808-p-jf/'],
      '/en/collection/colombia-numismatics/1-escudo-popayan-1808-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/'],
      '/en/collection/colombia-numismatics/8-escudos-popayan-1801-p-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/1-real-bogota-1810-nr-jf/'],
      '/en/collection/colombia-numismatics/1-real-bogota-1810-nr-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/8-reales-bogota-1821-ba-jf/'],
      '/en/collection/colombia-numismatics/8-reales-bogota-1821-ba-jf/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/2-centavos-lazareto-1921/'],
      '/en/collection/colombia-numismatics/2-centavos-lazareto-1921/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/50-centavos-lazareto-1921/'],
      '/en/collection/colombia-numismatics/50-centavos-lazareto-1921/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/50-centavos-lazareto-1931/'],
      '/en/collection/colombia-numismatics/50-centavos-lazareto-1921/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/50-centavos-santander-1902/'],
      '/en/collection/colombia-numismatics/50-centavos-santander-1902/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/20-centavos-santander-1902/'],
      '/en/collection/colombia-numismatics/20-centavos-santander-1902/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/10-centavos-santander-1902/'],
      '/en/collection/colombia-numismatics/10-centavos-santander-1902/',
    );
    assert.equal(
      redirects['/en/coleccion/colombia-numismatica/50-centavos-1916-km193-1/'],
      '/en/collection/colombia-numismatics/50-centavos-1916-km193-1/',
    );
    assert.equal(redirects['/en/identificar/'], '/en/identify/');
    assert.equal(redirects['/en/herramientas/'], '/en/tools/fancy-serial-checker/');
    assert.equal(
      redirects['/en/herramientas/numeracion-especial/'],
      '/en/tools/fancy-serial-checker/',
    );
    assert.equal(redirects['/en/noticias/'], '/en/news/');
    assert.equal(redirects['/en/contacto/'], '/en/contact/');
    assert.equal(redirects['/en/coleccion/united-states/'], '/en/collection/united-states/');
    assert.equal(
      redirects['/en/coleccion/paises-bajos-numismatica/'],
      '/en/collection/netherlands-numismatics/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/'],
      '/en/collection/united-states-numismatics/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/fichas-hard-times/'],
      '/en/collection/united-states-numismatics/hard-times-tokens/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/'],
      '/en/collection/united-states-numismatics/ht-34-1837-donkey-turtle/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/'],
      '/en/collection/united-states-numismatics/ht-181-circa-1835-boar-bristles/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/'],
      '/en/collection/united-states-numismatics/ht-10a-1834-running-boar/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/'],
      '/en/collection/united-states-numismatics/ht-16-1841-daniel-webster/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/'],
      '/en/collection/united-states-numismatics/1-dollar-trump-1776-2026/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/'],
      '/en/collection/united-states-numismatics/2-50-dollars-1878-liberty-head/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/2-50-dolares-1908-cabeza-de-indio/'],
      '/en/collection/united-states-numismatics/2-50-dollars-1908-indian-head/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/'],
      '/en/collection/united-states-numismatics/2-50-dollars-1912-indian-head/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/'],
      '/en/collection/united-states-numismatics/1-dollar-gold-1856-large-head/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1878-cc/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1885-cc/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1891-cc/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1891-cc/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893-cc/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1893-s/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1884-s/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1884-s/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1887-s/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883-cc/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1883-cc/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/'],
      '/en/collection/united-states-numismatics/1-dollar-morgan-1883/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/mpc/5-centavos-serie-481/'],
      '/en/collection/united-states/mpc/5-cents-series-481/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/mpc/'],
      '/en/collection/united-states/mpc/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/mpc-vietnam/5-dolares-serie-661/'],
      '/en/collection/united-states/mpc-vietnam/5-dollars-series-661/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/'],
      '/en/collection/united-states/miscellaneous/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/moneda-colonial/'],
      '/en/collection/united-states/colonial-paper/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/billetes-obsoletos/'],
      '/en/collection/united-states/obsolete-notes/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/rency/'],
      '/en/collection/united-states/rency/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/rency/pele-the-beautiful-game/'],
      '/en/collection/united-states/rency/pele-the-beautiful-game/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/rency/messi-you-have-to-fight-to-reach-your-dream/'],
      '/en/collection/united-states/rency/messi-you-have-to-fight-to-reach-your-dream/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/rency/life-is-beautiful-life-spray/'],
      '/en/collection/united-states/rency/life-is-beautiful-life-spray/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/rency/trump-never-surrender/'],
      '/en/collection/united-states/rency/trump-never-surrender/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/rency/warhol-basquiat-life-is-beautiful/'],
      '/en/collection/united-states/rency/warhol-basquiat-life-is-beautiful/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/billete-prueba-giori-lincoln-memorial/'],
      '/en/collection/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/nota-prueba-giori-lincoln-memorial/'],
      '/en/collection/united-states/miscellaneous/giori-test-note-lincoln-memorial/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/1-dolar-serie-2006-dallas-wheres-george/'],
      '/en/collection/united-states/miscellaneous/1-dollar-series-2006-dallas-wheres-george/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/'],
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/5-centavos-john-ringling-a4895/'],
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/5-cents-john-ringling-a4895/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/10-centavos-chas-ringling-a2844/'],
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/10-cents-chas-ringling-a2844/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/15-centavos-al-t-ringling-a2819/'],
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/15-cents-al-t-ringling-a2819/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/50-centavos-a-c-ringling-a1054/'],
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/50-cents-a-c-ringling-a1054/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/1-dolar-ringling-bros-a2002/'],
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/1-dollar-ringling-bros-a2002/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-serie-1934a-chicago/'],
      '/en/collection/united-states/10-dollars-series-1934a-chicago/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-serie-1934a-cleveland/'],
      '/en/collection/united-states/10-dollars-series-1934a-cleveland/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-serie-1934a-filadelfia/'],
      '/en/collection/united-states/10-dollars-series-1934a-philadelphia/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-serie-1934a-nueva-york/'],
      '/en/collection/united-states/10-dollars-series-1934a-new-york/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-serie-1934c-kansas-city/'],
      '/en/collection/united-states/10-dollars-series-1934c-kansas-city/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-serie-1934d-richmond/'],
      '/en/collection/united-states/10-dollars-series-1934d-richmond/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/500-dolares-serie-1934a-nueva-york/'],
      '/en/collection/united-states/500-dollars-series-1934a-new-york/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/1000-dolares-serie-1934a-nueva-york/'],
      '/en/collection/united-states/1000-dollars-series-1934a-new-york/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/1-dolar-serie-2003-atlanta/'],
      '/en/collection/united-states/1-dollar-series-2003-atlanta/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/2-dolares-serie-2003-minneapolis/'],
      '/en/collection/united-states/2-dollars-series-2003-minneapolis/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/1-dolar-state-bank-new-brunswick/'],
      '/en/collection/united-states/1-dollar-state-bank-new-brunswick/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/20-dolares-confederados-1864/'],
      '/en/collection/united-states/20-dollars-confederate-1864/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/5-dolares-city-bank-new-haven/'],
      '/en/collection/united-states/5-dollars-city-bank-new-haven/',
    );
    assert.equal(
      redirects['/en/coleccion/united-states/5-dollars-city-bank-new-haven/'],
      '/en/collection/united-states/5-dollars-city-bank-new-haven/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/5-dolares-continental-1779/'],
      '/en/collection/united-states/5-dollars-continental-1779/',
    );
    assert.equal(
      redirects['/en/coleccion/united-states/5-dollars-continental-1779/'],
      '/en/collection/united-states/5-dollars-continental-1779/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/5-chelines-pensilvania-1773/'],
      '/en/collection/united-states/5-shillings-pennsylvania-1773/',
    );
    assert.equal(
      redirects['/en/coleccion/united-states/5-shillings-pennsylvania-1773/'],
      '/en/collection/united-states/5-shillings-pennsylvania-1773/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/'],
      '/en/collection/united-states/2-shillings-6-pence-pennsylvania-1773/',
    );
    assert.equal(
      redirects['/en/coleccion/united-states/2-shillings-6-pence-pennsylvania-1773/'],
      '/en/collection/united-states/2-shillings-6-pence-pennsylvania-1773/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/5-dolares-confederados-1864/'],
      '/en/collection/united-states/5-dollars-confederate-1864/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/5-dolares-confederados-1864/'],
      '/en/collection/united-states/5-dollars-confederate-1864/',
    );
    assert.equal(
      redirects['/en/coleccion/estados-unidos/10-dolares-confederados-1864/'],
      '/en/collection/united-states/10-dollars-confederate-1864/',
    );
    assert.equal(
      redirects['/en/coleccion/united-states/10-dollars-confederate-1864/'],
      '/en/collection/united-states/10-dollars-confederate-1864/',
    );
  });
});

describe('hrefToContentSlug', () => {
  it('strips a piece fragment so stub routes do not encode # as a path', () => {
    assert.equal(
      hrefToContentSlug('/coleccion/colombia/5000-pesos-error-2010/#5000-pesos-error-2010-09629901'),
      'coleccion/colombia/5000-pesos-error-2010',
    );
    assert.equal(
      hrefToContentSlug('/coleccion/colombia/5000-pesos-error-2010/'),
      'coleccion/colombia/5000-pesos-error-2010',
    );
  });
});
