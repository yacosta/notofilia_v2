/**
 * Collection holdings — single source of truth for displayed totals.
 *
 * How to add a banknote or coin:
 *   Always **append** to `additions` (newest last). Do not insert into a
 *   country group or next to the same series/denomination. Site-addition
 *   order is this array’s order. The homepage “Logros del Mes” list is
 *   the last rows, newest first.
 *   additions.push({ id: 'co-1923-1-peso', kind: 'banknote', country: 'CO' })
 *   additions.push({ id: 'es-colonial-escudo', kind: 'coin', country: 'ES' })
 *
 * How to add a country:
 *   Use an ISO 3166-1 alpha-2 code that is not in BASELINE_COUNTRIES.
 *   The country total increments automatically when that code first appears
 *   on a piece in `additions`.
 *
 * How to add a catalog ficha (can differ from physical pieces):
 *   catalogAdditions.push({ id: 'ficha-pick-123' })
 *
 * Pages (páginas) are BASELINE.pages plus new public content slugs in
 * src/lib/site.ts (`stubPages`, articles, news, milestones) and new
 * src/pages/*.astro files except 404. Pass the live count into
 * collectionStats(pageCount) from site.ts.
 *
 * BASELINE starts at zero — nothing is uploaded yet. Future rows in
 * additions / catalogAdditions increment from that empty floor.
 * Do not edit HomePage or Footer to change counts.
 */

export type PieceKind = 'banknote' | 'coin';

export type Holding = {
  id: string;
  kind: PieceKind;
  /** ISO 3166-1 alpha-2 country code */
  country: string;
};

export type CatalogEntry = {
  id: string;
};

export const BASELINE = {
  banknotes: 0,
  coins: 0,
  countries: 0,
  fichas: 0,
  pages: 0,
} as const;

/**
 * Country codes already represented in the baseline collection.
 * Empty while the collection has no uploaded pieces.
 */
export const BASELINE_COUNTRIES = [] as const;

const baselineCountrySet = new Set<string>(BASELINE_COUNTRIES);

if (baselineCountrySet.size !== BASELINE.countries) {
  throw new Error(
    `BASELINE_COUNTRIES must contain ${BASELINE.countries} unique codes (found ${baselineCountrySet.size})`,
  );
}

/**
 * Newly catalogued physical pieces (newest last).
 * Each entry increments banknotes or coins. Homepage milestones read from
 * the end (newest catalogued holding first). Never splice a new row into
 * an existing country or type cluster.
 */
export const additions: Holding[] = [
  { id: 'ph-1944-1-peso-f70618009', kind: 'banknote', country: 'PH' },
  { id: 'ph-1944-5-pesos-f00618071', kind: 'banknote', country: 'PH' },
  { id: 'ph-1944-20-pesos-f04661756', kind: 'banknote', country: 'PH' },
  { id: 'ph-1944-2-pesos-f13317943', kind: 'banknote', country: 'PH' },
  { id: 'nl-1761-ducat-utrecht-4685927-012', kind: 'coin', country: 'NL' },
  { id: 'cn-2000-100-yuan-j04445744', kind: 'banknote', country: 'CN' },
  { id: 'co-1820-1-4-real-santa-marta', kind: 'coin', country: 'CO' },
  { id: 'us-mpc-681-1-c10102847', kind: 'banknote', country: 'US' },
  { id: 'us-mpc-692-20-e05725119', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934-10-chicago-g30986728', kind: 'banknote', country: 'US' },
  { id: 'us-mpc-641-10-j01130273', kind: 'banknote', country: 'US' },
  { id: 'co-1883-5-pesos-rio-hacha-s819p1', kind: 'banknote', country: 'CO' },
  { id: 'co-1883-5-pesos-rio-hacha-s819p2', kind: 'banknote', country: 'CO' },
  { id: 'us-mpc-661-5-b03327560', kind: 'banknote', country: 'US' },
  { id: 'co-1943-10-pesos-oro-n6813011', kind: 'banknote', country: 'CO' },
  { id: 'co-1881-5-pesos-banco-hipotecario-s511p1', kind: 'banknote', country: 'CO' },
  { id: 'co-1881-5-pesos-banco-hipotecario-s511p2', kind: 'banknote', country: 'CO' },
  { id: 'co-1983-2000-pesos-oro-specimen-030', kind: 'banknote', country: 'CO' },
  { id: 'us-nj-350-1-new-brunswick-9890', kind: 'banknote', country: 'US' },
  { id: 'us-csa-1864-20-74523', kind: 'banknote', country: 'US' },
  { id: 'us-csa-1864-5-6164', kind: 'banknote', country: 'US' },
  { id: 'co-1976-10-pesos-oro-00142533', kind: 'banknote', country: 'CO' },
  { id: 'co-1944-2-pesos-oro-i12527403', kind: 'banknote', country: 'CO' },
  { id: 'co-1955-2-pesos-oro-gg10739101', kind: 'banknote', country: 'CO' },
  { id: 'co-2008-2000-pesos-10000001', kind: 'banknote', country: 'CO' },
  { id: 'co-2017-20000-pesos-af51355141', kind: 'banknote', country: 'CO' },
  { id: 'co-1954-1-peso-oro-hh52170492', kind: 'banknote', country: 'CO' },
  { id: 'us-sc-1957b-s35513454a', kind: 'banknote', country: 'US' },
  { id: 'co-2011-1000-pesos-error-11508701', kind: 'banknote', country: 'CO' },
  { id: 'co-2008-1000-pesos-error-23085962', kind: 'banknote', country: 'CO' },
  { id: 'us-frn-1934a-10-chicago-g74025286', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934a-10-cleveland-d78652996', kind: 'banknote', country: 'US' },
  { id: 'co-1901-1-peso-tolima-060416', kind: 'banknote', country: 'CO' },
  { id: 'us-frn-1934d-10-richmond-e60822246', kind: 'banknote', country: 'US' },
  { id: 'gb-2016-5-pounds-ac04879241', kind: 'banknote', country: 'GB' },
  { id: 'us-frn-2006-1-dallas-k46602688c', kind: 'banknote', country: 'US' },
  { id: 'ca-2013-5-dollars-hbm0828003', kind: 'banknote', country: 'CA' },
  { id: 'us-giori-lincoln-memorial-1970s', kind: 'banknote', country: 'US' },
  { id: 'co-2015-50000-pesos-error-ab69350427', kind: 'banknote', country: 'CO' },
  { id: 'my-2012-5-ringgit-aa1955984', kind: 'banknote', country: 'MY' },
  { id: 'co-1979-1000-pesos-oro-067682258', kind: 'banknote', country: 'CO' },
  { id: 'co-2008-50000-pesos-error-72461316-72411316', kind: 'banknote', country: 'CO' },
  { id: 'us-renci-pele-f71235101a', kind: 'banknote', country: 'US' },
  { id: 'us-renci-warhol-basquiat-life-is-beautiful', kind: 'banknote', country: 'US' },
  { id: 'us-renci-trump-never-surrender', kind: 'banknote', country: 'US' },
  { id: 'us-renci-life-is-beautiful-life-spray', kind: 'banknote', country: 'US' },
  { id: 'us-renci-messi-you-have-to-fight-to-reach-your-dream', kind: 'banknote', country: 'US' },
  { id: 'pr-1895-1-peso-4548454', kind: 'banknote', country: 'PR' },
  { id: 'pr-1869-junta-central-32', kind: 'banknote', country: 'PR' },
  { id: 'pr-1869-junta-1-peso-13085', kind: 'banknote', country: 'PR' },
  { id: 'us-baraboo-1933-5c-a4895', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934a-500-new-york-b00286799', kind: 'banknote', country: 'US' },
  { id: 'us-ct-265-5-new-haven-g52b-remainder', kind: 'banknote', country: 'US' },
  { id: 'us-2026-1-dollar-trump-1776-2026', kind: 'coin', country: 'US' },
  { id: 'co-2015-2000-pesos-aa40000066', kind: 'banknote', country: 'CO' },
  { id: 'us-baraboo-1933-15c-a2819', kind: 'banknote', country: 'US' },
  { id: 'us-baraboo-1933-10c-a2844', kind: 'banknote', country: 'US' },
  { id: 'us-baraboo-1933-1d-a2002', kind: 'banknote', country: 'US' },
  { id: 'us-cc-91-5-1779', kind: 'banknote', country: 'US' },
  { id: 'us-csa-1862-100-36830', kind: 'banknote', country: 'US' },
  { id: 'us-la-105-50-canal-bank-g46a-remainder', kind: 'banknote', country: 'US' },
  { id: 'co-1994-10000-pesos-00113227', kind: 'banknote', country: 'CO' },
  { id: 'co-1994-10000-pesos-00249902', kind: 'banknote', country: 'CO' },
  { id: 'co-1945-1-peso-oro-85688116', kind: 'banknote', country: 'CO' },
  { id: 'co-men-tiquete-estudiantil-15-centavos-verde', kind: 'banknote', country: 'CO' },
  { id: 'co-men-tiquete-estudiantil-15-centavos-rojo', kind: 'banknote', country: 'CO' },
  { id: 'ph-1916-5-pesos-a2179586a', kind: 'banknote', country: 'PH' },
  { id: 'co-1960-5-pesos-oro-specimen-00000000', kind: 'banknote', country: 'CO' },
  { id: 'co-1973-1-peso-oro-26530968', kind: 'banknote', country: 'CO' },
  { id: 'co-1980-5-pesos-oro-94658896', kind: 'banknote', country: 'CO' },
  { id: 'co-1979-5-pesos-oro-00141180', kind: 'banknote', country: 'CO' },
  { id: 'co-1953-medio-peso-oro-c5256707', kind: 'banknote', country: 'CO' },
  { id: 'us-frn-1934a-1000-new-york-b00411221', kind: 'banknote', country: 'US' },
  { id: 'co-1974-1-peso-oro-47550075', kind: 'banknote', country: 'CO' },
  { id: 'co-1977-2-pesos-oro-22214695', kind: 'banknote', country: 'CO' },
  { id: 'co-1979-10-pesos-oro-98040194', kind: 'banknote', country: 'CO' },
  { id: 'co-1959-1-peso-oro-60870843', kind: 'banknote', country: 'CO' },
  { id: 'us-frn-2003-2-st-louis-h00010418', kind: 'banknote', country: 'US' },
  { id: 'co-1984-50-pesos-oro-0001806322', kind: 'banknote', country: 'CO' },
  { id: 'co-1974-50-pesos-oro-2467354822', kind: 'banknote', country: 'CO' },
  { id: 'co-2000-1000-pesos-error-693949988', kind: 'banknote', country: 'CO' },
  { id: 'co-1983-20-pesos-oro-056462955', kind: 'banknote', country: 'CO' },
  { id: 'co-1980-100-pesos-oro-specimen-027', kind: 'banknote', country: 'CO' },
  { id: 'co-1980-100-pesos-oro-08648220', kind: 'banknote', country: 'CO' },
  { id: 'co-1993-5000-pesos-oro-82210365', kind: 'banknote', country: 'CO' },
  { id: 'co-2010-5000-pesos-error-09636101', kind: 'banknote', country: 'CO' },
  { id: 'us-usn-1917-2-b50400302a', kind: 'banknote', country: 'US' },
  { id: 'co-2010-5000-pesos-error-09629901', kind: 'banknote', country: 'CO' },
  { id: 'us-pa-166-5s-1773-9733', kind: 'banknote', country: 'US' },
  { id: 'us-pa-165-2s6d-1773-21251', kind: 'banknote', country: 'US' },
  { id: 'co-1989-200-pesos-oro-specimen-499', kind: 'banknote', country: 'CO' },
  { id: 'ec-1901-1-sucre-k117574', kind: 'banknote', country: 'EC' },
  { id: 'ec-1993-100-sucres-wf00000002', kind: 'banknote', country: 'EC' },
  { id: 'ec-1993-100-sucres-wf00000003', kind: 'banknote', country: 'EC' },
  { id: 'us-1837-ht-34-burro-tortuga', kind: 'coin', country: 'US' },
  { id: 'co-1810-1-real-bogota-nr-jf', kind: 'coin', country: 'CO' },
  { id: 'es-1757-medio-escudo-madrid-jb', kind: 'coin', country: 'ES' },
  { id: 'co-1801-1-escudo-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'us-sc-1928a-d00508932b', kind: 'banknote', country: 'US' },
  { id: 'us-mpc-481-5-d02536728d', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1935a-hawaii-s40499058c', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934a-hawaii-20-l86654132a', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934a-10-philadelphia-c46924254', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934c-10-kansas-city-j55894000', kind: 'banknote', country: 'US' },
  { id: 'co-1921-2-centavos-lazareto', kind: 'coin', country: 'CO' },
  { id: 'us-c1835-ht-181-john-j-adams', kind: 'coin', country: 'US' },
  { id: 'co-dln-bono-reconquista-10-pesos-serie-c-2380', kind: 'banknote', country: 'CO' },
  { id: 'us-baraboo-1933-50c-a1054', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1896-1-b3207078', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1896-2-1712091', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1896-5-31528195', kind: 'banknote', country: 'US' },
  { id: 'us-usn-1917-1-t55297699a', kind: 'banknote', country: 'US' },
  { id: 'us-1834-ht-10a-jabali', kind: 'coin', country: 'US' },
  { id: 'co-2-reales-cartagena-1812-1814', kind: 'coin', country: 'CO' },
  { id: 'us-frn-1934a-hawaii-10-l45104670b', kind: 'banknote', country: 'US' },
  { id: 'us-usn-1907-5-m12980830', kind: 'banknote', country: 'US' },
  { id: 'us-1841-ht-16-daniel-webster', kind: 'coin', country: 'US' },
  { id: 'co-1921-50-centavos-lazareto', kind: 'coin', country: 'CO' },
  { id: 'us-gc-1922-10-k53955033', kind: 'banknote', country: 'US' },
  { id: 'us-csa-1862-100-11657l', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934a-10-new-york-b42488184', kind: 'banknote', country: 'US' },
  { id: 'co-1992-5000-pesos-oro-46772124', kind: 'banknote', country: 'CO' },
  { id: 'nl-1790-duit-voc-utrecht-8703937-175', kind: 'coin', country: 'NL' },
  { id: 'co-1902-50-centavos-santander', kind: 'coin', country: 'CO' },
  { id: 'co-1902-20-centavos-santander', kind: 'coin', country: 'CO' },
  { id: 'co-1902-10-centavos-santander', kind: 'coin', country: 'CO' },
  { id: 'co-1821-8-reales-bogota-ba-jf', kind: 'coin', country: 'CO' },
  { id: 'co-1801-8-escudos-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'us-2-50-dolares-1912-indian-head', kind: 'coin', country: 'US' },
  { id: 'us-2-50-dolares-1878-liberty-head', kind: 'coin', country: 'US' },
  { id: 'us-1908-2-50-dolares-cabeza-de-indio', kind: 'coin', country: 'US' },
  { id: 'pr-1895-20-centavos-pgv', kind: 'coin', country: 'PR' },
  { id: 'pr-10-centavos-alfonso-xiii-pgv', kind: 'coin', country: 'PR' },
  { id: 'co-1806-1-escudo-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'co-1808-1-escudo-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'co-1826-1-peso-bogota-jf', kind: 'coin', country: 'CO' },
  { id: 'es-nd-2-escudos-sevilla-felipe-ii-sd', kind: 'coin', country: 'ES' },
  { id: 'co-1791-2-escudos-popayan-p-sf', kind: 'coin', country: 'CO' },
  { id: 'us-usn-1928-1-a01772521a', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1935a-yellow-seal-b52497547c', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1928-h86110669a', kind: 'banknote', country: 'US' },
  { id: 'us-frn-1934a-hawaii-5-l68013147a', kind: 'banknote', country: 'US' },
  { id: 'us-1884-s-1-dolar-morgan', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1883-cc', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1885-cc', kind: 'coin', country: 'US' },
  { id: 'co-1916-50-centavos-km193-1', kind: 'coin', country: 'CO' },
  { id: 'lr-1997-20-dollars-dragon-hong-kong', kind: 'coin', country: 'LR' },
  { id: 'co-1977-500-pesos-oro-038064123', kind: 'banknote', country: 'CO' },
  { id: 'us-medalla-1836-primera-acunacion-vapor', kind: 'coin', country: 'US' },
  { id: 'us-sc-1935a-v94411136b', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1935a-yellow-seal-c78095129c', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1935a-s-experimental-s74796042c', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1935c-star-25885207b', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1935a-r-experimental-s71208111c', kind: 'banknote', country: 'US' },
  { id: 'us-1-dolar-morgan-1893', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-aguila-plata-1988', kind: 'coin', country: 'US' },
  { id: 'co-1800-1-escudo-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'co-1795-1-escudo-bogota-nr-jj', kind: 'coin', country: 'CO' },
  { id: 'co-1795-1-escudo-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'us-1-dolar-oro-1856-cabeza-grande', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1878-cc', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1893-cc', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1883', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1891-cc', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1887-s', kind: 'coin', country: 'US' },
  { id: 'us-1-dolar-morgan-1893-s', kind: 'coin', country: 'US' },
  { id: 'co-1811-1-escudo-bogota-nr-jf', kind: 'coin', country: 'CO' },
  { id: 'co-1802-1-escudo-bogota-nr-jj', kind: 'coin', country: 'CO' },
  { id: 'co-nd-2-escudos-bogota-felipe-v', kind: 'coin', country: 'CO' },
  { id: 'co-1820-1-escudo-bogota-nr-jf', kind: 'coin', country: 'CO' },
  { id: 'co-1901-10-manzano-farming', kind: 'coin', country: 'CO' },
  { id: 'us-ri-298-20s-1786-6229', kind: 'banknote', country: 'US' },
  { id: 'us-csa-1864-10-83148', kind: 'banknote', country: 'US' },
  { id: 'co-1855-una-mitad-am-de-la-cuadra', kind: 'coin', country: 'CO' },
  { id: 'co-1940-1-peso-oro-35555693', kind: 'banknote', country: 'CO' },
  { id: 'us-ct-231-20s-1780-8495', kind: 'banknote', country: 'US' },
  { id: 'co-1980-5-pesos-oro-00011943', kind: 'banknote', country: 'CO' },
  { id: 'co-1976-2-pesos-oro-00194674', kind: 'banknote', country: 'CO' },
  { id: 'co-1977-5-pesos-oro-00120856', kind: 'banknote', country: 'CO' },
  { id: 'co-2010-1000-pesos-42222224', kind: 'banknote', country: 'CO' },
  { id: 'co-2009-2000-pesos-70200207', kind: 'banknote', country: 'CO' },
  { id: 'co-2009-1000-pesos-78400487', kind: 'banknote', country: 'CO' },
  { id: 'pr-tesoreria-nacional-25-pesos-1813', kind: 'banknote', country: 'PR' },
  { id: 'us-frn-1934a-hawaii-20-l85934593a', kind: 'banknote', country: 'US' },
  { id: 'pr-nd-cuarto-almud-vega-redonda', kind: 'coin', country: 'PR' },
  { id: 'pr-nd-medio-almud-vega-redonda', kind: 'coin', country: 'PR' },
  { id: 'pr-nd-un-almud-vega-redonda', kind: 'coin', country: 'PR' },
  { id: 'pr-nd-dos-almudes-vega-redonda', kind: 'coin', country: 'PR' },
  { id: 'pr-40-centavos-1896-pgv', kind: 'coin', country: 'PR' },
  { id: 'us-prusmack-educational-1-dolar-1896-12-250', kind: 'banknote', country: 'US' },
  { id: 'co-1980-10-pesos-oro-00000100', kind: 'banknote', country: 'CO' },
  { id: 'us-frn-1934a-hawaii-5-l69086875a', kind: 'banknote', country: 'US' },
  { id: 'pr-1-peso-1895-pgv', kind: 'coin', country: 'PR' },
  { id: 'us-usn-1963-5-a26583630a', kind: 'banknote', country: 'US' },
  { id: 'us-usn-1963-5-star-02955091a', kind: 'banknote', country: 'US' },
  { id: 'us-frn-2003-2-minneapolis-i00011690', kind: 'banknote', country: 'US' },
  { id: 'us-10-centavos-fraccional-1874', kind: 'banknote', country: 'US' },
  { id: 'us-50-centavos-fraccionarios-1875', kind: 'banknote', country: 'US' },
  { id: 'us-15-centavos-fraccional-1869', kind: 'banknote', country: 'US' },
  { id: 'fj-2018-1-dollar-coca-cola-4417680-048', kind: 'coin', country: 'FJ' },
  { id: 'co-1797-1-escudo-popayan-p-jf', kind: 'coin', country: 'CO' },
  { id: 'ec-1983-10-sucres-specimen-063', kind: 'banknote', country: 'EC' },
  { id: 'mx-1970-1-peso-k000825', kind: 'banknote', country: 'MX' },
  { id: 'us-nj-178-6s-1776-11338', kind: 'banknote', country: 'US' },
  { id: 'us-sc-1934a-yellow-seal-star-01160539a', kind: 'banknote', country: 'US' },
  { id: 'co-1901-5-centavos-lazareto', kind: 'coin', country: 'CO' },
  { id: 'co-1901-10-centavos-lazareto', kind: 'coin', country: 'CO' },
];

/** Newly added catalog records (fichas), independent of piece counts. */
export const catalogAdditions: CatalogEntry[] = [
  { id: 'ph-victory-66-1-peso-p94a' },
  { id: 'ph-victory-66-2-pesos-p95a' },
  { id: 'ph-victory-66-5-pesos-p96a' },
  { id: 'ph-victory-66-20-pesos-p98a' },
  { id: 'ph-1916-5-pesos-p46b' },
  { id: 'co-1820-santa-marta-1-4-real-km-b4' },
  { id: 'nl-1761-ducat-utrecht-km7-4' },
  { id: 'cn-2000-100-yuan-p902' },
  { id: 'us-mpc-641-10-m63' },
  { id: 'us-mpc-661-5-m69' },
  { id: 'us-mpc-681-1-m79' },
  { id: 'us-mpc-692-20-m98' },
  { id: 'us-frn-1934-10-chicago-fr2004g' },
  { id: 'us-frn-1934a-10-chicago-fr2006g' },
  { id: 'us-frn-1934a-10-cleveland-fr2006d' },
  { id: 'us-frn-1934d-10-richmond-fr2009e' },
  { id: 'us-frn-1934a-500-new-york-fr2202b' },
  { id: 'us-frn-1934a-1000-new-york-fr2212b' },
  { id: 'us-frn-2006-1-dallas-fr1933k' },
  { id: 'us-giori-lincoln-memorial-test' },
  { id: 'us-baraboo-1933-5c-shafer-wi100' },
  { id: 'us-renci-pele-the-beautiful-game-5-200' },
  { id: 'us-renci-messi-you-have-to-fight-to-reach-your-dream-2-222' },
  { id: 'us-renci-warhol-basquiat-life-is-beautiful' },
  { id: 'us-renci-trump-never-surrender' },
  { id: 'us-renci-life-is-beautiful-life-spray-5-200' },
  { id: 'us-sc-1957b-fr1621' },
  { id: 'us-cc-91-1779-5' },
  { id: 'us-nj-350-1-new-brunswick-g16a' },
  { id: 'us-ct-265-g52b' },
  { id: 'us-la-105-g46a' },
  { id: 'us-csa-1864-20-t67-p69' },
  { id: 'us-csa-1864-5-t69-p67' },
  { id: 'us-csa-1862-100-t40-p44' },
  { id: 'us-2026-1-dollar-trump-pl-116-330' },
  { id: 'co-1883-rio-hacha-5-pesos-s819p' },
  { id: 'co-1881-banco-hipotecario-5-pesos-s511p' },
  { id: 'co-1901-1-peso-tolima-cod1242' },
  { id: 'co-1943-10-pesos-oro-p389b' },
  { id: 'co-1960-5-pesos-oro-p405s' },
  { id: 'co-1979-5-pesos-oro-p406f-h156' },
  { id: 'co-1980-5-pesos-oro-p406f-b949p' },
  { id: 'co-1945-1-peso-oro-p380d' },
  { id: 'co-1953-medio-peso-oro-p345b' },
  { id: 'co-1954-1-peso-oro-p380g' },
  { id: 'co-1959-1-peso-oro-p398' },
  { id: 'co-1973-1-peso-oro-p404e' },
  { id: 'co-1974-1-peso-oro-p404e' },
  { id: 'co-1944-2-pesos-oro-p390b' },
  { id: 'co-1955-2-pesos-oro-p390d' },
  { id: 'co-1977-2-pesos-oro-p413b' },
  { id: 'co-1976-10-pesos-oro-p407f-b950kr' },
  { id: 'co-1979-10-pesos-oro-p407g' },
  { id: 'co-1979-1000-pesos-oro-p421a' },
  { id: 'co-1983-2000-pesos-oro-p430as' },
  { id: 'co-1994-10000-pesos-p437a-b980az' },
  { id: 'co-2008-2000-pesos-p457' },
  { id: 'co-2017-20000-pesos-p461-nf20-6' },
  { id: 'co-2015-2000-pesos-p458a-nf2-1' },
  { id: 'co-2008-1000-pesos-error-p456' },
  { id: 'co-2011-1000-pesos-error-p456n' },
  { id: 'co-2008-50000-pesos-error-p455l' },
  { id: 'co-2015-50000-pesos-error-p462a' },
  { id: 'co-men-tiquete-estudiantil-15c-verde' },
  { id: 'co-men-tiquete-estudiantil-15c-rojo' },
  { id: 'gb-2016-5-pounds-p394-b203a' },
  { id: 'ca-2013-5-dollars-p106b-bc69' },
  { id: 'my-2012-5-ringgit-p52a-b149a' },
  { id: 'pr-1895-1-peso-p7b' },
  { id: 'pr-1869-junta-central-recibo' },
  { id: 'pr-1869-junta-1-peso-p61' },
  { id: 'us-frn-2003-2-st-louis-h00010418' },
  { id: 'co-1984-50-pesos-oro-p425a' },
  { id: 'co-1974-50-pesos-oro-p414a-b953b' },
  { id: 'co-2000-1000-pesos-error-p450' },
  { id: 'co-1983-20-pesos-oro-p409d' },
  { id: 'co-1980-100-pesos-oro-p418s' },
  { id: 'co-1980-100-pesos-oro-p418b-b958a' },
  { id: 'co-1993-5000-pesos-oro-p436a-b974c' },
  { id: 'co-2010-5000-pesos-error-p452l' },
  { id: 'us-usn-1917-2-p188-fr60' },
  { id: 'us-pa-166-1773-5s' },
  { id: 'us-pa-165-1773-2s6d' },
  { id: 'co-1989-200-pesos-oro-p429ds' },
  { id: 'ec-1901-1-sucre-s151c' },
  { id: 'ec-1993-100-sucres-p123ab' },
  { id: 'us-1837-ht-34-low-20' },
  { id: 'co-1810-1-real-bogota-km68-1' },
  { id: 'es-1757-half-escudo-km378' },
  { id: 'co-1801-1-escudo-popayan-km56-2' },
  { id: 'us-sc-1928a-fr1601' },
  { id: 'us-mpc-481-5-m22a' },
  { id: 'us-sc-1935a-hawaii-fr2300' },
  { id: 'us-frn-1934a-hawaii-fr2305' },
  { id: 'us-frn-1934a-10-philadelphia-fr2006c' },
  { id: 'us-frn-1934c-10-kansas-city-fr2008j' },
  { id: 'co-1921-2-centavos-lazareto-km-l10' },
  { id: 'us-c1835-ht-181-low-300' },
  { id: 'co-dln-bono-reconquista-10-pesos-serie-c' },
  { id: 'us-sc-1896-fr224' },
  { id: 'us-sc-1896-fr247' },
  { id: 'us-sc-1896-fr270' },
  { id: 'us-usn-1917-1-p187-fr39' },
  { id: 'us-1834-ht-10a-low-9b' },
  { id: 'co-2-reales-cartagena-1812-1814' },
  { id: 'us-frn-1934a-hawaii-fr2303' },
  { id: 'us-usn-1907-5-fr91' },
  { id: 'us-1841-ht-16-low-58' },
  { id: 'co-1921-50-centavos-lazareto' },
  { id: 'us-gc-1922-10-fr1173' },
  { id: 'us-csa-1862-100-t41-p45' },
  { id: 'us-frn-1934a-10-new-york-fr2006b' },
  { id: 'co-1992-5000-pesos-oro-p436a-b974b' },
  { id: 'nl-1790-1-duit-voc-km111' },
  { id: 'co-1902-50-centavos-santander-km-a3' },
  { id: 'co-1902-20-centavos-santander-km-a2' },
  { id: 'co-1902-10-centavos-santander-km-a1' },
  { id: 'co-1821-8-reales-bogota-km-c6' },
  { id: 'co-1801-8-escudos-popayan-km62-2' },
  { id: 'us-1912-quarter-eagle-km128' },
  { id: 'us-1878-quarter-eagle-pcgs7828' },
  { id: 'us-1856-gold-dollar-km86' },
  { id: 'us-1908-2-50-km128' },
  { id: 'pr-1895-20-centavos-km22' },
  { id: 'pr-10-centavos-cf-km21' },
  { id: 'co-1806-1-escudo-popayan-km56-2' },
  { id: 'co-1808-1-escudo-popayan-km56-2' },
  { id: 'co-1826-1-peso-bogota-km84' },
  { id: 'es-nd-2-escudos-sevilla-cal828' },
  { id: 'co-1791-2-escudos-popayan-km51-2' },
  { id: 'us-usn-1928-1-p377-fr1500' },
  { id: 'us-sc-1935a-yellow-seal-fr2306' },
  { id: 'us-sc-1928-fr1600' },
  { id: 'us-frn-1934a-hawaii-fr2302' },
  { id: 'us-1884-s-morgan-pcgs7156' },
  { id: 'us-1883-cc-morgan-km110' },
  { id: 'us-1885-cc-morgan-km110' },
  { id: 'co-1916-50-centavos-km193-1' },
  { id: 'lr-1997-20-dollars-hong-kong-handover' },
  { id: 'co-1977-500-pesos-oro-p420a' },
  { id: 'us-1836-medalla-j-mt-21' },
  { id: 'us-sc-1935a-fr1608' },
  { id: 'us-sc-1935a-yellow-seal-fr2306-c78095129c' },
  { id: 'us-sc-1935a-s-experimental-fr1610' },
  { id: 'us-sc-1935c-fr1612-star' },
  { id: 'us-sc-1935a-r-experimental-fr1609' },
  { id: 'us-1893-morgan-km110' },
  { id: 'us-1988-silver-eagle-km273' },
  { id: 'co-1800-1-escudo-popayan-km56-2' },
  { id: 'co-1795-1-escudo-bogota-km56-1' },
  { id: 'co-1795-1-escudo-popayan-km56-2' },
  { id: 'us-1878-cc-morgan-pcgs72833930' },
  { id: 'us-1893-cc-morgan-km110' },
  { id: 'us-1883-morgan-km110' },
  { id: 'us-1891-cc-morgan-km110' },
  { id: 'us-1887-s-morgan-km110' },
  { id: 'us-1893-s-morgan-km110' },
  { id: 'co-1811-1-escudo-bogota-km64-1' },
  { id: 'co-1802-1-escudo-bogota-km56-1' },
  { id: 'co-nd-2-escudos-bogota-km17' },
  { id: 'co-1820-1-escudo-bogota-km64-1' },
  { id: 'co-1901-10-manzano-farming' },
  { id: 'us-ri-298-1786-20s' },
  { id: 'us-csa-1864-10-t68-p68' },
  { id: 'co-1855-una-mitad-am-de-la-cuadra' },
  { id: 'co-1940-1-peso-oro-p380b' },
  { id: 'us-ct-231-1780-20s' },
  { id: 'co-1980-5-pesos-oro-p406f-h158' },
  { id: 'co-1976-2-pesos-oro-p413b' },
  { id: 'co-1977-5-pesos-oro-p406e-h150' },
  { id: 'co-2010-1000-pesos-p456m' },
  { id: 'co-2009-2000-pesos-p457k' },
  { id: 'co-2009-1000-pesos-p456l' },
  { id: 'pr-1813-25-pesos-b113a' },
  { id: 'pr-nd-cuarto-almud-vega-redonda' },
  { id: 'pr-nd-medio-almud-vega-redonda' },
  { id: 'pr-nd-un-almud-vega-redonda' },
  { id: 'pr-nd-dos-almudes-vega-redonda' },
  { id: 'pr-40-centavos-1896-pgv' },
  { id: 'us-prusmack-educational-1-dolar-1896-12-250' },
  { id: 'co-1980-10-pesos-oro-p407h' },
  { id: 'pr-1895-1-peso-km24' },
  { id: 'us-usn-1963-5-p383-fr1536' },
  { id: 'us-usn-1963-5-fr1536-star' },
  { id: 'us-frn-2003-2-minneapolis-i00011690' },
  { id: 'us-10-centavos-fraccional-1874' },
  { id: 'us-50-centavos-fraccionarios-1875' },
  { id: 'us-15-centavos-fraccional-1869' },
  { id: 'fj-2018-1-dollar-coca-cola-km705' },
  { id: 'co-1797-1-escudo-popayan-km56-2' },
  { id: 'ec-1983-10-sucres-p114bs' },
  { id: 'mx-1970-1-peso-p59l' },
  { id: 'us-nj-178-1776-6s' },
  { id: 'us-sc-1934a-yellow-seal-fr2309-star' },
  { id: 'co-1901-5-centavos-lazareto-km-l2' },
  { id: 'co-1901-10-centavos-lazareto-km-l3' },
];

export type CollectionStats = {
  banknotes: number;
  coins: number;
  countries: number;
  fichas: number;
  catalog: number;
  pages: number;
};

function normalizeCountry(code: string): string {
  return code.trim().toUpperCase();
}

export function collectionStats(pageCount: number = BASELINE.pages): CollectionStats {
  let extraBanknotes = 0;
  let extraCoins = 0;
  const newCountries = new Set<string>();

  for (const piece of additions) {
    if (piece.kind === 'banknote') extraBanknotes += 1;
    else if (piece.kind === 'coin') extraCoins += 1;

    const country = normalizeCountry(piece.country);
    if (country && !baselineCountrySet.has(country)) {
      newCountries.add(country);
    }
  }

  const fichas = BASELINE.fichas + catalogAdditions.length;
  const banknotes = BASELINE.banknotes + extraBanknotes;
  const coins = BASELINE.coins + extraCoins;

  return {
    banknotes,
    coins,
    countries: BASELINE.countries + newCountries.size,
    fichas,
    // Catalog entries surface every physical holding: banknotes + coins.
    catalog: banknotes + coins,
    pages: pageCount,
  };
}
