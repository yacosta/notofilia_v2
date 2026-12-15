import type { CatalogSource, LocalizedText } from './catalog';
import { chinaNotes, notePath as chinaNotePath } from './china';
import { canadaNotes, notePath as canadaNotePath } from './canada-polymer';
import { englandNotes, notePath as englandNotePath } from './england-polymer';
import { malaysiaNotes, notePath as malaysiaNotePath } from './malaysia-polymer';
import { colombiaNotes, notePath as colombiaNotePath, notePieces } from './colombia-notes';
import { unitedStatesNotes, notePath as usaNotePath } from './estados-unidos';
import { mpcVietnamNotes, notePath as mpcNotePath } from './mpc-vietnam';
import { mpcProgramNotes, notePath as mpcProgramNotePath } from './mpc';
import { NOTAFILIA_PATH } from './notafilia';
import { victoryNotes, notePath as victoryNotePath } from './philippines-victory-66';
import { pnbNotes, pnbNotePath } from './philippines-pnb-1916';
import { puertoRicoNotes, notePath as puertoRicoNotePath } from './puerto-rico';
import { ecuadorNotes, notePath as ecuadorNotePath, notePieces as ecuadorNotePieces } from './ecuador';
import { mexicoNotes, notePath as mexicoNotePath, notePieces as mexicoNotePieces } from './mexico';
import { localizePath, type Locale } from '../lib/locale-paths';
import {
  type TypeCatalogCountry,
  type TypeCatalogDocument,
  type TypeCatalogEra,
  type TypeCatalogFilter,
  type TypeCatalogFlag,
} from '../lib/type-catalog';

export const NOTAFILIA_NOTES_CATALOG_PATH = `${NOTAFILIA_PATH}catalogo/`;

export const COUNTRY_LABELS: Record<TypeCatalogCountry, LocalizedText> = {
  CO: { es: 'Colombia', en: 'Colombia' },
  US: { es: 'Estados Unidos', en: 'United States' },
  PH: { es: 'Filipinas', en: 'Philippines' },
  CN: { es: 'China', en: 'China' },
  MY: { es: 'Malasia', en: 'Malaysia' },
  GB: { es: 'Inglaterra', en: 'England' },
  CA: { es: 'Canadá', en: 'Canada' },
  PR: { es: 'Puerto Rico', en: 'Puerto Rico' },
  EC: { es: 'Ecuador', en: 'Ecuador' },
  MX: { es: 'México', en: 'Mexico' },
};

type CollectionSeed = {
  id: string;
  country: TypeCatalogCountry;
  href: string;
  title: LocalizedText;
  dek: LocalizedText;
  pick: string;
  serial: string;
  issuer: LocalizedText;
  year: string;
  era: TypeCatalogEra;
  flags: TypeCatalogFlag[];
  image: string;
  imageAlt: LocalizedText;
};

function yearFromText(...parts: string[]): string {
  for (const part of parts) {
    const match = part.match(/(1[789]\d{2}|20\d{2})/);
    if (match?.[1]) return match[1];
  }
  return '';
}

function flagsFrom(...parts: string[]): TypeCatalogFlag[] {
  const flags: TypeCatalogFlag[] = ['holding'];
  const blob = parts.join(' ');
  if (/specimen|espécimen|especimen/i.test(blob)) flags.push('specimen');
  if (/prueba|proof/i.test(blob)) flags.push('proof');
  if (/remainder/i.test(blob)) flags.push('remainder');
  if (/error|maculatura/i.test(blob)) flags.push('error');
  return flags;
}

export type CollectionNoteSeed = CollectionSeed;

export function collectionNoteSeeds(): CollectionSeed[] {
  return collectionSeeds();
}

function collectionSeeds(): CollectionSeed[] {
  const seeds: CollectionSeed[] = [];

  for (const note of colombiaNotes) {
    for (const piece of notePieces(note)) {
      const hash = piece.id !== note.id ? `#${piece.id}` : '';
      const era = (note.chapterId === 'errores' ? 'errores' : note.chapterId) as TypeCatalogEra;
      seeds.push({
        id: `co-${piece.id}`,
        country: 'CO',
        href: `${colombiaNotePath(note, 'es')}${hash}`,
        title: piece.title,
        dek: piece.lead,
        pick: piece.pick,
        serial: piece.serial,
        issuer: note.kicker,
        year: yearFromText(piece.printed.es, piece.title.es, note.kicker.es),
        era,
        flags: flagsFrom(piece.title.es, note.kicker.es, piece.pick, piece.lead.es),
        image: piece.images.front,
        imageAlt: piece.frontCaption,
      });
    }
  }

  for (const note of unitedStatesNotes) {
    seeds.push({
      id: `us-${note.id}`,
      country: 'US',
      href: usaNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es),
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
    for (const example of note.examples ?? []) {
      seeds.push({
        id: `us-${example.id}`,
        country: 'US',
        href: `${usaNotePath(note, 'es')}#${example.id}`,
        title: example.title,
        dek: example.note,
        pick: note.pick,
        serial: example.serial,
        issuer: note.kicker,
        year: yearFromText(note.printed.es, example.title.es, note.kicker.es),
        era: 'other',
        flags: flagsFrom(example.title.es, note.kicker.es, note.pick, example.note.es),
        image: example.images.front,
        imageAlt: example.frontCaption,
      });
    }
  }

  for (const note of mpcVietnamNotes) {
    seeds.push({
      id: `mpc-${note.id}`,
      country: 'US',
      href: mpcNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es),
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of mpcProgramNotes) {
    seeds.push({
      id: `mpc-${note.id}`,
      country: 'US',
      href: mpcProgramNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es),
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of pnbNotes) {
    seeds.push({
      id: `ph-${note.id}`,
      country: 'PH',
      href: pnbNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '1916',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of victoryNotes) {
    seeds.push({
      id: `ph-${note.id}`,
      country: 'PH',
      href: victoryNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '1944',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of chinaNotes) {
    seeds.push({
      id: `cn-${note.id}`,
      country: 'CN',
      href: chinaNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '2000',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of englandNotes) {
    seeds.push({
      id: `gb-${note.id}`,
      country: 'GB',
      href: englandNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '2016',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of canadaNotes) {
    seeds.push({
      id: `ca-${note.id}`,
      country: 'CA',
      href: canadaNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '2013',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of malaysiaNotes) {
    seeds.push({
      id: `my-${note.id}`,
      country: 'MY',
      href: malaysiaNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '2012',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of puertoRicoNotes) {
    seeds.push({
      id: `pr-${note.id}`,
      country: 'PR',
      href: puertoRicoNotePath(note, 'es'),
      title: note.title,
      dek: note.lead,
      pick: note.pick,
      serial: note.serial,
      issuer: note.kicker,
      year: yearFromText(note.printed.es, note.title.es, note.kicker.es) || '1895',
      era: 'other',
      flags: flagsFrom(note.title.es, note.kicker.es, note.pick, note.lead.es),
      image: note.images.front,
      imageAlt: note.frontCaption,
    });
  }

  for (const note of ecuadorNotes) {
    for (const piece of ecuadorNotePieces(note)) {
      const hash = piece.id !== note.id ? `#${piece.id}` : '';
      seeds.push({
        id: `ec-${piece.id}`,
        country: 'EC',
        href: `${ecuadorNotePath(note, 'es')}${hash}`,
        title: piece.title,
        dek: piece.lead,
        pick: piece.pick,
        serial: piece.serial,
        issuer: note.kicker,
        year: yearFromText(piece.printed.es, piece.title.es, note.kicker.es) || '1901',
        era:
          note.id === '1-sucre-1901' ? 'banca-libre' : 'banco-central',
        flags: flagsFrom(piece.title.es, note.kicker.es, piece.pick, piece.lead.es),
        image: piece.images.front,
        imageAlt: piece.frontCaption,
      });
    }
  }

  for (const note of mexicoNotes) {
    for (const piece of mexicoNotePieces(note)) {
      const hash = piece.id !== note.id ? `#${piece.id}` : '';
      seeds.push({
        id: `mx-${piece.id}`,
        country: 'MX',
        href: `${mexicoNotePath(note, 'es')}${hash}`,
        title: piece.title,
        dek: piece.lead,
        pick: piece.pick,
        serial: piece.serial,
        issuer: note.kicker,
        year: yearFromText(piece.printed.es, piece.title.es, note.kicker.es) || '1970',
        era: 'banco-central',
        flags: flagsFrom(piece.title.es, note.kicker.es, piece.pick, piece.lead.es),
        image: piece.images.front,
        imageAlt: piece.frontCaption,
      });
    }
  }

  return seeds;
}

export function collectionNoteDocuments(
  locale: Locale,
  country?: TypeCatalogCountry,
): TypeCatalogDocument[] {
  return collectionSeeds()
    .filter((seed) => !country || seed.country === country)
    .map((seed) => {
      const title = seed.title[locale];
      const countryLabel = COUNTRY_LABELS[seed.country][locale];
      const image = seed.image || undefined;
      const flags = image ? seed.flags : [...seed.flags, 'pending' as const];
      return {
        id: `note:${seed.id}`,
        href: localizePath(seed.href, locale),
        title,
        dek: seed.dek[locale],
        pick: seed.pick,
        issuer: seed.issuer[locale],
        denomination: '',
        year: seed.year,
        era: seed.era,
        flags,
        country: seed.country,
        serial: seed.serial,
        image,
        imageAlt: seed.imageAlt[locale] || title,
        searchText: [
          title,
          seed.dek[locale],
          seed.pick,
          seed.serial,
          seed.issuer[locale],
          countryLabel,
          seed.year,
          seed.era,
          flags.join(' '),
        ].join(' '),
        inCollection: true,
      };
    });
}

export const collectionNoteFilters: TypeCatalogFilter[] = [
  'all',
  'co',
  'us',
  'ph',
  'cn',
  'my',
  'gb',
  'ca',
  'pr',
  'ec',
  'mx',
  'pending',
  'specimen',
  'remainder',
  'proof',
];

export const collectionNoteCatalogCopy = {
  es: {
    metaTitle: 'Catálogo de notafilia: billetes | Notofilia',
    metaDescription:
      'Catálogo visual de notafilia: todos los billetes de la colección, con buscador. Cuatro por fila, sin precios.',
    kicker: 'Colección virtual · Notafilia',
    title: 'Catálogo visual de billetes',
    dek: 'Cada ficha de papel moneda que ya está en la colección. Cuatro por fila, sin precios. Cuando se documenta un billete nuevo, aparece aquí.',
    nav: 'Catálogo visual',
    searchLabel: 'Buscar billetes de la colección',
    searchPlaceholder: 'País, Pick, serial, banco, año…',
    searchSubmit: 'Buscar',
    sortLabel: 'Ordenar billetes',
    filterLabel: 'Filtrar billetes',
    statusLabel: 'Billetes visibles',
    emptyQuery: 'Toda la colección. Escriba un término o elija un país.',
    noResults: 'No hay billetes para esta búsqueda.',
    resultCount: (count: number) => (count === 1 ? '1 billete' : `${count} billetes`),
    needsJs: 'La búsqueda en vivo necesita JavaScript. El formulario sigue disponible.',
    pendingImage: 'Imagen pendiente',
    inCollection: 'En la colección',
    viewNote: 'Ver la ficha',
    pickLabel: 'Pick',
    seriesLead: 'Las vitrinas por país siguen en la colección de notafilia.',
    seriesLink: 'Colección Virtual Notafilia',
    coinageLead: 'El catálogo visual de monedas de Colombia es una vitrina aparte.',
    coinageLink: 'Catálogo visual de monedas',
    sourcesTitle: 'Fuentes',
    statTypes: 'Billetes',
    statHoldings: 'Países',
    statImages: 'Con imagen',
    statYears: 'Años',
    sorts: {
      collection: 'País',
      pick: 'Pick',
      'title-asc': 'Título: A → Z',
      year: 'Año',
    },
    filters: {
      all: 'Todos',
      co: 'Colombia',
      us: 'Estados Unidos',
      ph: 'Filipinas',
      cn: 'China',
      my: 'Malasia',
      gb: 'Inglaterra',
      ca: 'Canadá',
      pr: 'Puerto Rico',
      ec: 'Ecuador',
      mx: 'México',
      pending: 'Sin imagen',
      specimen: 'Especímenes',
      remainder: 'Remainders',
      proof: 'Pruebas',
    } satisfies Record<(typeof collectionNoteFilters)[number], string>,
  },
  en: {
    metaTitle: 'Notaphily catalog: banknotes | Notofilia',
    metaDescription:
      'Visual notaphily catalog: every banknote in the collection, with search. Four to a row, no prices.',
    kicker: 'Virtual collection · Notaphily',
    title: 'Visual banknote catalog',
    dek: 'Every paper-money record already in the collection. Four to a row, no prices. When a new banknote is documented, it appears here.',
    nav: 'Visual catalog',
    searchLabel: 'Search banknotes in the collection',
    searchPlaceholder: 'Country, Pick, serial, bank, year…',
    searchSubmit: 'Search',
    sortLabel: 'Sort banknotes',
    filterLabel: 'Filter banknotes',
    statusLabel: 'Visible banknotes',
    emptyQuery: 'The whole collection. Type a term or choose a country.',
    noResults: 'No banknotes for this search.',
    resultCount: (count: number) => (count === 1 ? '1 banknote' : `${count} banknotes`),
    needsJs: 'Live search needs JavaScript. The form still works.',
    pendingImage: 'Image pending',
    inCollection: 'In the collection',
    viewNote: 'Open the note page',
    pickLabel: 'Pick',
    seriesLead: 'The country cases remain in the notaphily collection.',
    seriesLink: 'Virtual Notaphily Collection',
    coinageLead: 'The visual coin catalog of Colombia is a separate case.',
    coinageLink: 'Visual coin catalog',
    sourcesTitle: 'Sources',
    statTypes: 'Banknotes',
    statHoldings: 'Countries',
    statImages: 'With image',
    statYears: 'Years',
    sorts: {
      collection: 'Country',
      pick: 'Pick',
      'title-asc': 'Title: A → Z',
      year: 'Year',
    },
    filters: {
      all: 'All',
      co: 'Colombia',
      us: 'United States',
      ph: 'Philippines',
      cn: 'China',
      my: 'Malaysia',
      gb: 'England',
      ca: 'Canada',
      pr: 'Puerto Rico',
      ec: 'Ecuador',
      mx: 'Mexico',
      pending: 'No image',
      specimen: 'Specimens',
      remainder: 'Remainders',
      proof: 'Proofs',
    } satisfies Record<(typeof collectionNoteFilters)[number], string>,
  },
} as const;

export const collectionNoteSources: CatalogSource[] = [
  {
    href: 'https://www.banknote.ws/',
    es: 'Bank Note Museum',
    en: 'Bank Note Museum',
    note: {
      es: 'Índice Pick de emisores. Esta vitrina muestra ejemplares de la colección, no lotes de subasta.',
      en: 'Pick index of issuers. This case shows collection pieces, not auction lots.',
    },
  },
];

export function collectionNoteCatalogPath(locale: Locale): string {
  return localizePath(NOTAFILIA_NOTES_CATALOG_PATH, locale);
}

export function collectionNoteCountryCount(documents: TypeCatalogDocument[]): number {
  return new Set(documents.map((doc) => doc.country).filter(Boolean)).size;
}
