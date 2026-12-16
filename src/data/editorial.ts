import { existsSync } from 'node:fs';
import { join } from 'node:path';
import blogArticlesJson from './blog-articles.json';
import newsArticlesJson from './news-articles.json';
import { barabooScripSeriesCopy, miscSeriesCopy } from './estados-unidos';
import { localizePath, type Locale } from '../lib/locale-paths';
import { cfImage, editorialUploadSrcset, imageSrcset } from '../lib/images';

export type LocalizedText = { es: string; en: string };

export type RelatedLink = {
  href: string;
  title: string;
  dek: string;
};

export type PrimarySource = {
  label: LocalizedText;
  url: string;
};

export type ClaimCallout = {
  kindEs: string;
  kindEn: string;
  noteEs: string;
  noteEn?: string;
  currency?: string;
  valueIso?: string | null;
  valueEs?: string | null;
  valueEn?: string | null;
  evidenceHref?: string | null;
  evidenceLabelEs?: string;
  evidenceLabelEn?: string;
};

export type EditorialEntity = {
  name: string;
  type: string;
  /** Included in JSON-LD only when this URL is already in the record. */
  sameAs?: string;
  /** When true, the entity is a mention rather than the subject. */
  mention?: boolean;
};

export type EditorialArticle = {
  slug: string;
  slugEn: string;
  href: string;
  title: LocalizedText;
  dek: LocalizedText;
  description: LocalizedText;
  seoTitle?: LocalizedText;
  /** 40–60 words under the H1. Used as the meta description only when description is empty. */
  directAnswer?: LocalizedText;
  /** Optional collector context, rendered above the source line. Not generated automatically. */
  collectorNote?: LocalizedText;
  entities?: EditorialEntity[];
  published: string;
  updated?: string | null;
  dateEs: string;
  dateEn: string;
  updatedEs?: string | null;
  updatedEn?: string | null;
  reviewer?: string | null;
  sourceName?: string | null;
  sourceUrl?: string | null;
  keywords?: { es: string[]; en: string[] };
  primarySources?: PrimarySource[];
  /** Single path, or ES/EN pair when the figure is locale-specific. */
  image: string | LocalizedText;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: LocalizedText;
  caption: LocalizedText;
  /** Letterbox the in-flow figure instead of cropping to 16:9. */
  imageFit?: 'contain' | 'cover';
  /** Museum-case column (`max-w-content`) instead of the 46rem reading measure. */
  wide?: boolean;
  bodyHtml: LocalizedText;
  claim?: ClaimCallout | null;
  related: RelatedLink[];
};

/** Resolve the figure path for a locale (falls back to Spanish when only one exists). */
export function articleImage(
  article: { image?: string | LocalizedText | null },
  locale: Locale,
): string {
  const image = article.image;
  if (!image) return '';
  if (typeof image === 'string') return image;
  return image[locale] || image.es;
}

/** Every upload path attached to an article (for existence / uniqueness checks). */
export function articleImagePaths(image: EditorialArticle['image'] | undefined): string[] {
  if (!image) return [];
  if (typeof image === 'string') return [image];
  return [...new Set([image.es, image.en].filter(Boolean))];
}

export const BLOG_PATH = '/blog/';
export const NEWS_PATH = '/noticias/';

export const blogArticles = blogArticlesJson as EditorialArticle[];
export const newsArticles = newsArticlesJson as EditorialArticle[];

export const editorialCopy = {
  es: {
    blogTitle: 'Blog de Numismática y Notafilia',
    blogDek: 'Guías y artículos para aprender sobre el coleccionismo de billetes y monedas: historia, técnica y consejos prácticos.',
    blogMetaTitle: 'Blog de Numismática y Notafilia · Notofilia',
    blogMetaDescription:
      'Guías y artículos originales sobre notafilia y numismática: conservación, seguridad, historia bancaria y cómo empezar una colección.',
    newsTitle: 'Noticias de Numismática y Notafilia',
    newsDek: 'Una selección de noticias, hallazgos y notas sobre monedas y billetes históricos.',
    newsMetaTitle: 'Noticias de Numismática y Notafilia · Notofilia',
    newsMetaDescription:
      'Noticias y artículos sobre numismática y notafilia: emisiones, hallazgos y valor de billetes y monedas de colección de Colombia y del mundo.',
    breadcrumb: 'Migas de pan',
    home: 'Inicio',
    blog: 'Blog',
    news: 'Noticias',
    published: 'Publicado el',
    updated: 'Última actualización',
    reviewedBy: 'Revisado por',
    whyItMatters: 'Por qué importa para el coleccionista',
    source: 'Fuente',
    primarySources: 'Fuentes primarias',
    aboutFigure: 'Sobre este valor',
    figureType: 'Tipo de cifra:',
    currency: 'Moneda:',
    valuationDate: 'Fecha de la valoración citada:',
    evidence: 'Evidencia:',
    editorialPolicy: 'Política editorial, fuentes y valoración',
    keepExploring: 'Siga explorando',
    backToBlog: 'Volver al blog',
    backToNews: 'Volver a noticias',
    byline: 'Notofilia',
  },
  en: {
    blogTitle: 'Numismatics and Notaphily Blog',
    blogDek: 'Guides and articles on collecting banknotes and coins: history, technique, and practical advice.',
    blogMetaTitle: 'Numismatics and Notaphily Blog · Notofilia',
    blogMetaDescription:
      'Original guides on notaphily and numismatics: conservation, security, banking history, and how to start a collection.',
    newsTitle: 'Numismatics and Notaphily News',
    newsDek: 'A selection of news, finds, and notes on historic coins and banknotes.',
    newsMetaTitle: 'Numismatics and Notaphily News · Notofilia',
    newsMetaDescription:
      'News and notes on numismatics and notaphily: issues, finds, and the value of collectible banknotes and coins from Colombia and the world.',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    blog: 'Blog',
    news: 'News',
    published: 'Published',
    updated: 'Last updated',
    reviewedBy: 'Reviewed by',
    whyItMatters: 'Why it matters to collectors',
    source: 'Source',
    primarySources: 'Primary sources',
    aboutFigure: 'About this figure',
    figureType: 'Type of figure:',
    currency: 'Currency:',
    valuationDate: 'Date of the cited valuation:',
    evidence: 'Evidence:',
    editorialPolicy: 'Editorial policy, sources, and valuation',
    keepExploring: 'Keep exploring',
    backToBlog: 'Back to the blog',
    backToNews: 'Back to news',
    byline: 'Notofilia',
  },
} as const;

export function blogPath(locale: Locale): string {
  return localizePath(BLOG_PATH, locale);
}

export function newsPath(locale: Locale): string {
  return localizePath(NEWS_PATH, locale);
}

export function articlePath(kind: 'blog' | 'news', slug: string, locale: Locale): string {
  const base = kind === 'blog' ? `/blog/${slug}/` : `/noticias/${slug}/`;
  return localizePath(base, locale);
}

export function articleSlugParam(kind: 'blog' | 'news', slug: string, locale: Locale): string {
  const path = articlePath(kind, slug, locale);
  return path.replace(/\/$/, '').split('/').pop() ?? slug;
}

export function findBlogArticle(slug: string): EditorialArticle | undefined {
  return blogArticles.find((item) => item.slug === slug || item.slugEn === slug);
}

export function findNewsArticle(slug: string): EditorialArticle | undefined {
  return newsArticles.find((item) => item.slug === slug || item.slugEn === slug);
}

export const blogSlugs = blogArticles.map((item) => `blog/${item.slug}`);
export const newsSlugs = newsArticles.map((item) => `noticias/${item.slug}`);

const newWindowHint = {
  es: ' (se abre en una pestaña nueva)',
  en: ' (opens in a new tab)',
};

function localizeInternalHref(href: string, locale: Locale): string {
  if (href.startsWith('http')) return href;
  if (/^\/(blog|noticias|editorial|glosario|coleccion|nosotros|acerca-de|about|contacto|contact|buscar|identificar|herramientas|politica-privacidad-cookies|notofilia-vs-catalogos-billetes-colombianos|notofilia-vs-colombian-banknote-catalogs)\//.test(href) || href === '/') {
    return localizePath(href, locale);
  }
  return href;
}

function uploadHasCard(src: string): boolean {
  if (!src.startsWith('/uploads/') || src.includes('-card.')) return false;
  const card = src.replace(/(\.[a-z0-9]+)$/i, '-card$1');
  return existsSync(join(process.cwd(), 'public', card.slice(1)));
}

/** Resize inline article images. Uploads with a `-card` sibling avoid `/cdn-cgi/image/`. */
export function optimizeInlineImages(html: string): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    if (!src || !src.startsWith('/') || src.startsWith('//') || /\bsrcset=/.test(tag)) return tag;
    const width = Number(tag.match(/\bwidth="(\d+)"/)?.[1] ?? 1200);
    let nextSrc = src;
    let srcset: string;
    if (src.includes('/uploads/') && uploadHasCard(src)) {
      srcset = editorialUploadSrcset(src, width);
    } else {
      const displayWidth = Math.min(width, 1600);
      nextSrc = cfImage(src, { width: displayWidth });
      srcset = imageSrcset(src, [640, 1200, 1600]);
    }
    const sizes = '(max-width: 768px) 100vw, 46rem';
    return tag
      .replace(`src="${src}"`, `src="${nextSrc}"`)
      .replace(/<img\b/, `<img srcset="${srcset}" sizes="${sizes}"`);
  });
}

export function enhanceProseHtml(html: string, locale: Locale): string {
  const hint = newWindowHint[locale];
  const withLinks = html.replace(/<a\s+([^>]*?)href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (full, pre, href, post, label) => {
    const localized = localizeInternalHref(href, locale);
    const attrs = `${pre}href="${localized}"${post}`.replace(/\s+/g, ' ').trim();
    if (localized.startsWith('http') && !localized.includes('notofilia.com')) {
      const withoutTarget = attrs
        .replace(/\s*target="[^"]*"/g, '')
        .replace(/\s*rel="[^"]*"/g, '');
      const hinted = /se abre en una pestaña nueva|opens in a new tab/.test(label)
        ? label
        : `${label}<span class="italic font-normal tracking-[0.01em]">${hint}</span>`;
      return `<a ${withoutTarget} target="_blank" rel="noopener noreferrer">${hinted}</a>`;
    }
    return `<a ${attrs}>${label}</a>`;
  });
  return optimizeInlineImages(withLinks);
}

export function featuredArticles(kind: 'blog' | 'news', limit = 4): EditorialArticle[] {
  return (kind === 'blog' ? blogArticles : newsArticles).slice(0, limit);
}

export const NEWS_PAGE_SIZE = 88;

export function newsPageCount(size = NEWS_PAGE_SIZE): number {
  return Math.max(1, Math.ceil(newsArticles.length / size));
}

export function paginateNews(page = 1, size = NEWS_PAGE_SIZE): EditorialArticle[] {
  const safe = Math.max(1, page);
  const start = (safe - 1) * size;
  return newsArticles.slice(start, start + size);
}

export function newsIndexPath(locale: Locale, page = 1): string {
  if (page <= 1) return newsPath(locale);
  return locale === 'en' ? `/en/news/page/${page}/` : `/noticias/pagina/${page}/`;
}

export function newsHasCatalogLink(article: EditorialArticle): boolean {
  const blob = `${article.bodyHtml.es} ${article.bodyHtml.en} ${article.related.map((item) => item.href).join(' ')}`;
  return /\/(coleccion|glosario|collection|glossary)\//.test(blob);
}

export function relatedForArticle(article: EditorialArticle, kind: 'blog' | 'news'): RelatedLink[] {
  if (kind !== 'news' || newsHasCatalogLink(article)) return article.related;
  return [
    ...article.related,
    {
      href: '/glosario/notafilia/',
      title: 'Notafilia',
      dek: '',
    },
  ];
}

const catalogRelatedTitles: Record<string, LocalizedText> = {
  '/coleccion/estados-unidos/': {
    es: 'Estados Unidos',
    en: 'United States',
  },
  '/coleccion/estados-unidos/mpc/': {
    es: 'Certificados de pago militar',
    en: 'Military payment certificates',
  },
  '/coleccion/filipinas/': {
    es: 'Filipinas · Serie Victory',
    en: 'Philippines · Victory Series',
  },
  '/coleccion/estados-unidos/miscelaneos/': {
    es: `${miscSeriesCopy.es.parentLink} · ${miscSeriesCopy.es.breadcrumbCurrent}`,
    en: `${miscSeriesCopy.en.parentLink} · ${miscSeriesCopy.en.breadcrumbCurrent}`,
  },
  '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/': {
    es: barabooScripSeriesCopy.es.breadcrumbCurrent,
    en: barabooScripSeriesCopy.en.breadcrumbCurrent,
  },
  '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/5-centavos-john-ringling-a4895/': {
    es: '5 centavos · John Ringling · A4895',
    en: '5¢ · John Ringling · A4895',
  },
  '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/10-centavos-chas-ringling-a2844/': {
    es: '10 centavos · Chas. Ringling · A2844',
    en: '10¢ · Chas. Ringling · A2844',
  },
  '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/15-centavos-al-t-ringling-a2819/': {
    es: '15 centavos · Al. T. Ringling · A2819',
    en: '15¢ · Al. T. Ringling · A2819',
  },
  '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/50-centavos-a-c-ringling-a1054/': {
    es: '50 centavos · A. C. Ringling · A1054',
    en: '50¢ · A. C. Ringling · A1054',
  },
  '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/1-dolar-ringling-bros-a2002/': {
    es: '1 dólar · Ringling Bros. · A2002',
    en: '$1 · Ringling Bros. · A2002',
  },
  '/coleccion/estados-unidos-numismatica/fichas-hard-times/': {
    es: 'Fichas Hard Times',
    en: 'Hard Times tokens',
  },
  '/coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904/': {
    es: 'Dólares Morgan de plata — emisión original (1878–1904)',
    en: 'Morgan Silver Dollars — Original Run (1878–1904)',
  },
  '/coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026/': {
    es: 'American Silver Eagle (1986–2026)',
    en: 'American Silver Eagle (1986–2026)',
  },
  '/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/': {
    es: 'Ficha Hard Times de 1837 · HT-34 / Low-20',
    en: '1837 Hard Times token · HT-34 / Low-20',
  },
  '/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/': {
    es: 'Ficha Hard Times, c. 1835 · HT-181 / Low-300',
    en: 'Hard Times token, c. 1835 · HT-181 / Low-300',
  },
  '/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/': {
    es: 'Ficha Hard Times de 1834 · HT-10A / Low-9B',
    en: '1834 Hard Times token · HT-10A / Low-9B',
  },
  '/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/': {
    es: 'Ficha Hard Times de 1841 · HT-16 / Low-58',
    en: '1841 Hard Times token · HT-16 / Low-58',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/': {
    es: '1 dólar · Trump · Semiquincentenario 1776–2026',
    en: '$1 · Trump · Semiquincentennial 1776–2026',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-aguila-plata-1988/': {
    es: '1 dólar · American Silver Eagle · 1988',
    en: '1 dollar · American Silver Eagle · 1988',
  },
  '/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/': {
    es: '2,50 dólares · Liberty Head · 1878',
    en: '2.50 dollars · Liberty Head · 1878',
  },
  '/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/': {
    es: '2,50 dólares · United States Mint · 1912',
    en: '2.50 dollars · United States Mint · 1912',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/': {
    es: '1 dólar de oro · United States Mint · 1856',
    en: 'Gold dollar · United States Mint · 1856',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/': {
    es: '1 dólar Morgan · Carson City · 1878',
    en: 'Morgan dollar · Carson City · 1878',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/': {
    es: '1 dólar Morgan · Carson City · 1885',
    en: 'Morgan dollar · Carson City · 1885',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/': {
    es: '1 dólar Morgan · Filadelfia · 1883',
    en: 'Morgan dollar · Philadelphia · 1883',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/': {
    es: '1 dólar Morgan · Filadelfia · 1893',
    en: 'Morgan dollar · Philadelphia · 1893',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/': {
    es: '1 dólar Morgan · Carson City · 1893',
    en: 'Morgan dollar · Carson City · 1893',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/': {
    es: '1 dólar Morgan · San Francisco · 1893',
    en: 'Morgan dollar · San Francisco · 1893',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/': {
    es: '1 dólar Morgan · San Francisco · 1887',
    en: 'Morgan dollar · San Francisco · 1887',
  },
  '/coleccion/colombia/50000-pesos-error-2008/': {
    es: '50.000 pesos · error de numeración · 2008',
    en: '50,000 pesos · numbering error · 2008',
  },
  '/coleccion/colombia/10000-pesos-1994/': {
    es: '10.000 pesos · reposición estrella · 1994',
    en: '10,000 pesos · star replacement · 1994',
  },
  '/coleccion/colombia-numismatica/': {
    es: 'Casa de Moneda de Santa Fe y el peso',
    en: 'The Santa Fe mint and the peso',
  },
  '/glosario/columnario-de-dos-mundos/': {
    es: 'Columnario de dos mundos',
    en: 'Pillar dollar (two worlds)',
  },
  '/glosario/notafilia/': {
    es: 'Notafilia',
    en: 'Notaphily',
  },
  '/glosario/retrato/': {
    es: 'Retrato',
    en: 'Portrait',
  },
  '/glosario/intaglio/': {
    es: 'Intaglio',
    en: 'Intaglio printing',
  },
  '/glosario/pick/': {
    es: 'Pick',
    en: 'Pick',
  },
  '/glosario/pmg-pcgs/': {
    es: 'PMG y PCGS',
    en: 'PMG and PCGS',
  },
  '/herramientas/numeracion-especial/': {
    es: 'Herramienta de numeración especial',
    en: 'Fancy serial number tool',
  },
  '/identificar/billetes-falsos/': {
    es: 'Cómo identificar billetes falsos',
    en: 'How to identify counterfeit notes',
  },
  '/glosario/marca-privy/': {
    es: 'Marca privy',
    en: 'Privy mark',
  },
  '/glosario/escala-sheldon/': {
    es: 'Escala Sheldon',
    en: 'Sheldon scale',
  },
  '/glosario/cuarto-de-aguila/': {
    es: 'Cuarto de águila',
    en: 'Quarter eagle',
  },
  '/glosario/dolar-morgan/': {
    es: 'Dólar Morgan',
    en: 'Morgan dollar',
  },
  '/editorial/': {
    es: 'Política editorial y valoración',
    en: 'Editorial policy and valuation',
  },
  '/coleccion/colombia/2000-pesos-2008/': {
    es: '2.000 pesos · serial 10000001 · 2008',
    en: '2,000 pesos · serial 10000001 · 2008',
  },
  '/coleccion/colombia/2000-pesos-oro-1983/': {
    es: '2.000 pesos oro · 1983',
    en: '2,000 pesos oro · 1983',
  },
  '/coleccion/colombia/5000-pesos-oro-1993/': {
    es: '5.000 pesos oro · 1993',
    en: '5,000 pesos oro · 1993',
  },
  '/coleccion/colombia/1000-pesos-error-2000/': {
    es: '1.000 pesos · error de corte · 2000',
    en: '1,000 pesos · cutting error · 2000',
  },
  '/coleccion/colombia/1000-pesos-error-2011/': {
    es: '1.000 pesos · error mariposa · 2011',
    en: '1,000 pesos · butterfly error · 2011',
  },
  '/coleccion/colombia/': {
    es: 'Colección de Colombia',
    en: 'Colombia collection',
  },
  '/glosario/anverso/': {
    es: 'Anverso',
    en: 'Obverse',
  },
  '/glosario/reverso/': {
    es: 'Reverso',
    en: 'Reverse',
  },
  '/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/': {
    es: '8 escudos · Popayán P–JF · 1801',
    en: '8 escudos · Popayán P–JF · 1801',
  },
  '/coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/': {
    es: '2 escudos · Felipe II · Sevilla',
    en: '2 escudos · Philip II · Seville',
  },
  '/glosario/ceca/': {
    es: 'Ceca / marca de ceca',
    en: 'Mint / mint mark',
  },
  '/coleccion/paises-bajos-numismatica/': {
    es: 'Países Bajos · Historia de la acuñación',
    en: 'Netherlands · History of the coinage',
  },
  '/coleccion/paises-bajos-numismatica/ducado-utrecht-1761/': {
    es: 'Ducado de oro · Utrecht 1761',
    en: 'Gold ducat · Utrecht 1761',
  },
  '/glosario/curso-legal/': {
    es: 'Curso legal',
    en: 'Legal tender',
  },
  '/glosario/banknote-book/': {
    es: 'The Banknote Book (TBB)',
    en: 'The Banknote Book (TBB)',
  },
  '/glosario/banco-emisor/': {
    es: 'Banco emisor',
    en: 'Issuing bank',
  },
  '/coleccion/china/': {
    es: 'China',
    en: 'China',
  },
  '/coleccion/china/100-yuan/': {
    es: '100 yuan · Milenio 2000',
    en: '100 yuan · Millennium 2000',
  },
  '/coleccion/polimero-mundial/': {
    es: 'Billetes de polímero mundial',
    en: 'World polymer banknotes',
  },
  '/glosario/polimero/': {
    es: 'Polímero',
    en: 'Polymer',
  },
};

const catalogRelatedDeks: Record<string, LocalizedText> = {
  '/coleccion/estados-unidos/': {
    es: 'Papel federal de la era de la guerra, certificados de plata y Federal Reserve Notes.',
    en: 'Federal paper from the war years, silver certificates, and Federal Reserve Notes.',
  },
  '/coleccion/estados-unidos/mpc/': {
    es: 'El perímetro que, desde 1946, cerró el agujero de los dólares de sello amarillo y la AMC.',
    en: 'The perimeter that, from 1946, closed the gap opened by yellow-seal dollars and AMC.',
  },
  '/coleccion/filipinas/': {
    es: 'El papel de la liberación, distinto de los vales de guerrilla.',
    en: 'Liberation paper, distinct from the guerrilla vouchers.',
  },
  '/coleccion/estados-unidos-numismatica/fichas-hard-times/': {
    es: 'La vitrina de menuda privada de 1832–1844: el HT-10A de 1834, el HT-16 de 1841, el HT-34 de 1837 y la store card HT-181.',
    en: 'The 1832–1844 private small-change case: the 1834 HT-10A, the 1841 HT-16, the 1837 HT-34, and the HT-181 store card.',
  },
  '/coleccion/estados-unidos-numismatica/dolar-morgan-emision-original-1878-1904/': {
    es: 'La emisión original del dólar Morgan, 1878–1904, con el 1878-CC, el 1883 de Filadelfia, el 1883-CC, el 1884-S, el 1885-CC, el 1887-S, el 1891-CC, el 1893-CC, el 1893-S y el 1893 de Filadelfia de la colección.',
    en: 'The original Morgan dollar run, 1878–1904, with the collection’s 1878-CC, Philadelphia 1883, 1883-CC, 1884-S, 1885-CC, 1887-S, 1891-CC, 1893-CC, 1893-S, and Philadelphia 1893.',
  },
  '/coleccion/estados-unidos-numismatica/aguila-de-plata-1986-2026/': {
    es: 'La onza de plata .999 de 1986 a 2026. Las fichas de la serie se publicarán en esta página.',
    en: 'The .999 silver ounce from 1986 to 2026. The series records will be published on this page.',
  },
  '/coleccion/estados-unidos-numismatica/ht-34-1837-burro-tortuga/': {
    es: 'La ficha HT-34 (Low-20) de 1837 en la colección virtual.',
    en: 'The 1837 HT-34 (Low-20) record in the virtual collection.',
  },
  '/coleccion/estados-unidos-numismatica/ht-181-c1835-jabali-cerdas/': {
    es: 'La store card HT-181 (Low-300) de John J. Adams, hacia 1835, en la colección virtual.',
    en: 'The John J. Adams HT-181 (Low-300) store card, circa 1835, in the virtual collection.',
  },
  '/coleccion/estados-unidos-numismatica/ht-10a-1834-jabali/': {
    es: 'La ficha HT-10A (Low-9B) de 1834 en la colección virtual.',
    en: 'The 1834 HT-10A (Low-9B) record in the virtual collection.',
  },
  '/coleccion/estados-unidos-numismatica/ht-16-1841-daniel-webster/': {
    es: 'La ficha HT-16 (Low-58) de 1841 en la colección virtual.',
    en: 'The 1841 HT-16 (Low-58) record in the virtual collection.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-trump-1776-2026/': {
    es: 'La ficha de la pieza en la colección virtual.',
    en: 'The piece record in the virtual collection.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-aguila-plata-1988/': {
    es: 'El American Silver Eagle de 1988, sin marca de ceca y sin cápsula.',
    en: 'The 1988 American Silver Eagle, with no mint mark and unslabbed.',
  },
  '/coleccion/estados-unidos-numismatica/2-50-dolares-1878-liberty-head/': {
    es: 'El quarter eagle Liberty Head de 1878, Filadelfia, sin marca de ceca.',
    en: 'The 1878 Liberty Head quarter eagle, Philadelphia, with no mint mark.',
  },
  '/coleccion/estados-unidos-numismatica/2-50-dolares-1912-indian-head/': {
    es: 'El quarter eagle Indian Head de 1912, Filadelfia, sin marca de ceca.',
    en: 'The 1912 Indian Head quarter eagle, Philadelphia, with no mint mark.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-oro-1856-cabeza-grande/': {
    es: 'El dólar de oro de 1856, tipo 3 de Longacre, Filadelfia, sin marca de ceca.',
    en: 'The 1856 gold dollar, Longacre Type 3, Philadelphia, with no mint mark.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1878-cc/': {
    es: 'El dólar Morgan de 1878, Carson City, en cápsula rotulada PCGS MS60.',
    en: 'The 1878 Morgan dollar, Carson City, in a holder labeled PCGS MS60.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1885-cc/': {
    es: 'El dólar Morgan de 1885, Carson City, marca CC, sin cápsula.',
    en: 'The 1885 Morgan dollar, Carson City, CC mint mark, unslabbed.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1883/': {
    es: 'El dólar Morgan de 1883, Filadelfia, sin marca de ceca y sin cápsula.',
    en: 'The 1883 Morgan dollar, Philadelphia, no mint mark, unslabbed.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893/': {
    es: 'El dólar Morgan de 1893, Filadelfia, sin marca de ceca y sin cápsula.',
    en: 'The 1893 Morgan dollar, Philadelphia, no mint mark, unslabbed.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-cc/': {
    es: 'El dólar Morgan de 1893, Carson City, marca CC, sin cápsula.',
    en: 'The 1893 Morgan dollar, Carson City, CC mint mark, unslabbed.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1893-s/': {
    es: 'El 1893-S de la vitrina. No es el certificado 84287210.',
    en: 'The 1893-S in the case. It is not certificate 84287210.',
  },
  '/coleccion/estados-unidos-numismatica/1-dolar-morgan-1887-s/': {
    es: 'El dólar Morgan de 1887, San Francisco, marca S, sin cápsula.',
    en: 'The 1887 Morgan dollar, San Francisco, S mint mark, unslabbed.',
  },
  '/coleccion/colombia/50000-pesos-error-2008/': {
    es: 'El mismo tipo Isaacs en la colección, con otro serial y un error.',
    en: 'The same Isaacs type in the collection, with a different serial and an error.',
  },
  '/coleccion/colombia/10000-pesos-1994/': {
    es: 'La ficha del tipo en la colección virtual: Pick 437A, seriales 00113227 y 00249902.',
    en: 'The type record in the virtual collection: Pick 437A, serials 00113227 and 00249902.',
  },
  '/coleccion/colombia/1000-pesos-error-2000/': {
    es: 'Un mil de Gaitán en formato grande, con fecha 16 de agosto de 2000 y un corte descentrado.',
    en: 'A large-format Gaitán one-thousand, dated 16 August 2000, with an off-center cut.',
  },
  '/coleccion/colombia/1000-pesos-error-2011/': {
    es: 'Un mil de Gaitán reducido, fecha 10 de junio de 2011, con error de corte en mariposa.',
    en: 'A reduced Gaitán one-thousand, dated 10 June 2011, with a butterfly cutting error.',
  },
  '/coleccion/colombia/': {
    es: 'La vitrina de papel colombiano, de la independencia a las familias modernas.',
    en: 'The Colombian paper case, from independence to the modern families.',
  },
  '/coleccion/colombia-numismatica/': {
    es: 'La vitrina de moneda metálica colombiana, de las macuquinas al peso actual.',
    en: 'The Colombian coinage case, from hammered cobs to the present peso.',
  },
  '/glosario/columnario-de-dos-mundos/': {
    es: 'El tipo de 8 reales con las columnas de Hércules y los dos globos.',
    en: 'The 8-real type with the Pillars of Hercules and the two globes.',
  },
  '/glosario/notafilia/': {
    es: 'El estudio y la colección de papel moneda.',
    en: 'The study and collecting of paper money.',
  },
  '/glosario/retrato/': {
    es: 'El rostro grabado que ocupa el centro de la mayoría de los billetes.',
    en: 'The engraved face at the center of most banknotes.',
  },
  '/glosario/intaglio/': {
    es: 'La tinta en los surcos de la plancha, con relieve al tacto.',
    en: 'Ink in the plate’s grooves, raised to the touch.',
  },
  '/glosario/marca-privy/': {
    es: 'La marca July 4 de estos cuartos. No nombra la ceca.',
    en: 'The July 4 mark on these quarters. It does not name the mint.',
  },
  '/glosario/escala-sheldon/': {
    es: 'Los 70 puntos en los que se lee un SP-70.',
    en: 'The 70 points on which an SP-70 is read.',
  },
  '/glosario/cuarto-de-aguila/': {
    es: 'La cuarta parte del águila de 10 dólares, desde la ley de 1792.',
    en: 'One quarter of the ten-dollar eagle, from the 1792 act.',
  },
  '/glosario/dolar-morgan/': {
    es: 'El tipo de los tres dólares de Morphy, y de la serie de la vitrina.',
    en: 'The type of Morphy’s three dollars, and of the series in the case.',
  },
  '/glosario/pick/': {
    es: 'El número de catálogo Standard Catalog of World Paper Money.',
    en: 'The Standard Catalog of World Paper Money catalogue number.',
  },
  '/coleccion/colombia-numismatica/8-escudos-popayan-1801-p-jf/': {
    es: 'Un ocho escudos de Carlos IV que sí está en la colección: Popayán, 1801.',
    en: 'A Charles IV eight escudos that is in the collection: Popayán, 1801.',
  },
  '/coleccion/espana-numismatica/2-escudos-sevilla-felipe-ii-s-d/': {
    es: 'Oro peninsular de Felipe II, ceca de Sevilla, sin fecha.',
    en: 'Peninsular gold of Philip II, Seville mint, undated.',
  },
  '/glosario/ceca/': {
    es: 'Filadelfia no marca. Denver es D y San Francisco es S.',
    en: 'Philadelphia uses no mark. Denver is D and San Francisco is S.',
  },
  '/coleccion/paises-bajos-numismatica/': {
    es: 'Del gulden de 1434 al ducado de Utrecht. No ficha el medio Philipsdaalder de 1580.',
    en: 'From the 1434 gulden to the Utrecht ducat. It does not record the 1580 half Philipsdaalder.',
  },
  '/coleccion/paises-bajos-numismatica/ducado-utrecht-1761/': {
    es: 'Un ducado de comercio posterior, 3,47 g, oro .986. No es el peso de cuatro ducados del lote 5574.',
    en: 'A later trade ducat, 3.47 g, .986 gold. Not the four-ducat weight of lot 5574.',
  },
  '/glosario/curso-legal/': {
    es: 'El facial que obliga a aceptar la pieza como pago.',
    en: 'The face value that makes the piece acceptable as payment.',
  },
  '/glosario/banknote-book/': {
    es: 'El catálogo de Linzmayer que numera cada tipo con una letra B.',
    en: 'Linzmayer’s catalog, which numbers each type with a B letter.',
  },
  '/glosario/banco-emisor/': {
    es: 'La autoridad que pone el billete en circulación.',
    en: 'The authority that puts the note into circulation.',
  },
  '/coleccion/china/': {
    es: 'Del jiaozi al renminbi. No hay un Panda de oro en la vitrina.',
    en: 'From the jiaozi to the renminbi. There is no gold Panda in the case.',
  },
  '/coleccion/china/100-yuan/': {
    es: 'El polímero de la colección, con el Templo del Cielo en la ventana. No es un Panda.',
    en: 'The collection’s polymer note, with the Temple of Heaven in the window. Not a Panda.',
  },
  '/coleccion/polimero-mundial/': {
    es: 'Otras emisiones en polímero. No ficha el 100 tala de Samoa.',
    en: 'Other polymer issues. It does not record Samoa’s 100-tala.',
  },
  '/glosario/polimero/': {
    es: 'El sustrato de plástico de muchos billetes modernos.',
    en: 'The plastic substrate of many modern banknotes.',
  },
};

export function resolveRelated(related: RelatedLink[], locale: Locale): RelatedLink[] {
  return related.map((item) => {
    const catalogTitle = catalogRelatedTitles[item.href];
    if (catalogTitle) {
      const catalogDek = catalogRelatedDeks[item.href];
      return { href: item.href, title: catalogTitle[locale], dek: catalogDek?.[locale] ?? item.dek };
    }
    const slug = item.href.replace(/^\/+|\/+$/g, '').split('/').pop() ?? '';
    const target = findNewsArticle(slug) ?? findBlogArticle(slug);
    if (!target) return item;
    return {
      href: item.href,
      title: target.title[locale],
      dek: locale === 'en' ? target.dek.en : item.dek || target.dek.es,
    };
  });
}
