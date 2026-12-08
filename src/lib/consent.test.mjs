import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import {
  CONSENT_CONFIG_VERSION,
  CONSENT_MAX_AGE_MS,
  consentModeState,
  expireGaCookieWrites,
  gaCookieNames,
  gpcSignaled,
  makeChoice,
  layerBeforePreferences,
  parseConsent,
  resolveConsent,
  shouldLoadAdvertisingEmbed,
  shouldLoadGoogleTag,
  shouldLoadRum,
} from './consent.ts';

const NOW = Date.parse('2026-12-01T12:00:00Z');
const VID = '11111111-1111-4111-8111-111111111111';

function raw(overrides = {}) {
  return JSON.stringify({
    v: CONSENT_CONFIG_VERSION,
    t: NOW - 1000,
    analytics: false,
    advertising: false,
    source: 'banner',
    vid: VID,
    logged: true,
    ...overrides,
  });
}

describe('consent record', () => {
  it('ignores the legacy granted string, a bad version, and a record older than 12 months', () => {
    assert.equal(parseConsent('granted', NOW), null);
    assert.equal(parseConsent(raw({ v: CONSENT_CONFIG_VERSION + 1 }), NOW), null);
    assert.equal(parseConsent(raw({ t: NOW - CONSENT_MAX_AGE_MS }), NOW), null);
    assert.equal(parseConsent(raw({ t: NOW - CONSENT_MAX_AGE_MS + 1000 }), NOW)?.source, 'banner');
  });

  it('lets an explicit choice win over Global Privacy Control', () => {
    const explicit = resolveConsent(raw({ analytics: true, advertising: false }), true, NOW);
    assert.equal(explicit.ui, 'quiet');
    assert.equal(explicit.choice?.analytics, true);
    assert.equal(explicit.choice?.advertising, false);
    assert.equal(explicit.choice?.source, 'banner');
  });

  it('treats GPC as a reject when there is no explicit choice', () => {
    const signaled = resolveConsent(null, true, NOW);
    assert.equal(signaled.ui, 'gpc');
    assert.equal(signaled.choice?.analytics, false);
    assert.equal(signaled.choice?.advertising, false);
    assert.equal(signaled.choice?.source, 'gpc');
    assert.equal(gpcSignaled(true, null), true);
    assert.equal(gpcSignaled(false, '1'), true);
    assert.equal(gpcSignaled(false, null), false);
  });

  it('keeps the layer under preferences when settings are opened again', () => {
    assert.equal(
      layerBeforePreferences({ rootHidden: true, prefsHidden: true, gpcHidden: true, current: 'banner' }),
      'quiet',
    );
    assert.equal(
      layerBeforePreferences({ rootHidden: false, prefsHidden: true, gpcHidden: true, current: 'quiet' }),
      'banner',
    );
    assert.equal(
      layerBeforePreferences({ rootHidden: false, prefsHidden: true, gpcHidden: false, current: 'banner' }),
      'gpc',
    );
    assert.equal(
      layerBeforePreferences({ rootHidden: false, prefsHidden: false, gpcHidden: true, current: 'quiet' }),
      'quiet',
    );
  });

  it('shows the banner when nothing is stored and GPC is off', () => {
    const fresh = resolveConsent(null, false, NOW);
    assert.equal(fresh.ui, 'banner');
    assert.equal(fresh.choice, null);
  });

  it('maps analytics and advertising onto separate consent-mode signals', () => {
    assert.deepEqual(consentModeState({ analytics: true, advertising: false }), {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    assert.deepEqual(consentModeState({ analytics: false, advertising: true }), {
      analytics_storage: 'denied',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });
    assert.equal(shouldLoadGoogleTag({ analytics: false }), false);
    assert.equal(shouldLoadGoogleTag({ analytics: true }), true);
    assert.equal(shouldLoadRum({ analytics: true }), true);
    assert.equal(shouldLoadRum({ analytics: false }), false);
    assert.equal(shouldLoadAdvertisingEmbed({ advertising: false }), false);
    assert.equal(shouldLoadAdvertisingEmbed({ advertising: true }), true);
  });

  it('names the Google Analytics cookies that withdrawal deletes', () => {
    assert.deepEqual(gaCookieNames('_ga=1; _ga_M5T95FWH2Z=1; theme=dark; _gid=1'), ['_ga', '_ga_M5T95FWH2Z', '_gid']);
    const writes = expireGaCookieWrites('_ga=1', 'notofilia.com', true);
    assert.ok(writes.some((line) => line.startsWith('_ga=;') && line.includes('domain=.notofilia.com')));
  });

  it('keeps a new choice on version 1 with a fresh visitor id', () => {
    const choice = makeChoice({ analytics: false, advertising: false, source: 'banner', now: NOW });
    assert.equal(choice.v, 1);
    assert.equal(choice.t, NOW);
    assert.match(choice.vid, /^[0-9a-f-]{36}$/i);
  });
});

describe('consent markup', () => {
  it('does not load Google or Web Vitals before a choice, and keeps the two actions equal', () => {
    const analytics = readFileSync(new URL('../scripts/gtag-consent-default.ts', import.meta.url), 'utf8');
    const analyticsComponent = readFileSync(new URL('../components/Analytics.astro', import.meta.url), 'utf8');
    const layout = readFileSync(new URL('../layouts/Layout.astro', import.meta.url), 'utf8');
    const banner = readFileSync(new URL('../components/CookieConsentBanner.astro', import.meta.url), 'utf8');
    const footer = readFileSync(new URL('../components/Footer.astro', import.meta.url), 'utf8');
    assert.match(analytics, /analytics_storage: 'denied'/);
    assert.match(analytics, /ad_storage: 'denied'/);
    assert.match(analytics, /ad_user_data: 'denied'/);
    assert.match(analytics, /ad_personalization: 'denied'/);
    assert.doesNotMatch(analytics, /googletagmanager\.com/);
    assert.doesNotMatch(analyticsComponent, /is:inline/);
    assert.match(analyticsComponent, /gtag-consent-default/);
    assert.doesNotMatch(layout, /web-vitals-rum\.js/);
    assert.doesNotMatch(banner, /data-consent-analytics[^>]*\bchecked\b/);
    assert.doesNotMatch(banner, /data-consent-advertising[^>]*\bchecked\b/);
    assert.match(banner, /checked disabled/);
    assert.equal(banner.match(/data-consent-accept class=\{choiceClass\}/g)?.length, 2);
    assert.equal(banner.match(/data-consent-reject class=\{choiceClass\}/g)?.length, 2);
    assert.match(banner, /max-h-\[70vh\]/);
    assert.doesNotMatch(banner, /fixed inset-0/);
    assert.match(footer, /data-cookie-settings/);
    assert.match(footer, /t\.cookieSettings/);
  });
});
