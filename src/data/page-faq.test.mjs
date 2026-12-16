import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { guideFaqs, localizeFaq, seriesFaqs } from './page-faq.ts';

describe('FAQ copy for guides and country pages', () => {
  it('covers featured guides with question-form bilingual answers', () => {
    const slugs = [
      'grados-deterioro-billete-colombiano',
      'errores-impresion-billete-50000-precio',
      'mejores-empresas-certificacion-monedas-billetes',
      'mylar-si-plastico-no-como-guardar-billetes',
      'tres-imprentas-misterio-pie-imprenta-billetes-colombianos',
      'como-empezar-coleccion-billetes',
    ];
    for (const slug of slugs) {
      const items = guideFaqs[slug];
      assert.ok(items?.length >= 3, slug);
      for (const item of localizeFaq(items, 'es')) {
        assert.match(item.question, /¿/);
        assert.ok(item.answer.length > 40);
      }
      for (const item of localizeFaq(items, 'en')) {
        assert.match(item.question, /\?$/);
        assert.ok(item.answer.length > 40);
      }
    }
  });

  it('covers Colombia, United States, Philippines, and China series pages', () => {
    for (const key of ['colombia', 'united-states', 'philippines', 'china', 'wwii-emergency']) {
      assert.ok(seriesFaqs[key].length >= 3, key);
    }
  });

  it('adds Philippines Victory type facts without inventing holdings', () => {
    const es = localizeFaq(seriesFaqs.philippines, 'es');
    const en = localizeFaq(seriesFaqs.philippines, 'en');
    const esText = es.map((item) => `${item.question} ${item.answer}`).join(' ');
    const enText = en.map((item) => `${item.question} ${item.answer}`).join(' ');
    assert.match(esText, /denominaciones de la Serie Victory/);
    assert.match(esText, /combinaciones de firmas/);
    assert.match(esText, /Mickey Mouse/);
    assert.match(enText, /Mickey Mouse/);
    assert.match(esText, /Pick 94 a 101/);
    assert.match(enText, /Pick 94 to 101/);
    assert.match(esText, /Osmeña–Guevara/);
    assert.match(enText, /Roxas–Guevara/);
    assert.match(esText, /no tienen ejemplar aquí/);
    const missingEs = es.find((item) => item.question.includes('denominaciones'))?.answer ?? '';
    const missingEn = en.find((item) => item.question.includes('missing'))?.answer ?? '';
    assert.match(missingEs, /^El 10 \(Washington, P#97\), el 50/);
    assert.match(missingEn, /^The 10-peso \(Washington, P#97\)/);
    assert.doesNotMatch(missingEs, /^Ocho certificados/);
  });
});
