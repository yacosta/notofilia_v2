import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { foldedGlossaryTerms, glossaryTermSlugs, STANDALONE_GLOSSARY_SLUGS } from '../data/glossary.ts';
import { localizePath } from './locale-paths.ts';

const sitemapSource = readFileSync(new URL('./publish-manifest.ts', import.meta.url), 'utf8');
const sitemapRoute = readFileSync(new URL('../pages/sitemap.xml.ts', import.meta.url), 'utf8');
const robots = readFileSync(new URL('../../public/robots.txt', import.meta.url), 'utf8');
const textSitemap = readFileSync(new URL('../pages/sitemap.txt.ts', import.meta.url), 'utf8');

describe('plain-text sitemap', () => {
  it('publishes the XML path list as one absolute URL per line', () => {
    assert.match(sitemapSource, /export function sitemapTxt/);
    assert.match(sitemapSource, /collectSitemapPaths\(\)\.map\(\(path\) => `\$\{SITE_URL\}\$\{path\}`\)/);
    assert.match(sitemapRoute, /export \{ collectSitemapPaths, sitemapTxt, sitemapXml \}/);
    assert.match(textSitemap, /sitemapTxt/);
    assert.match(textSitemap, /text\/plain; charset=utf-8/);
    assert.match(robots, /Sitemap: https:\/\/notofilia\.com\/sitemap\.txt/);
    assert.match(robots, /\/buscar\/ and \/en\/search\/ stay crawlable/);
  });
});

describe('sitemap coverage for polymer England', () => {
  it('maps the England stub through the polymer locale pair', () => {
    assert.equal(
      localizePath('/coleccion/polimero-mundial/europa/inglaterra/', 'en'),
      '/en/collection/world-polymer/europe/england/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/europa/inglaterra/5-libras-churchill/', 'en'),
      '/en/collection/world-polymer/europe/england/5-pounds-churchill/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
    assert.match(sitemapSource, /stubPages/);
  });
});

describe('sitemap coverage for polymer Malaysia', () => {
  it('maps the Malaysia stub through the polymer locale pair', () => {
    assert.equal(
      localizePath('/coleccion/polimero-mundial/asia/malasia/', 'en'),
      '/en/collection/world-polymer/asia/malaysia/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/asia/malasia/5-ringgit-abdul-rahman/', 'en'),
      '/en/collection/world-polymer/asia/malaysia/5-ringgit-abdul-rahman/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
    assert.match(sitemapSource, /stubPages/);
  });
});

describe('sitemap coverage for polymer Canada', () => {
  it('maps the Canada stub through the polymer locale pair', () => {
    assert.equal(
      localizePath('/coleccion/polimero-mundial/canada/', 'en'),
      '/en/collection/world-polymer/canada/',
    );
    assert.equal(
      localizePath('/coleccion/polimero-mundial/canada/5-dolares-laurier/', 'en'),
      '/en/collection/world-polymer/canada/5-dollars-laurier/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
    assert.match(sitemapSource, /stubPages/);
  });
});

describe('sitemap coverage for Colombia visual catalogs', () => {
  it('registers both locale pairs through dedicated catalog paths', () => {
    assert.equal(localizePath('/coleccion/notafilia/catalogo/', 'en'), '/en/collection/notaphily/catalog/');
    assert.equal(localizePath('/coleccion/colombia/catalogo/', 'en'), '/en/collection/colombia/catalog/');
    assert.equal(
      localizePath('/coleccion/colombia-numismatica/catalogo/', 'en'),
      '/en/collection/colombia-numismatics/catalog/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for the Colombia banca libre essay', () => {
  it('maps the Banca libre pair used in dedicated catalog paths', () => {
    assert.equal(localizePath('/coleccion/colombia/banca-libre/', 'en'), '/en/collection/colombia/free-banking/');
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for the lazaretto numismatics essay', () => {
  it('maps the numismatics pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/numismatica/numismatica-de-los-lazaretos/', 'en'),
      '/en/collection/numismatics/numismatics-of-the-lazarettos/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for the Giori test notes page', () => {
  it('maps the notafilia Giori pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/notafilia/moneda-prueba-giori/', 'en'),
      '/en/collection/notaphily/giori-test-notes/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for WWII emergency banknotes', () => {
  it('maps the notafilia WWII pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/', 'en'),
      '/en/collection/notaphily/world-war-ii-emergency-banknotes/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for the comparison page', () => {
  it('maps the Notofilia vs catalogs pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/notofilia-vs-catalogos-billetes-colombianos/', 'en'),
      '/en/notofilia-vs-colombian-banknote-catalogs/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for the grading guide', () => {
  it('builds lastmod from blog articles and is linked from sitemap-index / robots', () => {
    assert.match(sitemapSource, /blogArticles/);
    assert.match(sitemapSource, /collectSitemapPaths/);
    assert.match(robots, /Sitemap: https:\/\/notofilia\.com\/sitemap\.xml/);
    assert.doesNotMatch(robots, /sitemap-index\.xml/);
    assert.match(robots, /Sitemap: https:\/\/notofilia\.com\/sitemap\.txt/);
    assert.equal(
      localizePath('/blog/mejores-empresas-certificacion-monedas-billetes/', 'en'),
      '/en/blog/best-coin-and-banknote-grading-companies/',
    );
    assert.equal(
      localizePath('/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/', 'en'),
      '/en/collection/notaphily/world-war-ii-emergency-banknotes/',
    );
  });
});

describe('sitemap coverage for Baraboo scrip type page', () => {
  it('maps the miscellaneous Baraboo pair used in dedicated catalog paths', () => {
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
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for colonial paper 1690–1788', () => {
  it('maps the dedicated colonial series pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/moneda-colonial/', 'en'),
      '/en/collection/united-states/colonial-paper/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for obsolete notes 1782–1866', () => {
  it('maps the dedicated obsolete series pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/billetes-obsoletos/', 'en'),
      '/en/collection/united-states/obsolete-notes/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for Continental Currency $5 1779', () => {
  it('maps the colonial piece pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-dolares-continental-1779/', 'en'),
      '/en/collection/united-states/5-dollars-continental-1779/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for Pennsylvania 5 shillings 1773', () => {
  it('maps the colonial piece pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/5-chelines-pensilvania-1773/', 'en'),
      '/en/collection/united-states/5-shillings-pennsylvania-1773/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for Pennsylvania 2s6d 1773', () => {
  it('maps the colonial piece pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/2-chelines-6-peniques-pensilvania-1773/', 'en'),
      '/en/collection/united-states/2-shillings-6-pence-pennsylvania-1773/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for Connecticut 20 shillings 1780', () => {
  it('maps the colonial piece pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/20-chelines-connecticut-1780/', 'en'),
      '/en/collection/united-states/20-shillings-connecticut-1780/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
    const siteSource = readFileSync(new URL('./site.ts', import.meta.url), 'utf8');
    assert.match(siteSource, /unitedStatesNoteDedicatedSlugs/);
  });
});

describe('sitemap coverage for New Jersey 6 shillings 1776', () => {
  it('maps the colonial piece pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos/6-chelines-nueva-jersey-1776/', 'en'),
      '/en/collection/united-states/6-shillings-new-jersey-1776/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for United States numismatics', () => {
  it('maps the coinage series, Hard Times case, and piece pairs used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/fichas-hard-times/', 'en'),
      '/en/collection/united-states-numismatics/hard-times-tokens/',
    );
    assert.equal(
      localizePath('/coleccion/estados-unidos-numismatica/', 'en'),
      '/en/collection/united-states-numismatics/',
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
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for Spain numismatics', () => {
  it('maps the coinage series and half-escudo pair used in dedicated catalog paths', () => {
    assert.equal(localizePath('/coleccion/espana-numismatica/', 'en'), '/en/collection/spain-numismatics/');
    assert.equal(
      localizePath('/coleccion/espana-numismatica/medio-escudo-madrid-1757-jb/', 'en'),
      '/en/collection/spain-numismatics/half-escudo-madrid-1757-jb/',
    );
    assert.equal(
      localizePath('/coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/', 'en'),
      '/en/collection/spain-numismatics/2-escudos-seville-philip-ii-s-d/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for Puerto Rico numismatics', () => {
  it('maps the coinage series and 20 centavos pair used in dedicated catalog paths', () => {
    assert.equal(
      localizePath('/coleccion/puerto-rico-numismatica/', 'en'),
      '/en/collection/puerto-rico-numismatics/',
    );
    assert.equal(
      localizePath('/coleccion/puerto-rico-numismatica/20-centavos-1895-pgv/', 'en'),
      '/en/collection/puerto-rico-numismatics/20-centavos-1895-pgv/',
    );
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for reference tools', () => {
  it('maps the fancy serial checker pair and omits the retired tools hub', () => {
    assert.equal(
      localizePath('/herramientas/numeracion-especial/', 'en'),
      '/en/tools/fancy-serial-checker/',
    );
    const siteSource = readFileSync(new URL('./site.ts', import.meta.url), 'utf8');
    assert.match(siteSource, /herramientas\/numeracion-especial/);
    assert.doesNotMatch(siteSource, /path: 'herramientas'/);
    assert.doesNotMatch(siteSource, /'herramientas',/);
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
  });
});

describe('sitemap coverage for the two-tier glossary', () => {
  it('registers the index and standalone terms, not folded term URLs', () => {
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
    const siteSource = readFileSync(new URL('./site.ts', import.meta.url), 'utf8');
    assert.match(siteSource, /\.\.\.glossaryTermSlugs/);
    assert.equal(glossaryTermSlugs.length, STANDALONE_GLOSSARY_SLUGS.length);
    assert.ok(glossaryTermSlugs.includes('glosario/pmg-pcgs'));
    assert.ok(!glossaryTermSlugs.includes('glosario/libra'));
    for (const term of foldedGlossaryTerms()) {
      assert.ok(!glossaryTermSlugs.includes(`glosario/${term.slug}`), term.slug);
    }
  });
});

describe('sitemap coverage for demand pages and search', () => {
  it('maps editorial, counterfeit how-to, valuation, and Colombia era hubs', () => {
    assert.equal(localizePath('/editorial/', 'en'), '/en/editorial/');
    assert.equal(localizePath('/identificar/billetes-falsos/', 'en'), '/en/identify/counterfeit-notes/');
    assert.equal(
      localizePath('/blog/como-se-valora-un-billete-colombiano/', 'en'),
      '/en/blog/how-colombian-banknotes-are-valued/',
    );
    assert.equal(localizePath('/coleccion/colombia/banca-libre/', 'en'), '/en/collection/colombia/free-banking/');
    assert.equal(localizePath('/coleccion/colombia/independencia/', 'en'), '/en/collection/colombia/independence/');
    assert.match(sitemapSource, /if \(page\.path === 'buscar'\) continue/);
    assert.match(sitemapSource, /path !== '\/buscar\/' && path !== '\/en\/search\/'/);
  });
});

describe('sitemap coverage stays derived from catalog data', () => {
  it('does not hard-code individual catalog slugs in extra', () => {
    assert.match(sitemapSource, /dedicatedCatalogPaths/);
    assert.match(sitemapSource, /stubPages/);
    assert.doesNotMatch(sitemapSource, /coleccion\/filipinas\/1-peso/);
    assert.match(sitemapSource, /const extra = \['\/'\]/);
  });

  it('maps the Colombia 5,000-peso butterfly-cut error pair used in the sitemap', () => {
    assert.equal(
      localizePath('/coleccion/colombia/5000-pesos-error-2010/', 'en'),
      '/en/collection/colombia/5000-pesos-error-2010/',
    );
  });

  it('maps the Colombia 50,000-peso error pairs used in the sitemap', () => {
    assert.equal(
      localizePath('/coleccion/colombia/50000-pesos-error-2008/', 'en'),
      '/en/collection/colombia/50000-pesos-error-2008/',
    );
    assert.equal(
      localizePath('/coleccion/colombia/50000-pesos-error-2015/', 'en'),
      '/en/collection/colombia/50000-pesos-error-2015/',
    );
  });
});
