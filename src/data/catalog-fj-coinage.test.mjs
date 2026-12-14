import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { localizePath } from '../lib/locale-paths.ts';
import { FIJI_COINAGE_HERO } from './fiji-coinage.ts';

const data = readFileSync(new URL('./fiji-coinage.ts', import.meta.url), 'utf8');
const holdings = readFileSync(new URL('./holdings.ts', import.meta.url), 'utf8');
const seriesPage = readFileSync(new URL('../components/catalog/FijiCoinagePage.astro', import.meta.url), 'utf8');
const esSeries = readFileSync(new URL('../pages/coleccion/fiyi-numismatica/index.astro', import.meta.url), 'utf8');
const enSeries = readFileSync(
  new URL('../pages/en/collection/fiji-numismatics/index.astro', import.meta.url),
  'utf8',
);
const esCoin = readFileSync(
  new URL('../pages/coleccion/fiyi-numismatica/1-dolar-2018-tapa-coca-cola/index.astro', import.meta.url),
  'utf8',
);
const enCoin = readFileSync(
  new URL(
    '../pages/en/collection/fiji-numismatics/1-dollar-2018-coca-cola-bottle-cap/index.astro',
    import.meta.url,
  ),
  'utf8',
);

describe('Fiji 2018 Coca-Cola bottle-cap dollar', () => {
  it('ships a finished series hero under uploads with an SEO filename', () => {
    assert.equal(FIJI_COINAGE_HERO.src, '/uploads/fiyi-numismatica-dolar-tapa-coca-cola-hero.jpg');
    assert.equal(FIJI_COINAGE_HERO.width, 1024);
    assert.equal(FIJI_COINAGE_HERO.height, 438);
    assert.match(seriesPage, /FIJI_COINAGE_HERO/);
    assert.ok(existsSync(new URL('../../public/uploads/fiyi-numismatica-dolar-tapa-coca-cola-hero.jpg', import.meta.url)));
    assert.ok(
      existsSync(new URL('../../public/uploads/fiyi-numismatica-dolar-tapa-coca-cola-hero-card.jpg', import.meta.url)),
    );
    assert.match(data, /Es una ilustración, no el escaneo/);
    assert.match(data, /An illustration, not a scan/);
  });

  it('registers one bilingual coin and one NGC certificate', () => {
    assert.match(data, /FIJI_COINAGE_PATH = '\/coleccion\/fiyi-numismatica\/'/);
    assert.equal(localizePath('/coleccion/fiyi-numismatica/', 'en'), '/en/collection/fiji-numismatics/');
    assert.equal(
      localizePath('/coleccion/fiyi-numismatica/1-dolar-2018-tapa-coca-cola/', 'en'),
      '/en/collection/fiji-numismatics/1-dollar-2018-coca-cola-bottle-cap/',
    );
    assert.match(data, /id: '1-dolar-2018-tapa-coca-cola'/);
    assert.match(data, /cert_number: '4417680-048'/);
    assert.match(data, /cert_grader: 'NGC'/);
    assert.match(data, /no_serial_reason:\n      'Milled Fiji 2018 1-dollar commemorative/);
    assert.match(data, /references: 'KM# 705'/);
    assert.doesNotMatch(data, /serial: '/);
    assert.doesNotMatch(data, /44\.99|79\.98|79,50|€79/);
    assert.match(data, /no adopta esa cifra como tirada oficial/);
    assert.match(data, /does not adopt that figure as an official mintage/);
    assert.match(holdings, /id: 'fj-2018-1-dollar-coca-cola-4417680-048', kind: 'coin', country: 'FJ'/);
    assert.match(holdings, /id: 'fj-2018-1-dollar-coca-cola-km705'/);
  });

  it('reads the engraved legends and does not treat 99.99 percent as the fineness', () => {
    assert.match(data, /FIJI 2018/);
    assert.match(data, /6g/);
    assert.match(data, /\.999 FINE SILVER/);
    assert.match(data, /1 DOLLAR/);
    assert.match(data, /99,99 %/);
    assert.match(data, /no se usa/);
    assert.match(data, /is not used/);
  });

  it('keeps the supplied holder frames, split only on the empty gap', async () => {
    assert.match(
      data,
      /composite: '\/images\/catalog\/fiji\/fiji-2018-dollar-coca-cola-bottle-cap-composite\.png'/,
    );
    assert.match(data, /width: 819,\n      height: 545,\n      faceWidth: 410,\n      faceHeight: 545/);
    const files = {
      composite: [819, 545],
      front: [410, 545],
      back: [410, 545],
    };
    for (const [name, [width, height]] of Object.entries(files)) {
      const file = fileURLToPath(
        new URL(
          `../../catalog-src/catalog/fiji/fiji-2018-dollar-coca-cola-bottle-cap-${name}.png`,
          import.meta.url,
        ),
      );
      assert.equal(existsSync(file), true, name);
      const meta = await sharp(file).metadata();
      assert.equal(meta.width, width, name);
      assert.equal(meta.height, height, name);
    }
  });

  it('keeps thin ES and EN routes on the coinage type layouts', () => {
    assert.match(esSeries, /FijiCoinagePage locale="es"/);
    assert.match(enSeries, /FijiCoinagePage locale="en"/);
    assert.match(esCoin, /FijiCoinPage locale="es"/);
    assert.match(enCoin, /FijiCoinPage locale="en"/);
  });
});
