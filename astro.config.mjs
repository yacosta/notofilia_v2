// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { glossaryRedirects } from './src/data/glossary.ts';
import { newsEnglishRedirects } from './src/lib/content-slugs.ts';
import { englishRedirects } from './src/lib/locale-paths.ts';

const generated = englishRedirects();
// Folded glossary URLs 301 to `?term=` because CDN Location headers drop hash fragments.
// English glossary/news last segments 301 from old Spanish-slug EN URLs in one hop.
Object.assign(generated, glossaryRedirects(), newsEnglishRedirects());

/**
 * `trailingSlash: 'always'` builds the same route for `/path` and `/path/`.
 * Listing both is a router collision (a hard error in a later Astro).
 * File-like sources (`contacto.dc.html`) stay unslashed; Astro does not append a slash to those.
 * @param {string} from
 */
function redirectKey(from) {
  if (from.endsWith('/')) return from;
  const last = from.slice(from.lastIndexOf('/') + 1);
  if (last.includes('.')) return from;
  return `${from}/`;
}

/**
 * @param {Record<string, string>} map
 * @returns {Record<string, string>}
 */
function normalizeRedirects(map) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const [from, to] of Object.entries(map)) {
    out[redirectKey(from)] = to;
  }
  return out;
}

/** Hand-written 301s. Applied after generated maps so a specific target wins the slash collision. */
const explicitRedirects = {
    '/coleccion/colombia-numismatica/50-centavos-lazareto-1931/':
      '/coleccion/colombia-numismatica/50-centavos-lazareto-1921/',
    '/en/collection/colombia-numismatics/50-centavos-lazareto-1931/':
      '/en/collection/colombia-numismatics/50-centavos-lazareto-1921/',
    '/en/coleccion/colombia-numismatica/50-centavos-lazareto-1931/':
      '/en/collection/colombia-numismatics/50-centavos-lazareto-1921/',
    '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/10-1901/':
      '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/manzano_10_1901/',
    '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/10-1901/':
      '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/manzano_10_1901/',
    '/en/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/10-1901/':
      '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/manzano_10_1901/',
    '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/25-1901/':
      '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/',
    '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/25-1901/':
      '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/',
    '/en/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/25-1901/':
      '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/',
    '/herramientas/': '/herramientas/numeracion-especial/',
    '/en/tools/': '/en/tools/fancy-serial-checker/',
    '/en/herramientas/': '/en/tools/fancy-serial-checker/',
    '/coleccion/numismatica/colombia': '/coleccion/colombia-numismatica/',
    '/en/coleccion/numismatica/colombia': '/en/collection/colombia-numismatics/',
    '/coleccion/numismatica/paises-bajos': '/coleccion/paises-bajos-numismatica/',
    '/coleccion/numismatica/paises-bajos/ducado-utrecht-1761': '/coleccion/paises-bajos-numismatica/ducado-utrecht-1761/',
    '/en/coleccion/numismatica/paises-bajos': '/en/collection/netherlands-numismatics/',
    '/en/coleccion/numismatica/paises-bajos/ducado-utrecht-1761': '/en/collection/netherlands-numismatics/ducado-utrecht-1761/',
    '/paises-bajos-numismatica': '/coleccion/paises-bajos-numismatica/',
    '/paises-bajos-numismatica/ducado-utrecht-1761': '/coleccion/paises-bajos-numismatica/ducado-utrecht-1761/',
    '/en/netherlands-numismatica': '/en/collection/netherlands-numismatics/',
    '/en/netherlands-numismatica/ducado-utrecht-1761': '/en/collection/netherlands-numismatics/ducado-utrecht-1761/',
    '/en/paises-bajos-numismatica': '/en/collection/netherlands-numismatics/',
    '/en/paises-bajos-numismatica/ducado-utrecht-1761': '/en/collection/netherlands-numismatics/ducado-utrecht-1761/',
    '/nosotros': '/acerca-de/',
    '/en/nosotros': '/en/about/',
    '/sobre-mi': '/acerca-de/',
    '/en/sobre-mi': '/en/about/',
    '/en/acerca-de': '/en/about/',
    '/about': '/en/about/',
    '/contact': '/en/contact/',
    '/contacto.dc': '/contacto/',
    '/contacto.dc.html': '/contacto/',
    '/en/contact.dc': '/en/contact/',
    '/en/contact.dc.html': '/en/contact/',
    '/coleccion/colombia/2-pesos-oro-1955': '/coleccion/colombia/2-pesos-oro-1944/',
    '/en/collection/colombia/2-pesos-oro-1955': '/en/collection/colombia/2-pesos-oro-1944/',
    '/en/coleccion/colombia/2-pesos-oro-1955': '/en/collection/colombia/2-pesos-oro-1944/',
    '/coleccion/colombia/1-peso-oro-1973': '/coleccion/colombia/1-peso-oro-1959-1977/',
    '/coleccion/colombia/1-peso-oro-1974': '/coleccion/colombia/1-peso-oro-1959-1977/',
    '/en/collection/colombia/1-peso-oro-1973': '/en/collection/colombia/1-peso-oro-1959-1977/',
    '/en/collection/colombia/1-peso-oro-1974': '/en/collection/colombia/1-peso-oro-1959-1977/',
    '/en/coleccion/colombia/1-peso-oro-1973': '/en/collection/colombia/1-peso-oro-1959-1977/',
    '/en/coleccion/colombia/1-peso-oro-1974': '/en/collection/colombia/1-peso-oro-1959-1977/',
    '/coleccion/colombia/10-pesos-oro-1943-anverso': '/coleccion/colombia/10-pesos-oro-1943/',
    '/coleccion/colombia/10-pesos-oro-1943-reverso': '/coleccion/colombia/10-pesos-oro-1943/',
    '/en/collection/colombia/10-pesos-oro-1943-anverso': '/en/collection/colombia/10-pesos-oro-1943/',
    '/en/collection/colombia/10-pesos-oro-1943-reverso': '/en/collection/colombia/10-pesos-oro-1943/',
    '/en/coleccion/colombia/10-pesos-oro-1943-anverso': '/en/collection/colombia/10-pesos-oro-1943/',
    '/en/coleccion/colombia/10-pesos-oro-1943-reverso': '/en/collection/colombia/10-pesos-oro-1943/',
    '/coleccion/estados-unidos/miscelaneos/nota-prueba-giori-lincoln-memorial':
      '/coleccion/estados-unidos/miscelaneos/billete-prueba-giori-lincoln-memorial/',
    '/coleccion/colombia/banco-de-la-republica-2000-pesos-oro': '/coleccion/colombia/2000-pesos-oro-1983/',
    '/en/collection/colombia/banco-de-la-republica-2000-pesos-oro': '/en/collection/colombia/2000-pesos-oro-1983/',
    '/en/coleccion/colombia/banco-de-la-republica-2000-pesos-oro': '/en/collection/colombia/2000-pesos-oro-1983/',
    '/coleccion/colombia/banco-de-la-republica-5000-pesos-oro-specimen': '/coleccion/colombia/5000-pesos-oro-1993/',
    '/en/collection/colombia/banco-de-la-republica-5000-pesos-oro-specimen': '/en/collection/colombia/5000-pesos-oro-1993/',
    '/en/coleccion/colombia/banco-de-la-republica-5000-pesos-oro-specimen': '/en/collection/colombia/5000-pesos-oro-1993/',
    '/coleccion/polimero-mundial/Canada': '/coleccion/polimero-mundial/canada/',
    '/coleccion/polimero-mundial/Canada/5-dolares-laurier': '/coleccion/polimero-mundial/canada/5-dolares-laurier/',
    '/coleccion/polimero-mundial/america-del-norte/canada': '/coleccion/polimero-mundial/canada/',
    '/en/collection/world-polymer/Canada': '/en/collection/world-polymer/canada/',
    '/en/collection/world-polymer/Canada/5-dollars-laurier': '/en/collection/world-polymer/canada/5-dollars-laurier/',
    '/en/collection/world-polymer/north-america/canada': '/en/collection/world-polymer/canada/',
    '/en/coleccion/polimero-mundial/canada': '/en/collection/world-polymer/canada/',
    '/en/coleccion/polimero-mundial/Canada': '/en/collection/world-polymer/canada/',
    '/en/coleccion/polimero-mundial/Canada/5-dolares-laurier': '/en/collection/world-polymer/canada/5-dollars-laurier/',
    '/en/coleccion/polimero-mundial/america-del-norte/canada': '/en/collection/world-polymer/canada/',
    '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/Manzano_10_1901':
      '/coleccion/colombia-numismatica/fichas-de-hacienda/manzano-farming-co/manzano_10_1901/',
    '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/Manzano_10_1901':
      '/en/collection/colombia-numismatics/hacienda-tokens/manzano-farming-co/manzano_10_1901/',
    '/coleccion/estados-unidos/renci': '/coleccion/estados-unidos/rency/',
    '/coleccion/estados-unidos/renci/pele-the-beautiful-game':
      '/coleccion/estados-unidos/rency/pele-the-beautiful-game/',
    '/coleccion/estados-unidos/renci/messi-you-have-to-fight-to-reach-your-dream':
      '/coleccion/estados-unidos/rency/messi-you-have-to-fight-to-reach-your-dream/',
    '/coleccion/estados-unidos/renci/warhol-basquiat-life-is-beautiful':
      '/coleccion/estados-unidos/rency/warhol-basquiat-life-is-beautiful/',
    '/coleccion/estados-unidos/renci/trump-never-surrender':
      '/coleccion/estados-unidos/rency/trump-never-surrender/',
    '/identificar': '/buscar/',
    '/identificar/': '/buscar/',
    '/en/identify': '/en/search/',
    '/en/identify/': '/en/search/',
    '/en/collection/united-states/renci': '/en/collection/united-states/rency/',
    '/en/collection/united-states/renci/pele-the-beautiful-game':
      '/en/collection/united-states/rency/pele-the-beautiful-game/',
    '/en/collection/united-states/renci/messi-you-have-to-fight-to-reach-your-dream':
      '/en/collection/united-states/rency/messi-you-have-to-fight-to-reach-your-dream/',
    '/en/collection/united-states/renci/warhol-basquiat-life-is-beautiful':
      '/en/collection/united-states/rency/warhol-basquiat-life-is-beautiful/',
    '/en/collection/united-states/renci/trump-never-surrender':
      '/en/collection/united-states/rency/trump-never-surrender/',
    '/en/coleccion/estados-unidos/renci': '/en/collection/united-states/rency/',
    '/en/coleccion/estados-unidos/rency': '/en/collection/united-states/rency/',
    '/blog/circo-ringling-bros-barnum-bailey/':
      '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/',
    '/blog/ringling-bros-barnum-bailey-circus/':
      '/coleccion/estados-unidos/miscelaneos/scrip-baraboo-jubileo-1933/',
    '/en/blog/circo-ringling-bros-barnum-bailey/':
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/',
    '/en/blog/ringling-bros-barnum-bailey-circus/':
      '/en/collection/united-states/miscellaneous/baraboo-golden-jubilee-scrip-1933/',
    '/blog/billetes-emergencia-segunda-guerra-mundial/':
      '/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/',
    '/blog/world-war-ii-emergency-banknotes/':
      '/coleccion/notafilia/billetes-emergencia-segunda-guerra-mundial/',
    '/en/blog/world-war-ii-emergency-banknotes/':
      '/en/collection/notaphily/world-war-ii-emergency-banknotes/',
    '/en/blog/billetes-emergencia-segunda-guerra-mundial/':
      '/en/collection/notaphily/world-war-ii-emergency-banknotes/',
};

export default defineConfig({
  site: 'https://notofilia.com',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  redirects: {
    ...normalizeRedirects(generated),
    ...normalizeRedirects(explicitRedirects),
  },
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'cf-image-dev-passthrough',
        configureServer(server) {
          // Register before Vite internals so rewritten /cdn-cgi/image/… paths
          // still hit static files. A post-hook runs too late and 404s.
          server.middlewares.use((req, _res, next) => {
            const url = req.url ?? '';
            if (!url.startsWith('/cdn-cgi/image/')) {
              next();
              return;
            }
            const q = url.indexOf('?');
            const pathOnly = q === -1 ? url : url.slice(0, q);
            const search = q === -1 ? '' : url.slice(q);
            const slash = pathOnly.indexOf('/', '/cdn-cgi/image/'.length);
            if (slash === -1) {
              next();
              return;
            }
            req.url = `${pathOnly.slice(slash)}${search}`;
            next();
          });
        },
      },
    ],
    build: {
      assetsInlineLimit: 0,
    },
  },
});
