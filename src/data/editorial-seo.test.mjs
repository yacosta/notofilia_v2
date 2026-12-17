import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { lookupGscRedirect } from '../lib/gsc-redirects.ts';

const editorialSource = readFileSync(new URL('./editorial.ts', import.meta.url), 'utf8');
const newsArticles = JSON.parse(readFileSync(new URL('./news-articles.json', import.meta.url), 'utf8'));
const blogArticles = JSON.parse(readFileSync(new URL('./blog-articles.json', import.meta.url), 'utf8'));

describe('editorial SEO helpers', () => {
  it('paginates news at 88 entries', () => {
    assert.match(editorialSource, /export const NEWS_PAGE_SIZE = 88/);
    assert.match(editorialSource, /Math\.ceil\(newsArticles\.length \/ size\)/);
    assert.ok(Math.ceil(newsArticles.length / 88) >= 2);
  });

  it('adds a glossary related link when a news article has no catalogue or glossary href', () => {
    assert.match(editorialSource, /export function relatedForArticle/);
    assert.match(editorialSource, /href: '\/glosario\/notafilia\/'/);
  });

  it('publishes the degradation-grades guide with locale-specific figures', () => {
    const article = blogArticles.find((item) => item.slug === 'grados-deterioro-billete-colombiano');
    assert.ok(article);
    assert.equal(article.slugEn, 'colombian-banknote-degradation-grades');
    assert.deepEqual(article.image, {
      es: '/uploads/grados-deterioro-billete-colombiano.jpg',
      en: '/uploads/degradation-grades-colombian-banknote.jpg',
    });
    assert.equal(article.imageWidth, 576);
    assert.equal(article.imageHeight, 1024);
    assert.equal(article.imageFit, 'contain');
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    assert.ok(article.directAnswer?.es);
    assert.ok(article.directAnswer?.en);
    assert.equal(existsSync(new URL('../../public/uploads/grados-deterioro-billete-colombiano.jpg', import.meta.url)), true);
    assert.equal(
      existsSync(new URL('../../public/uploads/grados-deterioro-billete-colombiano-card.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/degradation-grades-colombian-banknote.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/degradation-grades-colombian-banknote-card.jpg', import.meta.url)),
      true,
    );
    assert.match(editorialSource, /export function articleImage/);
    const siteSource = readFileSync(new URL('../lib/site.ts', import.meta.url), 'utf8');
    assert.match(siteSource, /export function editorialCardImageClass/);
    assert.match(siteSource, /imageFit: item\.imageFit/);
    const homeSource = readFileSync(new URL('../components/HomePage.astro', import.meta.url), 'utf8');
    const indexSource = readFileSync(
      new URL('../components/editorial/EditorialIndexPage.astro', import.meta.url),
      'utf8',
    );
    assert.match(homeSource, /editorialCardImageClass\(item\.imageFit\)/);
    assert.match(indexSource, /editorialCardImageClass\(item\.imageFit\)/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /UNC/);
      assert.match(html, /Poor/);
      assert.match(html, /banrep\.gov\.co/);
      assert.match(html, /numista\.com\/205124/);
      assert.match(html, /\/blog\/como-se-valora-un-billete-colombiano\//);
      assert.match(html, /\/glosario\/pmg-pcgs\//);
    }
    assert.match(article.bodyHtml.es, /estimaciones de orientación/);
    assert.match(article.bodyHtml.en, /orientation estimates/);
    assert.match(article.caption.es, /no son fichas de la colección/);
    assert.match(article.caption.en, /not collection records/);
  });

  it('publishes the 50,000 printing-errors guide as part 2 with both plates', () => {
    const article = blogArticles.find((item) => item.slug === 'errores-impresion-billete-50000-precio');
    assert.ok(article);
    assert.equal(article.slugEn, 'printing-errors-50000-peso-note-price');
    assert.deepEqual(article.image, {
      es: '/uploads/variaciones-errores-impresion-billete-50000-pesos-garcia-marquez.jpg',
      en: '/uploads/variations-printing-errors-50000-peso-garcia-marquez.jpg',
    });
    assert.equal(article.imageWidth, 1600);
    assert.equal(article.imageHeight, 900);
    assert.equal(article.imageFit, 'contain');
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    assert.ok(article.directAnswer?.es);
    assert.ok(article.directAnswer?.en);
    for (const name of [
      'variaciones-errores-impresion-billete-50000-pesos-garcia-marquez.jpg',
      'variaciones-errores-impresion-billete-50000-pesos-garcia-marquez-card.jpg',
      'variations-printing-errors-50000-peso-garcia-marquez.jpg',
      'variations-printing-errors-50000-peso-garcia-marquez-card.jpg',
      'errores-fabricacion-seriados-discordantes-doble-impresion-billete-50000.jpg',
      'errores-fabricacion-seriados-discordantes-doble-impresion-billete-50000-card.jpg',
      'manufacturing-errors-mismatched-serials-double-print-50000.jpg',
      'manufacturing-errors-mismatched-serials-double-print-50000-card.jpg',
    ]) {
      assert.equal(existsSync(new URL(`../../public/uploads/${name}`, import.meta.url)), true, name);
    }
    assert.match(article.bodyHtml.es, /errores-fabricacion-seriados-discordantes-doble-impresion-billete-50000\.jpg/);
    assert.match(article.bodyHtml.en, /manufacturing-errors-mismatched-serials-double-print-50000\.jpg/);
    assert.match(article.bodyHtml.es, /\/blog\/grados-deterioro-billete-colombiano\//);
    assert.match(article.bodyHtml.en, /\/blog\/grados-deterioro-billete-colombiano\//);
    assert.match(article.bodyHtml.es, /pcgs\.com\/banknote\/error/);
    assert.match(article.bodyHtml.en, /pmgnotes\.com\/news\/article\/9976/);
    assert.match(article.caption.es, /no reproduce billetes reales/);
    assert.match(article.caption.en, /does not reproduce real notes/);
  });

  it('publishes the Calarcá 1952 essay from checked sources and without a price', () => {
    const article = blogArticles.find((item) => item.slug === 'cacique-calarca-trascendencia-numismatica');
    assert.ok(article);
    assert.equal(article.slugEn, 'cacique-calarca-numismatic-afterlife');
    assert.equal(article.title.es, 'Cacique Calarcá: Trascendencia Numismática');
    assert.equal(article.image, '/uploads/cacique-calarca-10-centavos-1952-b.jpg');
    assert.equal(article.imageWidth, 1792);
    assert.equal(article.imageHeight, 1008);
    assert.equal(
      existsSync(new URL('../../public/uploads/cacique-calarca-10-centavos-1952-b.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/cacique-calarca-10-centavos-1952-b-card.jpg', import.meta.url)),
      true,
    );
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /6[.,]035[.,]000/);
      assert.match(html, /KM# 212\.1/);
      assert.match(html, /elsalondecris\.blogspot\.com/);
      assert.match(html, /N# 10912|pieces10912/);
      assert.doesNotMatch(html, /\$\s?\d/);
      assert.doesNotMatch(html, /1[.,]351/);
      assert.doesNotMatch(html, /Sedwick|Fort Lauderdale|cuatro millones|4 millones/i);
    }
    assert.match(article.claim.noteEs, /1987/);
    assert.match(article.claim.noteEs, /Baltasar/);
  });

  it('publishes the Gaitán Castro essay from checked sources and without a price', () => {
    const article = blogArticles.find((item) => item.slug === 'fidel-castro-en-billete-colombiano');
    assert.ok(article);
    assert.equal(article.slugEn, 'fidel-castro-on-colombian-1000-peso-note');
    assert.equal(article.title.es, 'Fidel Castro en el mil pesos de Gaitán');
    assert.equal(article.image, '/uploads/fidel-castro-billete-mil-pesos-gaitan.jpg');
    assert.equal(article.imageWidth, 1200);
    assert.equal(article.imageHeight, 900);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/fidel-castro-billete-mil-pesos-gaitan.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/fidel-castro-billete-mil-pesos-gaitan-card.jpg', import.meta.url)),
      true,
    );
    assert.match(
      readFileSync(new URL('../pages/index.astro', import.meta.url), 'utf8'),
      /ogImage="\/images\/grabado-talla-dulce-eva-peron-billete-argentino.jpg"/,
    );
    assert.equal(
      article.imageAlt.es,
      'Detalle del grabado del billete de 1.000 pesos: Jorge Eliécer Gaitán con el brazo en alto ante la multitud y la firma Gaitán',
    );
    assert.equal(
      article.imageAlt.en,
      'Detail from the 1,000-peso note engraving: Jorge Eliécer Gaitán with raised arm before the crowd and the Gaitán signature',
    );
    assert.match(article.caption.es, /Detalle del mil pesos de Gaitán/);
    assert.doesNotMatch(article.caption.es, /serial 69394998/);
    assert.match(article.image, /fidel-castro-billete-mil-pesos-gaitan/);
    assert.ok(article.primarySources?.length >= 8);
    const sourceUrls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(sourceUrls, /banrep\.gov\.co/);
    assert.match(sourceUrls, /colombiareports\.com/);
    assert.match(sourceUrls, /banknotenews\.com/);
    assert.match(sourceUrls, /wradio\.com\.co/);
    assert.doesNotMatch(sourceUrls, /wikipedia\.org|facebook\.com|youtube\.com/i);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /BG# 439/);
      assert.match(html, /98[.,]050[.,]000/);
      assert.match(html, /José Antonio Suárez/);
      assert.match(html, /\/coleccion\/colombia\/1000-pesos-error-2000\//);
      assert.match(html, /banrep\.gov\.co/);
      assert.match(html, /essay-lanes/);
      assert.match(html, /essay-trio/);
      assert.doesNotMatch(html, /fidel-castro-billete-1000-pesos/);
      assert.doesNotMatch(html, /wikipedia\.org/i);
      assert.doesNotMatch(html, /US\$0[.,]55|56 centavos|22 céntimos/i);
    }
    assert.match(article.bodyHtml.es, /31 de marzo/);
    assert.match(article.bodyHtml.es, /7 de abril/);
    assert.match(article.bodyHtml.en, /31 March/);
    assert.match(article.bodyHtml.en, /7 April/);
    assert.match(article.claim.noteEs, /2[.,]300 millones/);
    assert.match(article.claim.noteEs, /ensayo/);
  });

  it('publishes the Colombian valuation guide without a price list', () => {
    const article = blogArticles.find((item) => item.slug === 'como-se-valora-un-billete-colombiano');
    assert.ok(article);
    assert.match(article.bodyHtml.es, /no publica listas de precios/);
    assert.doesNotMatch(article.bodyHtml.es, /\$\d{2,}/);
    assert.match(article.bodyHtml.es, /\/glosario\/pmg-pcgs\//);
    assert.match(article.bodyHtml.es, /\/glosario\/pick\//);
    assert.match(article.bodyHtml.es, /\/coleccion\/colombia\/2000-pesos-2008\//);
    assert.equal(article.slugEn, 'how-colombian-banknotes-are-valued');
    assert.equal(article.image, '/uploads/como-valorar-billete-colombiano.jpg');
    assert.equal(
      existsSync(new URL('../../public/uploads/como-valorar-billete-colombiano.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/como-valorar-billete-colombiano-card.jpg', import.meta.url)),
      true,
    );
    assert.match(article.imageAlt.es, /Francisco de Paula Santander/);
    assert.match(article.imageAlt.en, /Francisco de Paula Santander/);
    const certification = blogArticles.find((item) => item.slug === 'mejores-empresas-certificacion-monedas-billetes');
    assert.equal(certification.image, '/uploads/mejores-empresas-certificacion-monedas-billetes.jpg');
  });

  it('shows the imprint essay figures from files that exist and links live catalog pages', () => {
    const article = blogArticles.find(
      (item) => item.slug === 'tres-imprentas-misterio-pie-imprenta-billetes-colombianos',
    );
    assert.ok(article);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.doesNotMatch(html, /href="[^"]*banco-de-la-republica-5000-pesos-oro-specimen/);
      assert.doesNotMatch(html, /1986-specimen/);
      assert.match(html, /\/coleccion\/colombia\/2000-pesos-oro-1983\//);
      assert.match(html, /\/coleccion\/colombia\/5000-pesos-oro-1993\//);
      assert.match(html, /1993-specimen-640\.webp/);
      assert.match(html, /5000-pesos-oro-1993-82210365\.webp/);
    }
    assert.equal(
      existsSync(new URL('../../public/uploads/colombia-banco-de-la-republica-2000-pesos-oro-1993-specimen-640.webp', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/colombia-banco-de-la-republica-5000-pesos-oro-1993-82210365.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/colombia-banco-de-la-republica-5000-pesos-oro-1993-82210365.webp', import.meta.url)),
      true,
    );
    const redirect = lookupGscRedirect('/coleccion/colombia/banco-de-la-republica-5000-pesos-oro-specimen/');
    assert.equal(redirect?.status, 301);
    assert.equal(redirect?.target, '/coleccion/colombia/5000-pesos-oro-1993/');
  });
});

describe('editorial upload images', () => {
  const publicRoot = new URL('../../public/', import.meta.url);

  function cardSibling(src) {
    if (!src.includes('/uploads/') || src.includes('-card.')) return null;
    return src.replace(/(\.[a-z0-9]+)$/i, '-card$1');
  }

  function assertPublicFile(src, label) {
    const path = src.split(/[?#]/)[0];
    assert.equal(path.startsWith('/'), true, `${label} ${src}`);
    assert.equal(existsSync(new URL(path.slice(1), publicRoot)), true, `${label} missing ${path}`);
  }

  it('ships a -card sibling for every blog and news upload the index requests', () => {
    for (const article of [...blogArticles, ...newsArticles]) {
      if (!article.image) continue;
      const paths =
        typeof article.image === 'string'
          ? [article.image]
          : [...new Set([article.image.es, article.image.en].filter(Boolean))];
      for (const path of paths) {
        assertPublicFile(path, article.slug);
        const card = cardSibling(path);
        if (card) assertPublicFile(card, `${article.slug} card`);
      }
    }
  });

  it('resolves inline blog figures to files that exist', () => {
    const srcRe = /<img\b[^>]*\ssrc="([^"]+)"/g;
    for (const article of blogArticles) {
      for (const locale of ['es', 'en']) {
        const html = article.bodyHtml[locale] ?? '';
        for (const match of html.matchAll(srcRe)) {
          const src = match[1];
          if (/^https?:\/\//.test(src)) continue;
          assertPublicFile(src, `${article.slug} ${locale}`);
        }
      }
    }
  });
});

describe('October 2026 Colombian fair notes', () => {
  it('publishes the Bogotá philatelic show and the Manizales fair from named sources', () => {
    const bogota = newsArticles.find((item) => item.slug === 'xxxvii-exposicion-filatelica-nacional-bogota-2026');
    const manizales = newsArticles.find((item) => item.slug === 'feria-numismatica-cable-plaza-manizales-2026');
    assert.ok(bogota);
    assert.ok(manizales);
    assert.equal(bogota.slugEn, '37th-national-philatelic-show-bogota-2026');
    assert.equal(manizales.slugEn, 'numismatic-fair-cable-plaza-manizales-2026');
    assert.equal(bogota.sourceName, 'Pulzo');
    assert.equal(manizales.sourceName, 'La Patria');
    assert.match(bogota.bodyHtml.es, /XXXVII/);
    assert.match(bogota.bodyHtml.es, /Club El Cubo Colsubsidio/);
    assert.match(bogota.bodyHtml.en, /37th/);
    assert.match(manizales.bodyHtml.es, /Cable Plaza/);
    assert.match(manizales.bodyHtml.es, /22 al 25 de octubre/);
    assert.match(manizales.bodyHtml.en, /22 to 25 October/);
    for (const article of [bogota, manizales]) {
      assert.equal(article.claim, null);
      for (const locale of ['es', 'en']) {
        assert.match(article.bodyHtml[locale], /\/glosario\/numismatica\//);
        assert.match(article.bodyHtml[locale], /\/glosario\/notafilia\//);
        assert.doesNotMatch(article.bodyHtml[locale], /US\$|€\s?\d|millones de pesos/i);
      }
    }
  });
});

describe('Málaga numismatics note', () => {
  it('publishes the Diario Sur portrait without a price or a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'numismatica-malaga-gonzalez-2026');
    assert.ok(article);
    assert.equal(article.slugEn, 'numismatics-malaga-gonzalez-2026');
    assert.equal(article.published, '2026-10-27');
    assert.equal(article.sourceName, 'Diario Sur');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/calle-molina-lario-centro-malaga.jpg');
    assert.equal(article.imageWidth, 1600);
    assert.equal(article.imageHeight, 1067);
    assert.equal(
      existsSync(new URL('../../public/uploads/calle-molina-lario-centro-malaga.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/calle-molina-lario-centro-malaga-card.jpg', import.meta.url)),
      true,
    );
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /Molina Lario/);
      assert.match(html, /1981/);
      assert.match(html, /1890/);
      assert.match(html, /1897/);
      assert.match(html, /\/glosario\/numismatica\//);
      assert.match(html, /\/coleccion\/espana-numismatica\/2-escudos-sevilla-felipe-ii-s-d\//);
      assert.match(html, /\/coleccion\/espana-numismatica\/medio-escudo-madrid-1757-jb\//);
      assert.doesNotMatch(html, /500\s?%|€|\$\s?\d|US\$/);
    }
    assert.match(article.bodyHtml.es, /Gonzalo González/);
    assert.match(article.bodyHtml.es, /Alfonso XIII/);
    assert.match(article.bodyHtml.en, /Alfonso XIII/);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
  });
});

describe('November 2026 news notes', () => {
  it('publishes Mexicali, Aranda, Palau, and Guadalajara without a price or a new holding', () => {
    const mexicali = newsArticles.find((item) => item.slug === 'convencion-numismatica-mexicali-2026');
    const aranda = newsArticles.find((item) => item.slug === 'relevo-coleccionismo-aranda-2026');
    const palau = newsArticles.find((item) => item.slug === 'moneda-fantasmagorica-palau-2022');
    const guadalajara = newsArticles.find((item) => item.slug === 'convencion-numismatica-guadalajara-2026');
    assert.ok(mexicali && aranda && palau && guadalajara);
    assert.equal(mexicali.slugEn, 'mexicali-numismatic-convention-2026');
    assert.equal(aranda.slugEn, 'collecting-handoff-aranda-2026');
    assert.equal(palau.slugEn, 'palau-ghost-silver-coin-2022');
    assert.equal(guadalajara.slugEn, 'guadalajara-numismatic-convention-2026');
    assert.equal(mexicali.published, '2026-11-03');
    assert.equal(mexicali.sourceName, 'La Voz de la Frontera');
    assert.equal(aranda.sourceName, 'Diario de la Ribera');
    assert.equal(palau.sourceName, 'El Nuevo Día');
    assert.equal(guadalajara.sourceName, 'El Occidental');
    for (const article of [mexicali, aranda, palau, guadalajara]) {
      assert.equal(article.claim, null);
      assert.ok(article.seoTitle.es.length <= 48);
      assert.ok(article.seoTitle.en.length <= 48);
      assert.ok(article.description.es.length <= 155);
      assert.ok(article.description.en.length <= 155);
      assert.equal(existsSync(new URL(`../../public${article.image}`, import.meta.url)), true);
      assert.equal(
        existsSync(new URL(`../../public${article.image.replace('.jpg', '-card.jpg')}`, import.meta.url)),
        true,
      );
      for (const locale of ['es', 'en']) {
        const html = article.bodyHtml[locale];
        assert.match(html, /\/glosario\/(numismatica|notafilia)\//);
        assert.doesNotMatch(html, /US\$|€\s?\d|millones de pesos/i);
      }
    }
    assert.match(mexicali.bodyHtml.es, /13, el 14 y el 15 de noviembre de 2026/);
    assert.match(mexicali.bodyHtml.es, /10:00 a 19:00/);
    assert.match(mexicali.bodyHtml.es, /Ricardo de León Tallavas/);
    assert.match(mexicali.bodyHtml.en, /13, 14, and 15 November 2026/);
    assert.match(aranda.bodyHtml.es, /David Cuesta Carrasco/);
    assert.match(aranda.bodyHtml.es, /6 de noviembre/);
    assert.match(aranda.bodyHtml.es, /48\.ª/);
    assert.match(aranda.bodyHtml.en, /6 November/);
    assert.match(palau.bodyHtml.es, /2\.500/);
    assert.match(palau.bodyHtml.es, /\.999/);
    assert.match(palau.bodyHtml.es, /1-dolar-aguila-plata-1988/);
    assert.match(palau.bodyHtml.en, /2,500/);
    assert.doesNotMatch(palau.bodyHtml.es, /139/);
    assert.match(guadalajara.bodyHtml.es, /38\.ª/);
    assert.match(guadalajara.bodyHtml.es, /Hotel Baruk/);
    assert.match(guadalajara.bodyHtml.es, /no consta quién/);
    assert.match(guadalajara.bodyHtml.en, /38th/);
  });
});

describe('1932-S Washington quarter note', () => {
  it('publishes the Heritage MS66+ realization from CoinWeek and PCGS, without a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'cuarto-washington-1932-s-heritage-76250');
    assert.ok(article);
    assert.equal(article.slugEn, '1932-s-washington-quarter-heritage-76250');
    assert.equal(article.published, '2026-11-03');
    assert.equal(article.sourceName, 'CoinWeek');
    assert.equal(article.image, '/uploads/cuarto-washington-1932-tipo-flanagan.jpg');
    assert.equal(article.imageWidth, 1600);
    assert.equal(article.imageHeight, 800);
    assert.equal(
      existsSync(new URL('../../public/uploads/cuarto-washington-1932-tipo-flanagan.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/cuarto-washington-1932-tipo-flanagan-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    assert.match(article.claim.noteEs, /76\.250/);
    assert.match(article.claim.noteEs, /prima/);
    assert.match(article.claim.noteEn, /76,250/);
    assert.match(article.claim.noteEn, /premium/);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /coinweek\.com\/1932-s-washington-quarter/);
    assert.match(urls, /pcgs\.com\/coinfacts\/coin\/1932-s-25c\/5792/);
    assert.match(urls, /sixbid\.com/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /408[,.]000/);
      assert.match(html, /5792/);
      assert.match(html, /lote 3069|lot 3069/);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /\/glosario\/escala-sheldon\//);
      assert.match(html, /1-dolar-morgan-1887-s/);
      assert.match(html, /Filadelfia|Philadelphia/);
      assert.match(html, /no está en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
    }
  });
});

describe('1945-S Micro S Mercury dime note', () => {
  it('publishes the CoinWeek and PCGS figures without treating US$25,875 as the PCGS record', () => {
    const article = newsArticles.find((item) => item.slug === 'dime-mercury-1945-s-micro-s-25875');
    assert.ok(article);
    assert.equal(article.slugEn, '1945-s-micro-s-mercury-dime-25875');
    assert.equal(article.published, '2026-11-04');
    assert.equal(article.sourceName, 'CoinWeek');
    assert.equal(article.image, '/uploads/dime-mercury-1938-san-francisco.jpg');
    assert.equal(article.imageWidth, 1600);
    assert.equal(article.imageHeight, 800);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/dime-mercury-1938-san-francisco.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/dime-mercury-1938-san-francisco-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    assert.match(article.claim.noteEs, /25\.875/);
    assert.match(article.claim.noteEs, /25\.850/);
    assert.match(article.claim.noteEs, /prima/);
    assert.match(article.claim.noteEn, /25,875/);
    assert.match(article.claim.noteEn, /25,850/);
    assert.match(article.claim.noteEn, /premium/);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /coinweek\.com\/the-1945-s-micro-s-mercury-dime/);
    assert.match(urls, /pcgs\.com\/coinfacts\/coin\/1945-s-10c-micro-fb\/5063/);
    assert.match(urls, /pcgs\.com\/coinfacts\/coin\/1945-s-10c-micro-s\/5062/);
    assert.match(urls, /pcgs\.com\/news\/the-lowdown-on-the-1945-s-micro-s-mercury-dime/);
    assert.match(urls, /greatcollections\.com\/Coin\/669971/);
    assert.match(article.bodyHtml.es, /41\.920\.000/);
    assert.match(article.bodyHtml.en, /41,920,000/);
    assert.match(article.bodyHtml.es, /30\.000/);
    assert.match(article.bodyHtml.es, /1\.500/);
    assert.match(article.bodyHtml.en, /30,000/);
    assert.match(article.bodyHtml.en, /1,500/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /5063/);
      assert.match(html, /5062/);
      assert.match(html, /36776596/);
      assert.match(html, /31080493/);
      assert.match(html, /FS-512/);
      assert.match(html, /Bernard J\. Maier/);
      assert.match(html, /David W\. Lange/);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /\/glosario\/escala-sheldon\//);
      assert.match(html, /1-dolar-morgan-1887-s/);
      assert.match(html, /1938-S/);
      assert.match(html, /colección virtual de Notofilia|virtual collection/);
    }
  });
});

describe('Ogando León shop note', () => {
  it('publishes the Leonoticias video and Pérez report without a price or a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'ogando-filatelia-numismatica-leon');
    assert.ok(article);
    assert.equal(article.slugEn, 'ogando-philately-numismatics-leon');
    assert.equal(article.published, '2026-11-03');
    assert.equal(article.sourceName, 'Leonoticias');
    assert.equal(
      article.sourceUrl,
      'https://www.leonoticias.com/leon/vende-filatelia-numismatica-ogando-20261028080517-nt.html',
    );
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/letrero-calle-renueva-leon.jpg');
    assert.equal(article.imageWidth, 1600);
    assert.equal(article.imageHeight, 1200);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/letrero-calle-renueva-leon.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/letrero-calle-renueva-leon-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /vende-filatelia-numismatica-ogando-20261028080517-nt\.html/);
    assert.match(urls, /ogando-numismatica-leon-vive-mejor-momentono-damos-20261103133029-nt\.html/);
    assert.match(urls, /filateliaynumismaticaogando\.com/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /Enrique Alonso Cadenas/);
      assert.match(html, /1978/);
      assert.match(html, /Renueva/);
      assert.match(html, /Sandra Santos/);
      assert.match(html, /Álvaro Pérez/);
      assert.match(html, /no damos a abasto a trabajar/);
      assert.match(html, /\/glosario\/numismatica\//);
      assert.match(html, /\/glosario\/notafilia\//);
      assert.match(html, /\/glosario\/escudo\//);
      assert.match(html, /8-escudos-popayan-1801-p-jf/);
      assert.match(html, /2-escudos-sevilla-felipe-ii-s-d/);
      assert.doesNotMatch(html, /€|US\$|\$\s?\d/);
    }
    assert.match(article.bodyHtml.es, /4 minutos y 7 segundos/);
    assert.match(article.bodyHtml.es, /10:00 a 13:30/);
    assert.match(article.bodyHtml.en, /4 minutes and 7 seconds/);
    assert.match(article.bodyHtml.en, /10:00 to 13:30/);
    assert.match(article.bodyHtml.en, /three people/);
  });
});

describe('2026 Morgan and Peace Diamond Field note', () => {
  it('publishes the Mint list price and keeps the 2026 coins out of the case', () => {
    const article = newsArticles.find((item) => item.slug === 'dolares-morgan-peace-2026-campo-diamante');
    assert.ok(article);
    assert.equal(article.slugEn, '2026-morgan-peace-dollars-diamond-field');
    assert.equal(article.published, '2026-11-06');
    assert.equal(article.sourceName, 'CoinWeek');
    assert.equal(
      article.sourceUrl,
      'https://coinweek.com/2026-morgan-and-peace-dollars-debut-the-mints-first-diamond-field-finish/',
    );
    assert.equal(article.claim.kindEs, 'Precio de lista de la Mint');
    assert.match(article.claim.noteEs, /US\$375/);
    assert.match(article.claim.noteEs, /262\.500/);
    assert.equal(article.image, '/uploads/dolar-morgan-1879-san-francisco.jpg');
    assert.equal(article.imageWidth, 1500);
    assert.equal(article.imageHeight, 1500);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/dolar-morgan-1879-san-francisco.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/dolar-morgan-1879-san-francisco-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /coinweek\.com\/2026-morgan-and-peace-dollars/);
    assert.match(urls, /globenewswire\.com\/news-release\/2026\/11\/05\/3396857/);
    assert.match(urls, /ngccoin\.com\/news\/article\/15694/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /26XS/);
      assert.match(html, /Sharon McPike/);
      assert.match(html, /Diamond Field/);
      assert.match(html, /1776 ~ 2026/);
      assert.match(html, /privy mark|marca privy/);
      assert.match(html, /Liberty Bell mintmark/);
      assert.match(html, /0[.,]859/);
      assert.match(html, /38[.,]10/);
      assert.match(html, /1[.,]718/);
      assert.match(html, /26[.,]73/);
      assert.match(html, /Anthony de Francisci/);
      assert.match(html, /TRVST/);
      assert.match(html, /usmint\.gov/);
      assert.match(html, /\/glosario\/marca-privy\//);
      assert.match(html, /\/glosario\/dolar-morgan\//);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /\/glosario\/anverso\//);
      assert.match(html, /\/coleccion\/estados-unidos-numismatica\/dolar-morgan-emision-original-1878-1904\//);
      assert.match(html, /\/coleccion\/estados-unidos-numismatica\/1-dolar-morgan-1883\//);
      assert.match(html, /\/noticias\/marcas-privilegio-mint-2026\//);
      assert.match(html, /colección virtual de Notofilia|virtual collection/);
      assert.match(html, /No abrimos esa ficha|We did not open that page/);
      assert.match(html, /no abre el texto de la ley|does not open the text of the act/);
    }
    assert.match(article.bodyHtml.es, /12 de noviembre de 2026/);
    assert.match(article.bodyHtml.es, /262\.500/);
    assert.match(article.bodyHtml.en, /12 November 2026/);
    assert.match(article.bodyHtml.en, /262,500/);
  });
});

describe('Cayman E-series banknote note', () => {
  it('publishes the Cabinet concept and the Compass report without a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'serie-e-billetes-caiman-carlos-iii');
    assert.ok(article);
    assert.equal(article.slugEn, 'cayman-e-series-banknotes-charles-iii');
    assert.equal(article.published, '2026-11-04');
    assert.equal(article.sourceName, 'Cayman Compass');
    assert.equal(
      article.sourceUrl,
      'https://www.caymancompass.com/2026/11/04/design-for-new-banknotes-with-kings-image-under-way/',
    );
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/entrada-asamblea-legislativa-caiman.jpg');
    assert.equal(article.imageWidth, 1200);
    assert.equal(article.imageHeight, 1600);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/entrada-asamblea-legislativa-caiman.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/entrada-asamblea-legislativa-caiman-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /caymancompass\.com\/2026\/11\/04\/design-for-new-banknotes/);
    assert.match(urls, /gov\.ky\/documents\/35692/);
    assert.match(urls, /cima\.ky\/circulating-banknotes/);
    assert.match(urls, /cima\.ky\/currency-statistics/);
    assert.match(urls, /bankofengland\.co\.uk\/news\/2024\/june/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /Norma Connolly/);
      assert.match(html, /Carlos III|Charles III/);
      assert.match(html, /De La Rue/);
      assert.match(html, /Monnaie de Paris/);
      assert.match(html, /156/);
      assert.match(html, /2011/);
      assert.match(html, /158[.,]210[.,]295/);
      assert.match(html, /320[.,]110/);
      assert.match(html, /700[.,]000/);
      assert.match(html, /on the back/);
      assert.match(html, /for the foreseeable future/);
      assert.match(html, /\/glosario\/notafilia\//);
      assert.match(html, /\/glosario\/serie\//);
      assert.match(html, /\/glosario\/anverso\//);
      assert.match(html, /\/glosario\/filigrana\//);
      assert.match(html, /no nombra al rey|does not name the king/);
      assert.match(html, /colección virtual de Notofilia|virtual collection/);
      assert.doesNotMatch(html, /US\$|€/);
    }
    assert.match(article.bodyHtml.es, /21 de octubre de 2026/);
    assert.match(article.bodyHtml.es, /no hay fecha oficial de lanzamiento/);
    assert.match(article.bodyHtml.en, /21 October 2026/);
    assert.match(article.bodyHtml.en, /no official launch date/);
  });
});

describe('November 9 2026 Numismatic News notes', () => {
  it('publishes the 1982 cents, China gold demand, and Nepal and South Ossetia notes without a coin price', () => {
    const cents = newsArticles.find((item) => item.slug === 'centavos-lincoln-1982-siete-variedades');
    const gold = newsArticles.find((item) => item.slug === 'oro-china-monedas-suben-joyeria-baja');
    const notes = newsArticles.find((item) => item.slug === 'billetes-nepal-osetia-sur-noviembre-2026');
    assert.ok(cents && gold && notes);
    assert.equal(cents.slugEn, 'seven-1982-lincoln-cent-varieties');
    assert.equal(gold.slugEn, 'china-gold-coins-up-jewelry-down');
    assert.equal(notes.slugEn, 'new-notes-nepal-south-ossetia-november-2026');
    assert.equal(cents.published, '2026-11-09');
    assert.equal(gold.published, '2026-11-09');
    assert.equal(notes.published, '2026-11-09');
    assert.equal(cents.sourceName, 'Numismatic News');
    assert.equal(gold.sourceName, 'Numismatic News');
    assert.equal(notes.sourceName, 'Numismatic News');
    assert.equal(cents.claim, null);
    assert.equal(gold.claim, null);
    assert.equal(notes.claim, null);
    for (const article of [cents, gold, notes]) {
      assert.ok(article.seoTitle.es.length <= 48);
      assert.ok(article.seoTitle.en.length <= 48);
      assert.ok(article.description.es.length <= 155);
      assert.ok(article.description.en.length <= 155);
      assert.equal(
        existsSync(new URL(`../../public${article.image}`, import.meta.url)),
        true,
      );
      assert.equal(
        existsSync(new URL(`../../public${article.image.replace('.jpg', '-card.jpg')}`, import.meta.url)),
        true,
      );
    }
    for (const locale of ['es', 'en']) {
      const centHtml = cents.bodyHtml[locale];
      assert.match(centHtml, /97[,.]5/);
      assert.match(centHtml, /3[,.]11/);
      assert.match(centHtml, /2[,.]5 g/);
      assert.match(centHtml, /1943/);
      assert.match(centHtml, /1974/);
      assert.match(centHtml, /Research Triangle Institute/);
      assert.match(centHtml, /noy-nac/);
      assert.match(centHtml, /\/glosario\/ceca\//);
      assert.match(centHtml, /\/glosario\/numismatica\//);
      assert.match(centHtml, /colección virtual de Notofilia|virtual collection/);
      assert.match(centHtml, /no convierte ese silencio|does not turn that silence/);
      assert.doesNotMatch(centHtml, /US\$|€|\$\s?\d/);
      const goldHtml = gold.bodyHtml[locale];
      assert.match(goldHtml, /511[,.]412/);
      assert.match(goldHtml, /132[,.]133/);
      assert.match(goldHtml, /339[,.]336/);
      assert.match(goldHtml, /33[,.]88/);
      assert.match(goldHtml, /28[,.]42/);
      assert.match(goldHtml, /50[,.]0/);
      assert.match(goldHtml, /Yu Qian/);
      assert.match(goldHtml, /J04445744/);
      assert.match(goldHtml, /\/coleccion\/china\/100-yuan\//);
      assert.match(goldHtml, /\/coleccion\/china\//);
      assert.match(goldHtml, /no lo copia|does not copy/);
      assert.match(goldHtml, /consumo, no el precio|consumption, not the price/);
      assert.doesNotMatch(goldHtml, /US\$|€|\$\s?\d|4026|879[,.]03/);
      const noteHtml = notes.bodyHtml[locale];
      assert.match(noteHtml, /Bishwanath Poudel/);
      assert.match(noteHtml, /Lachhoka/);
      assert.match(noteHtml, /Lhonchok/);
      assert.match(noteHtml, /Vasso/);
      assert.match(noteHtml, /Vaso/);
      assert.match(noteHtml, /Goznak/);
      assert.match(noteHtml, /20 de septiembre de 2026|20 September 2026/);
      assert.match(noteHtml, /no elige una grafía|does not pick a spelling/);
      assert.match(noteHtml, /no la inventa|does not invent one/);
      assert.match(noteHtml, /\/glosario\/notafilia\//);
      assert.match(noteHtml, /\/glosario\/filigrana\//);
      assert.doesNotMatch(noteHtml, /US\$|€|\$\s?\d|20[,.]?000|157 x 69|157 × 69/);
    }
    assert.match(cents.bodyHtml.es, /fecha pequeña/);
    assert.match(cents.bodyHtml.en, /small date/);
    assert.match(gold.bodyHtml.es, /6 de agosto de 2026/);
    assert.match(gold.bodyHtml.en, /6 August 2026/);
    assert.match(notes.bodyHtml.es, /11 de noviembre de 2026/);
    assert.match(notes.bodyHtml.en, /11 November 2026/);
  });
});

describe('12 November 2026 Frisian gold half Philipsdaalder', () => {
  it('keeps the IJsselstein hammer and the premium on separate figures', () => {
    const article = newsArticles.find((item) => item.slug === 'medio-philipsdaalder-oro-1580');
    assert.ok(article);
    assert.equal(article.slugEn, 'gold-half-philipsdaalder-1580');
    assert.equal(article.published, '2026-11-12');
    assert.equal(article.sourceName, 'DutchNews');
    assert.equal(article.sourceUrl, 'https://www.dutchnews.nl/2026/11/frisian-gold-coin-from-16th-century-breaks-record-at-auction/');
    assert.equal(article.image, '/uploads/philipsdaalder-plata-nijmegen-1557.jpg');
    assert.equal(article.imageWidth, 2201);
    assert.equal(article.imageHeight, 1087);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.claim.currency, 'EUR');
    assert.equal(article.claim.valueIso, '2026-11-11');
    assert.equal(
      existsSync(new URL('../../public/uploads/philipsdaalder-plata-nijmegen-1557.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/philipsdaalder-plata-nijmegen-1557-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    assert.match(article.claim.noteEs, /300\.000/);
    assert.match(article.claim.noteEs, /369\.002/);
    assert.match(article.claim.noteEs, /369\.000/);
    assert.match(article.claim.noteEn, /300,000/);
    assert.match(article.claim.noteEn, /369,002/);
    assert.match(article.claim.noteEn, /369,000/);
    const sourceUrls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(sourceUrls, /ha-europe\.com\/en\/browse/);
    assert.match(sourceUrls, /dutchnews\.nl/);
    assert.match(sourceUrls, /nos\.nl/);
    assert.match(sourceUrls, /ad\.nl/);
    assert.match(sourceUrls, /ikmk\.smb\.museum/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /5574/);
      assert.match(html, /13[,.]27/);
      assert.match(html, /Rengers/);
      assert.match(html, /Delmonte/);
      assert.match(html, /29a/);
      assert.match(html, /18203563/);
      assert.match(html, /Reinhard Saczewski/);
      assert.match(html, /\/coleccion\/paises-bajos-numismatica\/ducado-utrecht-1761\//);
      assert.match(html, /\/coleccion\/paises-bajos-numismatica\//);
      assert.match(html, /\/glosario\/numismatica\//);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /colección virtual de Notofilia|virtual collection/);
      assert.match(html, /no publica|do not publish|No publicamos|do not publish the auction/i);
    }
    assert.match(article.bodyHtml.es, /300\.000 euros/);
    assert.match(article.bodyHtml.es, /369\.002 euros/);
    assert.match(article.bodyHtml.es, /Kampen/);
    assert.match(article.bodyHtml.es, /no elige entre las dos frases/);
    assert.match(article.bodyHtml.en, /€300,000/);
    assert.match(article.bodyHtml.en, /€369,002/);
    assert.match(article.bodyHtml.en, /does not choose between the two sentences/);
    const dekBlock = editorialSource.slice(
      editorialSource.indexOf('const catalogRelatedDeks'),
      editorialSource.indexOf('export function resolveRelated'),
    );
    const titleBlock = editorialSource.slice(
      editorialSource.indexOf('const catalogRelatedTitles'),
      editorialSource.indexOf('const catalogRelatedDeks'),
    );
    assert.doesNotMatch(dekBlock, /\/glosario\/numismatica\//);
    assert.doesNotMatch(titleBlock, /\/glosario\/numismatica\//);
    const cents = newsArticles.find((item) => item.slug === 'centavos-lincoln-1982-siete-variedades');
    const china = newsArticles.find((item) => item.slug === 'oro-china-monedas-suben-joyeria-baja');
    assert.equal(
      cents.related.find((item) => item.href === '/glosario/numismatica/').dek,
      'La disciplina donde cabe un centavo de bolsillo.',
    );
    assert.equal(
      china.related.find((item) => item.href === '/glosario/numismatica/').dek,
      'La disciplina del Panda, distinta del billete de la colección.',
    );
  });
});

describe('14 November 2026 Gettysburg Address quarter rolls', () => {
  it('publishes the Mint list prices from the 6 November release and does not treat them as a loose-quarter value', () => {
    const article = newsArticles.find((item) => item.slug === 'rollos-cuarto-gettysburg-13-noviembre');
    assert.ok(article);
    assert.equal(article.slugEn, 'gettysburg-address-quarter-rolls-november-13');
    assert.equal(article.published, '2026-11-14');
    assert.equal(article.sourceName, 'CoinNews');
    assert.equal(
      article.sourceUrl,
      'https://www.coinnews.net/2026/11/13/mint-launches-gettysburg-address-quarter-rolls-and-bags/',
    );
    assert.equal(article.image, '/uploads/copia-bliss-discurso-gettysburg.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 747);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.claim.currency, 'USD');
    assert.equal(article.claim.valueIso, '2026-11-06');
    assert.equal(
      existsSync(new URL('../../public/uploads/copia-bliss-discurso-gettysburg.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/copia-bliss-discurso-gettysburg-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(article.dek.es, article.description.es);
    assert.match(article.description.es, /cuenta que la Mint abrió/);
    assert.doesNotMatch(article.description.es, /abre la venta/);
    assert.match(article.claim.noteEs, /US\$56/);
    assert.match(article.claim.noteEs, /US\$63/);
    assert.match(article.claim.noteEs, /26SQRJ/);
    assert.match(article.claim.noteEs, /cuarto suelto/);
    assert.match(article.claim.noteEn, /US\$56/);
    assert.match(article.claim.noteEn, /loose quarter/);
    const sourceUrls = article.primarySources.map((source) => source.url).join('\n');
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const url of sourceUrls.split('\n')) {
      assert.ok(body.includes(url), url);
    }
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /26SQBJ/);
      assert.match(html, /26SQBK/);
      assert.match(html, /26SQRJ/);
      assert.match(html, /116-330/);
      assert.match(html, /Justin Kunz/);
      assert.match(html, /10[.,]337/);
      assert.match(html, /9[.,]194/);
      assert.match(html, /375[.,]549/);
      assert.match(html, /\/glosario\/numismatica\//);
      assert.match(html, /1-dolar-trump-1776-2026/);
      assert.match(html, /cuarto-gettysburg-ceremonia-21-octubre/);
      assert.match(html, /colección virtual de Notofilia|virtual collection/);
      assert.match(html, /no abre esas fichas|did not open those pages/);
      assert.doesNotMatch(html, /sold out|agotaron el mismo día|trackthemint/i);
    }
    assert.match(article.bodyHtml.es, /no dice si las tres opciones seguían/);
    assert.match(article.bodyHtml.en, /does not say whether the three options were still on sale/);
    assert.equal(
      article.related.find((item) => item.href === '/glosario/numismatica/').dek,
      'Monedas, billetes y medallas. Este cuarto de Gettysburg no tiene ficha.',
    );
  });
});

describe('12 November 2026 Springhead Hoard, first part', () => {
  it('keeps the BBC total apart from the catalogue hammers and from the premium', () => {
    const article = newsArticles.find((item) => item.slug === 'tesoro-springhead-primera-parte');
    assert.ok(article);
    assert.equal(article.slugEn, 'springhead-hoard-first-part');
    assert.equal(article.published, '2026-11-12');
    assert.equal(article.sourceName, 'BBC');
    assert.equal(article.sourceUrl, 'https://www.bbc.co.uk/news/articles/ckd7q75p2q39o');
    assert.equal(article.image, '/uploads/siliqua-plata-valentiniano-siscia.jpg');
    assert.equal(article.imageWidth, 2266);
    assert.equal(article.imageHeight, 2349);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.claim.currency, 'GBP');
    assert.equal(article.claim.valueIso, '2026-11-10');
    assert.equal(
      existsSync(new URL('../../public/uploads/siliqua-plata-valentiniano-siscia.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/siliqua-plata-valentiniano-siscia-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.match(article.claim.noteEs, /23\.240/);
    assert.match(article.claim.noteEs, /15\.000/);
    assert.match(article.claim.noteEn, /23,240/);
    assert.match(article.claim.noteEn, /15,000/);
    const sourceUrls = article.primarySources.map((source) => source.url).join('\n');
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const url of sourceUrls.split('\n')) {
      assert.ok(body.includes(url), url);
    }
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /114/);
      assert.match(html, /447/);
      assert.match(html, /420/);
      assert.match(html, /1948\.19\.801/);
      assert.match(html, /19C/);
      assert.match(html, /Emma Pratte/);
      assert.match(html, /Hammer Price/);
      assert.match(html, /Siscia/);
      assert.match(html, /\/glosario\/numismatica\//);
      assert.match(html, /colección virtual de Notofilia|virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.doesNotMatch(html, /media\.noonans\.co\.uk|ichef\.bbci\.co\.uk/);
    }
    assert.match(article.bodyHtml.es, /23\.240 libras/);
    assert.match(article.bodyHtml.es, /no elige el año/);
    assert.match(article.bodyHtml.es, /no inventa una prima/);
    assert.match(article.bodyHtml.en, /£23,240/);
    assert.match(article.bodyHtml.en, /does not choose the year/);
    assert.match(article.bodyHtml.en, /does not invent a premium/);
    assert.equal(
      article.related.find((item) => item.href === '/glosario/numismatica/').dek,
      'Monedas, billetes y medallas. Este tesoro de Springhead no tiene ficha.',
    );
    const cents = newsArticles.find((item) => item.slug === 'centavos-lincoln-1982-siete-variedades');
    assert.equal(
      cents.related.find((item) => item.href === '/glosario/numismatica/').dek,
      'La disciplina donde cabe un centavo de bolsillo.',
    );
  });
});

describe('15 November 2026 Cuenca notaphily expo', () => {
  it('keeps the Wissen hours and does not invent a street or a ticket price', () => {
    const article = newsArticles.find((item) => item.slug === 'expo-notafilia-cuenca-2026');
    assert.ok(article);
    assert.equal(article.slugEn, 'cuenca-notaphily-expo-2026');
    assert.equal(article.published, '2026-11-15');
    assert.equal(article.sourceName, 'El Mercurio');
    assert.equal(article.sourceUrl, 'https://elmercurio.com.ec/cuenca/2026/11/13/expo-notafilia-cuenca-2026-exposicion-billetes/');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/billete-cinco-sucres-banco-azuay.jpg');
    assert.equal(article.imageWidth, 720);
    assert.equal(article.imageHeight, 681);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/billete-cinco-sucres-banco-azuay.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/billete-cinco-sucres-banco-azuay-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /08:00/);
      assert.match(html, /19:00/);
      assert.match(html, /13:00/);
      assert.match(html, /Wissen/);
      assert.match(html, /Azuay/);
      assert.match(html, /Pablo Jarrín/);
      assert.match(html, /\/glosario\/notafilia\//);
      assert.match(html, /\/coleccion\/ecuador\//);
      assert.match(html, /colección virtual|virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.doesNotMatch(html, /elmercurio\.com\.ec\/wp-content/);
      assert.doesNotMatch(html, /US\$|€\s?\d|entrada libre|free admission/i);
    }
    assert.match(article.bodyHtml.es, /no las toma por la sede/);
    assert.match(article.bodyHtml.es, /no pone la expo de 2026 en ese auditorio/);
    assert.match(article.bodyHtml.en, /does not take them for the venue/);
    assert.match(article.bodyHtml.en, /does not place the 2026 expo in that auditorium/);
    assert.equal(
      article.related.find((item) => item.href === '/coleccion/ecuador/').dek,
      'Un sucre de 1901 y dos 100 sucres de 1993. Esta expo de Cuenca no tiene ficha.',
    );
  });
});

describe('19 November 2026 1885 Trade Dollar', () => {
  it('keeps the AL.com body figure and the headline discrepancy without a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'trade-dollar-1885-1952000');
    assert.ok(article);
    assert.equal(article.slugEn, '1885-trade-dollar-1952000');
    assert.equal(article.published, '2026-11-19');
    assert.equal(article.sourceName, 'AL.com');
    assert.equal(
      article.sourceUrl,
      'https://www.al.com/news/2026/11/rare-coin-sold-for-1925-million-at-auction.html',
    );
    assert.equal(article.image, '/uploads/dolar-comercio-estados-unidos-1873.jpg');
    assert.equal(article.imageWidth, 1600);
    assert.equal(article.imageHeight, 812);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/dolar-comercio-estados-unidos-1873.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/dolar-comercio-estados-unidos-1873-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.match(article.claim.noteEs, /1\.952\.000/);
    assert.match(article.claim.noteEs, /1,925/);
    assert.match(article.claim.noteEs, /prima/);
    assert.match(article.claim.noteEn, /1,952,000/);
    assert.match(article.claim.noteEn, /1\.925/);
    assert.match(article.claim.noteEn, /premium/);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /rare-coin-sold-for-1925-million-at-auction/);
    assert.match(urls, /auctions\.stacksbowers\.com\/lots\/view\/3-1XFL9M/);
    assert.match(urls, /alabama-family-collection/);
    assert.match(urls, /landmark-1885-trade-dollar/);
    assert.match(urls, /popsci\.com\/technology\/1885-silver-trade-dollar-auction/);
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /1[,.]952[,.]000/);
      assert.match(html, /Proof-63\+/);
      assert.match(html, /JD-1/);
      assert.match(html, /Snowden/);
      assert.match(html, /Olsen-French/);
      assert.match(html, /2113/);
      assert.match(html, /\/glosario\/escala-sheldon\//);
      assert.match(html, /\/coleccion\/estados-unidos-numismatica\//);
      assert.match(html, /1-dolar-morgan-1885-cc/);
      assert.match(html, /colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.doesNotMatch(html, /stacksbowers\.com\/.*\.(jpg|png|webp)/i);
    }
  });
});

describe('22 November 2026 Szombathely Celtic hoard', () => {
  it('publishes the Szombathely Celtic silver hoard from the reports it opened, without a price', () => {
    const article = newsArticles.find((item) => item.slug === 'tesoro-tetradracmas-celtas-szombathely');
    assert.ok(article);
    assert.equal(article.slugEn, 'szombathely-celtic-tetradrachm-hoard');
    assert.equal(article.published, '2026-11-22');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/moneda-plata-norico-cabeza-caballo.jpg');
    assert.equal(article.imageWidth, 2432);
    assert.equal(article.imageHeight, 1200);
    assert.equal(article.imageFit, 'contain');
    assert.equal(
      existsSync(new URL('../../public/uploads/moneda-plata-norico-cabeza-caballo.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/moneda-plata-norico-cabeza-caballo-card.jpg', import.meta.url)),
      true,
    );
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /livescience\.com\/archaeology\/2-200-year-old-celtic-silver-coin-hoard/);
    assert.match(urls, /vaol\.hu\/helyi-kozelet\/2026\/11\/ezustkincs-a-foldben/);
    assert.match(urls, /catalogue\.bnf\.fr\/ark:\/12148\/cb44808821h/);
    assert.match(urls, /gallica\.bnf\.fr\/ark:\/12148\/btv1b112922461/);
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /Velem/);
      assert.match(html, /Szombathely/);
      assert.match(html, /9916A/);
      assert.match(html, /11[,.]71/);
      assert.match(html, /Kreiter/);
      assert.match(html, /Savaria/);
      assert.match(html, /\/glosario\/numismatica\//);
      assert.match(html, /colección virtual de Notofilia|Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.doesNotMatch(html, /\$/);
      assert.doesNotMatch(html, /\b208\b/);
      assert.doesNotMatch(html, /7[,.]5/);
      assert.doesNotMatch(html, /livescience\.com\/.*\.(jpg|png|webp)/i);
    }
  });
});

describe('27 November 2026 news', () => {
  it('publishes the Stockholm hoard, the 1917-D quarter, and the 2027 Birth Set without a price', () => {
    const slugs = [
      ['tesoro-plata-estocolmo-siglo-xii', 'stockholm-twelfth-century-silver-hoard', '/uploads/moneda-plata-knut-eriksson.jpg', 1800, 1742],
      ['cuarto-1917-d-tipo-2-cac', '1917-d-type-2-quarter-cac', '/uploads/cuarto-libertad-de-pie-1917.jpg', 1760, 860],
      ['birth-set-2027-huellas-silver-eagle', '2027-birth-set-footprints-silver-eagle', '/uploads/anverso-dolar-plata-libertad-caminante.jpg', 1800, 1800],
    ];
    for (const [slug, slugEn, image, width, height] of slugs) {
      const article = newsArticles.find((item) => item.slug === slug);
      assert.ok(article, slug);
      assert.equal(article.slugEn, slugEn);
      assert.equal(article.published, '2026-11-27');
      assert.equal(article.claim, null);
      assert.equal(article.image, image);
      assert.equal(article.imageWidth, width);
      assert.equal(article.imageHeight, height);
      assert.equal(article.imageFit, 'contain');
      assert.equal(article.dek.es, article.description.es);
      assert.equal(article.dek.en, article.description.en);
      assert.ok(article.seoTitle.es.length <= 48);
      assert.ok(article.seoTitle.en.length <= 48);
      assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
      assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
      assert.equal(existsSync(new URL(`../../public${image}`, import.meta.url)), true);
      assert.equal(existsSync(new URL(`../../public${image.replace('.jpg', '-card.jpg')}`, import.meta.url)), true);
      const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
      for (const source of article.primarySources) {
        assert.ok(body.includes(source.url), source.url);
      }
      for (const locale of ['es', 'en']) {
        const html = article.bodyHtml[locale];
        assert.match(html, /colección virtual de Notofilia|Notofilia’s virtual collection/);
        assert.match(html, /No publicamos|do not publish/i);
        assert.doesNotMatch(html, /\$/);
      }
    }
    const stockholm = newsArticles.find((item) => item.slug === 'tesoro-plata-estocolmo-siglo-xii');
    assert.match(stockholm.bodyHtml.es, /veinte mil/);
    assert.match(stockholm.bodyHtml.es, /KANUTUS/);
    assert.match(stockholm.bodyHtml.en, /twenty thousand/);
    const quarter = newsArticles.find((item) => item.slug === 'cuarto-1917-d-tipo-2-cac');
    assert.match(quarter.bodyHtml.es, /25668621/);
    assert.match(quarter.bodyHtml.es, /2321492/);
    const quarterProse = `${quarter.bodyHtml.es} ${quarter.bodyHtml.en}`.replace(/https?:\/\/[^"<\s]+/g, '');
    assert.doesNotMatch(quarterProse, /134[,.]?200|43[,.]200|26[,.]840/);
    const birth = newsArticles.find((item) => item.slug === 'birth-set-2027-huellas-silver-eagle');
    assert.match(birth.bodyHtml.es, /27RD/);
    assert.match(birth.bodyHtml.es, /1-dolar-aguila-plata-1988/);
    assert.match(birth.bodyHtml.en, /aguila-de-plata-1986-2026/);
  });

  it('updates the Mørstad note with Fox News and does not adopt a 6,000 count', () => {
    const article = newsArticles.find((item) => item.slug === 'tesoro-morstad-monedas-vikingas-noruega');
    assert.equal(article.published, '2026-11-24');
    assert.equal(article.updated, null);
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /foxnews\.com\/travel\/treasure-hunters-searching-field/);
    assert.match(urls, /vikingtidsmuseet\.no\/english\/viking-age\/society-and-daily-life\/olav-the-holys-coin/);
    assert.match(article.bodyHtml.es, /no imprime 6\.000/);
    assert.match(article.bodyHtml.en, /does not print 6,000/);
    assert.match(article.bodyHtml.es, /Gullbekk/);
    assert.match(article.bodyHtml.en, /10 April 2026/);
    assert.doesNotMatch(`${article.bodyHtml.es}\n${article.bodyHtml.en}`, /\$/);
  });
});

describe('30 November 2026 news', () => {
  it('publishes the Morgan feathers, the Ness Ziona bronze, the Eagle piece, and the Akhuwat rupee without a price', () => {
    const slugs = [
      ['plumas-dolar-morgan-1878', '1878-morgan-dollar-tail-feathers', '/uploads/anverso-dolar-morgan-1878-museo.jpg', 1334, 1800],
      ['bronce-antioco-iv-ness-ziona', 'antiochus-iv-bronze-ness-ziona', '/uploads/bronce-antioco-iv-ake-dentado.jpg', 1759, 1716],
      ['pieza-cuatro-artistas-eagle-govmint', 'govmint-four-artist-eagle-piece', '/uploads/reverso-aguila-plata-tipo-dos.jpg', 850, 850],
      ['rupia-100-akhuwat-pakistan-2026', 'pakistan-100-rupee-akhuwat-2026', '/uploads/rupia-pakistan-1948-creciente-estrella.jpg', 1800, 1800],
    ];
    for (const [slug, slugEn, image, width, height] of slugs) {
      const article = newsArticles.find((item) => item.slug === slug);
      assert.ok(article, slug);
      assert.equal(article.slugEn, slugEn);
      assert.equal(article.published, '2026-11-30');
      assert.equal(article.claim, null);
      assert.equal(article.image, image);
      assert.equal(article.imageWidth, width);
      assert.equal(article.imageHeight, height);
      assert.equal(article.imageFit, 'contain');
      assert.equal(article.dek.es, article.description.es);
      assert.equal(article.dek.en, article.description.en);
      assert.ok(article.seoTitle.es.length <= 48);
      assert.ok(article.seoTitle.en.length <= 48);
      assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
      assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
      assert.equal(existsSync(new URL(`../../public${image}`, import.meta.url)), true);
      assert.equal(existsSync(new URL(`../../public${image.replace('.jpg', '-card.jpg')}`, import.meta.url)), true);
      const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
      for (const source of article.primarySources) {
        assert.ok(body.includes(source.url), source.url);
      }
      for (const locale of ['es', 'en']) {
        const html = article.bodyHtml[locale];
        assert.match(html, /colección virtual de Notofilia|Notofilia’s virtual collection/);
        assert.match(html, /No publicamos|do not publish/i);
        assert.doesNotMatch(html, /\$/);
      }
    }
    const morgan = newsArticles.find((item) => item.slug === 'plumas-dolar-morgan-1878');
    assert.match(morgan.bodyHtml.es, /750\.000/);
    assert.match(morgan.bodyHtml.es, /2\.212\.000/);
    assert.match(morgan.bodyHtml.en, /750,000/);
    assert.match(morgan.bodyHtml.en, /2,212,000/);
    assert.match(morgan.bodyHtml.es, /1-dolar-morgan-1878-cc/);
    assert.doesNotMatch(`${morgan.bodyHtml.es}\n${morgan.bodyHtml.en}`, /20,700|14,400|5,856/);
    const farm = newsArticles.find((item) => item.slug === 'bronce-antioco-iv-ness-ziona');
    assert.match(farm.bodyHtml.es, /Yanniv David Levy/);
    assert.match(farm.bodyHtml.es, /175 y 173/);
    assert.match(farm.bodyHtml.en, /175 and 173/);
    assert.match(farm.bodyHtml.es, /16 de diciembre de 2026/);
    const eagle = newsArticles.find((item) => item.slug === 'pieza-cuatro-artistas-eagle-govmint');
    assert.match(eagle.bodyHtml.es, /Mesa Grande Sovereign Nation/);
    assert.match(eagle.bodyHtml.es, /no la adopta/);
    assert.match(eagle.bodyHtml.en, /does not adopt it/);
    assert.match(eagle.bodyHtml.es, /1-dolar-aguila-plata-1988/);
    assert.doesNotMatch(`${eagle.bodyHtml.es}\n${eagle.bodyHtml.en}`, /750/);
    const rupee = newsArticles.find((item) => item.slug === 'rupia-100-akhuwat-pakistan-2026');
    assert.match(rupee.bodyHtml.es, /13,50/);
    assert.match(rupee.bodyHtml.es, /MAWAKHAT/);
    assert.match(rupee.bodyHtml.en, /13\.50/);
    assert.match(rupee.bodyHtml.es, /Marka-e-Haq/);
  });

  it('publishes the 30 November 2026 BanknoteNews date confirmations without a price', () => {
    const slugs = [
      ['fecha-2024-diez-mil-pesos-b995i', 'colombia-10000-peso-date-2024-b995i', '/uploads/anverso-diez-mil-virginia-gutierrez.jpg', 1424, 1191],
      ['fecha-2024-veinte-mil-pesos-b996k', 'colombia-20000-peso-date-2024-b996k', '/uploads/anverso-veinte-mil-lopez-michelsen.jpg', 1440, 960],
      ['fecha-2025-cincuenta-mil-pesos-b997k', 'colombia-50000-peso-date-2025-b997k', '/uploads/anverso-cincuenta-mil-garcia-marquez.jpg', 1440, 960],
      ['fecha-2025-cien-mil-pesos-b998i', 'colombia-100000-peso-date-2025-b998i', '/uploads/retrato-carlos-lleras-restrepo.jpg', 1800, 2680],
      ['fecha-2026-quinientos-pesos-filipinas-b1103c', 'philippines-500-peso-date-2026-b1103c', '/uploads/anverso-quinientos-pesos-ninoy-aquino.jpg', 950, 387],
      ['fecha-2026-mil-pesos-filipinas-b1103-5c', 'philippines-1000-peso-date-2026-b1103-5c', '/uploads/anverso-mil-pesos-tres-heroes.jpg', 700, 291],
    ];
    for (const [slug, slugEn, image, width, height] of slugs) {
      const article = newsArticles.find((item) => item.slug === slug);
      assert.ok(article, slug);
      assert.equal(article.slugEn, slugEn);
      assert.equal(article.published, '2026-11-30');
      assert.equal(article.claim, null);
      assert.equal(article.image, image);
      assert.equal(article.imageWidth, width);
      assert.equal(article.imageHeight, height);
      assert.equal(article.imageFit, 'contain');
      assert.equal(article.dek.es, article.description.es);
      assert.equal(article.dek.en, article.description.en);
      assert.ok(article.seoTitle.es.length <= 48);
      assert.ok(article.seoTitle.en.length <= 48);
      assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
      assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
      assert.equal(existsSync(new URL(`../../public${image}`, import.meta.url)), true);
      assert.equal(existsSync(new URL(`../../public${image.replace('.jpg', '-card.jpg')}`, import.meta.url)), true);
      const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
      for (const source of article.primarySources) {
        assert.ok(body.includes(source.url), source.url);
      }
      for (const locale of ['es', 'en']) {
        const html = article.bodyHtml[locale];
        assert.match(html, /colección virtual de Notofilia|Notofilia’s virtual collection/);
        assert.match(html, /No publicamos|do not publish/i);
        assert.doesNotMatch(html, /\$/);
      }
    }
    const ten = newsArticles.find((item) => item.slug === 'fecha-2024-diez-mil-pesos-b995i');
    assert.match(ten.bodyHtml.es, /24 DE OCTUBRE DE 2024/);
    assert.match(ten.bodyHtml.es, /10000-pesos-1994/);
    const twenty = newsArticles.find((item) => item.slug === 'fecha-2024-veinte-mil-pesos-b996k');
    assert.match(twenty.bodyHtml.es, /AF51355141/);
    assert.match(twenty.bodyHtml.en, /23 July 2024/);
    const fifty = newsArticles.find((item) => item.slug === 'fecha-2025-cincuenta-mil-pesos-b997k');
    assert.match(fifty.bodyHtml.es, /AB69350427/);
    assert.match(fifty.bodyHtml.es, /Villar\/Ocampo/);
    const hundred = newsArticles.find((item) => item.slug === 'fecha-2025-cien-mil-pesos-b998i');
    assert.match(hundred.bodyHtml.es, /153 × 66/);
    assert.doesNotMatch(hundred.bodyHtml.es, /prefijo BA al 25/);
    const fiveHundred = newsArticles.find((item) => item.slug === 'fecha-2026-quinientos-pesos-filipinas-b1103c');
    assert.match(fiveHundred.bodyHtml.es, /Sejin Ahn/);
    assert.match(fiveHundred.bodyHtml.es, /\/coleccion\/filipinas\//);
    const thousand = newsArticles.find((item) => item.slug === 'fecha-2026-mil-pesos-filipinas-b1103-5c');
    assert.match(thousand.bodyHtml.es, /160 × 66/);
    assert.match(thousand.bodyHtml.es, /B1108a/);
    assert.doesNotMatch(`${thousand.bodyHtml.es}\n${thousand.bodyHtml.en}`, /US\$|19 dólares/);
  });
});

describe('Ghana 50 cedi Okoh portrait', () => {
  it('publishes the Bank of Ghana revision from named sources and without a price', () => {
    const article = newsArticles.find((item) => item.slug === 'retrato-okoh-50-cedi-ghana');
    assert.ok(article);
    assert.equal(article.slugEn, 'okoh-portrait-50-cedi-ghana');
    assert.equal(article.published, '2026-12-02');
    assert.equal(article.sourceName, 'BBC');
    assert.equal(article.sourceUrl, 'https://www.bbc.com/news/articles/cm62pd9ey59zo');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/bandera-nacional-ghana.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 1200);
    assert.equal(article.imageFit, 'contain');
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length <= 155);
    assert.ok(article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/bandera-nacional-ghana.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/bandera-nacional-ghana-card.jpg', import.meta.url)),
      true,
    );
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.match(article.bodyHtml.es, /niega haber usado/);
    assert.match(article.bodyHtml.es, /franjas horizontales/);
    assert.match(article.bodyHtml.en, /denies using a photograph of Obeng/);
    assert.match(article.bodyHtml.en, /horizontal bands/);
    assert.match(body, /Letitia Obeng/);
    assert.match(body, /Johnson Pandit Asiama/);
    assert.match(body, /\/glosario\/notafilia\//);
    assert.match(body, /\/glosario\/retrato\//);
    assert.doesNotMatch(body, /£|\$|wikipedia\.org/i);
  });
});

describe('July 4 silver quarters auction', () => {
  it('publishes the Stack’s Bowers realization for the 250 silver quarters', () => {
    const article = newsArticles.find((item) => item.slug === 'cuartos-plata-july-4-stacks-4734500');
    assert.ok(article);
    assert.equal(article.slugEn, 'july-4-silver-quarters-stacks-4734500');
    assert.equal(article.published, '2026-12-03');
    assert.equal(article.sourceName, 'CoinWeek');
    assert.equal(
      article.sourceUrl,
      'https://coinweek.com/62-50-in-u-s-quarters-sells-for-4-73-million-at-auction/',
    );
    assert.equal(article.image, '/uploads/campana-libertad-filadelfia.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 1200);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/campana-libertad-filadelfia.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/campana-libertad-filadelfia-card.jpg', import.meta.url)),
      true,
    );
    assert.match(article.claim.noteEs, /4\.734\.500/);
    assert.match(article.claim.noteEs, /prima/);
    assert.match(article.claim.noteEn, /4,734,500/);
    assert.match(article.claim.noteEn, /premium/);
    assert.equal(article.claim.valueIso, '2026-12-01');
    const urls = article.primarySources.map((source) => source.url).join(' ');
    assert.match(urls, /coinweek\.com\/62-50-in-u-s-quarters/);
    assert.match(urls, /stacksbowers\.com\/silver-privy-quarters/);
    assert.match(urls, /stacksbowers\.com\/auctions\/catalog-library/);
    assert.match(urls, /3322793/);
    assert.match(urls, /3316280/);
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /4[,.]734[,.]500/);
      assert.match(html, /62[,.]50/);
      assert.match(html, /18[,.]938/);
      assert.match(html, /12001/);
      assert.match(html, /12250/);
      assert.match(html, /1025525/);
      assert.match(html, /5112\(u\)/);
      assert.match(html, /250\.000|250,000/);
      assert.match(html, /\/glosario\/marca-privy\//);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /\/glosario\/escala-sheldon\//);
      assert.match(html, /1-dolar-trump-1776-2026/);
      assert.match(html, /no está(?:n)? en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.match(html, /William Zhang/);
    }
  });
});

describe('Ghana 5 cedi Kwegyir spelling', () => {
  it('publishes the BanknoteNews B164a typo from named sources and without a price', () => {
    const article = newsArticles.find((item) => item.slug === 'errata-kwegyir-5-cedi-ghana-b164a');
    assert.ok(article);
    assert.equal(article.slugEn, 'kwegyir-typo-ghana-5-cedi-b164a');
    assert.equal(article.published, '2026-12-07');
    assert.equal(article.sourceName, 'BanknoteNews');
    assert.equal(article.sourceUrl, 'https://banknotenews.com/?p=51892');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/retrato-james-kwegyir-aggrey.jpg');
    assert.equal(article.imageWidth, 1774);
    assert.equal(article.imageHeight, 2926);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/retrato-james-kwegyir-aggrey.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/retrato-james-kwegyir-aggrey-card.jpg', import.meta.url)),
      true,
    );
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.match(article.bodyHtml.es, /Kwekyir/);
    assert.match(article.bodyHtml.es, /Kwegyir/);
    assert.match(article.bodyHtml.es, /B164a/);
    assert.match(article.bodyHtml.es, /Bankote/);
    assert.match(article.bodyHtml.es, /Emman/);
    assert.match(article.bodyHtml.en, /Kwekyir/);
    assert.match(article.bodyHtml.en, /second quarter of next year/);
    assert.match(body, /Albert Dennis/);
    assert.match(body, /Giesecke\+Devrient/);
    assert.match(body, /\/glosario\/notafilia\//);
    assert.match(body, /\/glosario\/retrato\//);
    assert.match(body, /\/glosario\/curso-legal\//);
    assert.match(body, /retrato-okoh-50-cedi-ghana/);
    assert.doesNotMatch(body, /£|\$|wikipedia\.org/i);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /no está en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
    }
  });
});

describe('1799 gold eagle Heritage preview', () => {
  it('publishes the December Signature preview without a price', () => {
    const article = newsArticles.find((item) => item.slug === 'aguila-oro-1799-heritage-diciembre');
    assert.ok(article);
    assert.equal(article.slugEn, '1799-gold-eagle-heritage-december');
    assert.equal(article.published, '2026-12-04');
    assert.equal(article.sourceName, 'CoinWeek');
    assert.equal(
      article.sourceUrl,
      'https://coinweek.com/1799-10-gold-eagle-and-rare-morgan-dollar-lead-heritages-december-auction/',
    );
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/aguila-oro-1797-cabeza-turbante.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 914);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/aguila-oro-1797-cabeza-turbante.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/aguila-oro-1797-cabeza-turbante-card.jpg', import.meta.url)),
      true,
    );
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.doesNotMatch(body, /US\$|\$\d/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /BD-10/);
      assert.match(html, /3470/);
      assert.match(html, /3432/);
      assert.match(html, /MS-64/);
      assert.match(html, /389[.,]000/);
      assert.match(html, /Harbor Springs/);
      assert.match(html, /\/glosario\/cuarto-de-aguila\//);
      assert.match(html, /\/glosario\/escala-sheldon\//);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /1-dolar-morgan-1893/);
      assert.match(html, /2-50-dolares-1878-liberty-head/);
      assert.match(html, /no está(?:n)? en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.match(html, /Jaclyn Nash/);
      assert.match(html, /1797/);
    }
    assert.match(article.bodyHtml.es, /no da un precio/);
    assert.match(article.bodyHtml.en, /no price/);
    assert.match(article.caption.es, /No es el ejemplar de 1799/);
    assert.match(article.caption.en, /Not the 1799 BD-10/);
  });
});

describe('December 2026 eight-coin note', () => {
  it('publishes the house figures, with and without the premium, and no new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'ocho-monedas-diciembre-sobre-8000');
    assert.ok(article);
    assert.ok(newsArticles.some((item) => item.slug === article.slug));
    assert.equal(article.slugEn, 'eight-december-coins-above-8000');
    assert.equal(article.published, '2026-12-12');
    assert.equal(article.sourceName, 'AL.com');
    assert.equal(article.image, '/uploads/dolar-morgan-1878-libertad-aguila.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 906);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/dolar-morgan-1878-libertad-aguila.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/dolar-morgan-1878-libertad-aguila-card.jpg', import.meta.url)),
      true,
    );
    assert.match(article.claim.noteEs, /34\.800/);
    assert.match(article.claim.noteEs, /35\.670/);
    assert.match(article.claim.noteEs, /prima/);
    assert.match(article.claim.noteEn, /34,800/);
    assert.match(article.claim.noteEn, /35,670/);
    assert.match(article.claim.noteEn, /premium/);
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.doesNotMatch(body, /15\.990|15,990|15990/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /335986/);
      assert.match(html, /335930/);
      assert.match(html, /335886g/);
      assert.match(html, /335833/);
      assert.match(html, /84287210/);
      assert.match(html, /FSB/);
      assert.match(html, /Dahlonega/);
      assert.match(html, /15\s?%/);
      assert.match(html, /\/glosario\/escala-sheldon\//);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /\/glosario\/cuarto-de-aguila\//);
      assert.match(html, /\/glosario\/dolar-morgan\//);
      assert.match(html, /1-dolar-morgan-1893-s/);
      assert.match(html, /1-dolar-morgan-1893-cc/);
      assert.match(html, /dime-mercury-1916-d-47045/);
      assert.match(html, /no están en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
      assert.match(html, /Jaclyn Nash/);
    }
    assert.match(article.bodyHtml.es, /8\.250/);
    assert.match(article.bodyHtml.es, /15\.600/);
    assert.match(article.bodyHtml.es, /34\.800/);
    assert.match(article.bodyHtml.en, /8,250/);
    assert.match(article.bodyHtml.en, /15,600/);
    assert.match(article.bodyHtml.en, /34,800/);
    assert.match(article.caption.es, /No es ninguno de los ocho lotes/);
    assert.match(article.caption.en, /Not any of the eight lots/);
    const titleBlock = editorialSource.slice(
      editorialSource.indexOf('const catalogRelatedTitles'),
      editorialSource.indexOf('const catalogRelatedDeks'),
    );
    const dekBlock = editorialSource.slice(
      editorialSource.indexOf('const catalogRelatedDeks'),
      editorialSource.indexOf('export function resolveRelated'),
    );
    assert.match(titleBlock, /1-dolar-morgan-1893-s\/': \{[\s\S]*?en: 'Morgan dollar · San Francisco · 1893'/);
    assert.match(titleBlock, /\/glosario\/dolar-morgan\/': \{[\s\S]*?en: 'Morgan dollar'/);
    assert.match(dekBlock, /1-dolar-morgan-1893-s\/': \{[\s\S]*?en: 'The 1893-S in the case\. It is not certificate 84287210\.'/);
    assert.match(
      dekBlock,
      /\/glosario\/dolar-morgan\/': \{[\s\S]*?en: 'The type of Morphy’s three dollars, and of the series in the case\.'/,
    );
  });
});

describe('North Macedonia 2,000-denar date', () => {
  it('publishes the May 2025 B107b confirmation without a price or a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'macedonia-norte-2000-denares-mayo-2025-b107b');
    assert.ok(article);
    assert.equal(article.slugEn, 'north-macedonia-2000-denar-may-2025-b107b');
    assert.equal(article.published, '2026-12-15');
    assert.equal(article.sourceName, 'BanknoteNews');
    assert.equal(article.sourceUrl, 'https://banknotenews.com/?p=51918');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/sede-banco-nacional-macedonia-norte.jpg');
    assert.equal(article.imageWidth, 1536);
    assert.equal(article.imageHeight, 2048);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/sede-banco-nacional-macedonia-norte.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/sede-banco-nacional-macedonia-norte-card.jpg', import.meta.url)),
      true,
    );
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.doesNotMatch(body, /US\$|\$\d|10[,.]000[,.]000|wikipedia\.org/i);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /B107b/);
      assert.match(html, /B107a/);
      assert.match(html, /МАЈ 2025/);
      assert.match(html, /00\.05\.2025/);
      assert.match(html, /JeromeCollection\.com/);
      assert.match(html, /Lasko Dzurovski/);
      assert.match(html, /Guitardemon666/);
      assert.match(html, /\/glosario\/banknote-book\//);
      assert.match(html, /\/glosario\/banco-emisor\//);
      assert.match(html, /\/glosario\/anverso\//);
      assert.match(html, /\/glosario\/reverso\//);
      assert.match(html, /\/glosario\/notafilia\//);
      assert.match(html, /no está en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
    }
    assert.match(article.bodyHtml.es, /15 de diciembre de 2016/);
    assert.match(article.bodyHtml.en, /15 December 2016/);
    assert.match(article.bodyHtml.es, /25 de octubre de 2022/);
    assert.match(article.bodyHtml.en, /25 October 2022/);
    assert.match(article.caption.es, /No es el billete/);
    assert.match(article.caption.en, /Not the 2,000-denar note/);
  });
});

describe('1943-D bronze cent', () => {
  it('publishes the Heritage sale PCGS records without a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'centavo-bronce-1943-d-heritage');
    assert.ok(article);
    assert.equal(article.slugEn, '1943-d-bronze-cent-heritage');
    assert.equal(article.published, '2026-12-17');
    assert.equal(article.sourceName, 'El Diario NY');
    assert.equal(article.image, '/uploads/centavo-acero-lincoln-1943.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 914);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/centavo-acero-lincoln-1943.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/centavo-acero-lincoln-1943-card.jpg', import.meta.url)),
      true,
    );
    assert.equal(article.claim.currency, 'USD');
    assert.equal(article.claim.valueIso, '2021-01-24');
    assert.match(article.claim.noteEs, /840\.000/);
    assert.match(article.claim.noteEs, /prima/);
    assert.match(article.claim.noteEn, /840,000/);
    assert.match(article.claim.noteEn, /premium/);
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.doesNotMatch(body, /1[,.]700[,.]000/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /40273607/);
      assert.match(html, /3005/);
      assert.match(html, /1326/);
      assert.match(html, /MS64BN/);
      assert.match(html, /Victor David Brenner/);
      assert.match(html, /Sinnock/);
      assert.match(html, /Jaclyn Nash/);
      assert.match(html, /\/glosario\/ceca\//);
      assert.match(html, /el-diario-ny-centavos-diciembre-2026/);
      assert.match(html, /no está en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
    }
    assert.match(article.bodyHtml.es, /US\$840\.000/);
    assert.match(article.bodyHtml.es, /1,7 millones/);
    assert.match(article.bodyHtml.en, /US\$840,000/);
    assert.match(article.bodyHtml.en, /1\.7 million/);
    assert.match(article.caption.es, /No es el 1943-D de bronce/);
    assert.match(article.caption.en, /Not the 1943-D bronze/);
  });
});

describe('ECB rivers and birds design', () => {
  it('publishes design H from the ECB release without a price or a new holding', () => {
    const article = newsArticles.find((item) => item.slug === 'bce-diseno-h-rios-aves');
    assert.ok(article);
    assert.equal(article.slugEn, 'ecb-design-h-rivers-birds');
    assert.equal(article.published, '2026-12-17');
    assert.equal(article.sourceName, 'Diario de Sevilla');
    assert.equal(article.claim, null);
    assert.equal(article.image, '/uploads/sede-banco-central-europeo-francfort.jpg');
    assert.equal(article.imageWidth, 1800);
    assert.equal(article.imageHeight, 945);
    assert.equal(article.imageFit, 'contain');
    assert.equal(article.dek.es, article.description.es);
    assert.equal(article.dek.en, article.description.en);
    assert.ok(article.seoTitle.es.length <= 48);
    assert.ok(article.seoTitle.en.length <= 48);
    assert.ok(article.description.es.length >= 120 && article.description.es.length <= 155);
    assert.ok(article.description.en.length >= 120 && article.description.en.length <= 155);
    assert.equal(
      existsSync(new URL('../../public/uploads/sede-banco-central-europeo-francfort.jpg', import.meta.url)),
      true,
    );
    assert.equal(
      existsSync(new URL('../../public/uploads/sede-banco-central-europeo-francfort-card.jpg', import.meta.url)),
      true,
    );
    const body = `${article.bodyHtml.es}\n${article.bodyHtml.en}`;
    for (const source of article.primarySources) {
      assert.ok(body.includes(source.url), source.url);
    }
    assert.doesNotMatch(body, /US\$|€\s?\d|2027/);
    for (const locale of ['es', 'en']) {
      const html = article.bodyHtml[locale];
      assert.match(html, /Goppel-Toperngpong/);
      assert.match(html, /21[,.]770/);
      assert.match(html, /9[,.]386[,.]695/);
      assert.match(html, /treparriscos|wallcreeper/);
      assert.match(html, /alcatraz atlántico|northern gannet/);
      assert.match(html, /Daniel Vorndran/);
      assert.match(html, /\/glosario\/notafilia\//);
      assert.match(html, /\/glosario\/banco-emisor\//);
      assert.match(html, /\/glosario\/curso-legal\//);
      assert.match(html, /\/glosario\/anverso\//);
      assert.match(html, /\/glosario\/reverso\//);
      assert.match(html, /no están en la colección virtual de Notofilia|not in Notofilia’s virtual collection/);
      assert.match(html, /No publicamos|do not publish/i);
    }
    assert.match(article.bodyHtml.es, /principios de la década de 2030/);
    assert.match(article.bodyHtml.en, /early 2030s/);
    assert.match(article.bodyHtml.es, /31 de enero de 2025/);
    assert.match(article.bodyHtml.en, /31 January 2025/);
    assert.match(article.caption.es, /No es el diseño H/);
    assert.match(article.caption.en, /Not design H/);
  });
});

describe('new bilingual demand pages', () => {
  it('keeps editorial policy and counterfeit how-to files', () => {
    assert.equal(existsSync(new URL('./editorial-policy.ts', import.meta.url)), true);
    assert.equal(existsSync(new URL('./identify-counterfeit.ts', import.meta.url)), true);
    const era = readFileSync(new URL('../pages/coleccion/colombia/[era].astro', import.meta.url), 'utf8');
    assert.match(era, /ColombiaEraPage/);
  });
});
