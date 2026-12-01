import { GA_MEASUREMENT_ID } from './analytics';
import {
  CONSENT_STORAGE_KEY,
  GPC_ACK_STORAGE_KEY,
  LEGACY_CONSENT_STORAGE_KEY,
  type ConsentRecord,
  consentModeState,
  expireGaCookieWrites,
  gpcSignaled,
  makeChoice,
  parseConsent,
  layerBeforePreferences,
  resolveConsent,
  serializeConsent,
  shouldLoadAdvertisingEmbed,
  shouldLoadGoogleTag,
  shouldLoadRum,
} from './consent';

type Gtag = (...args: unknown[]) => void;

function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode */
  }
}

function storageRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* private mode */
  }
}

function sessionGet(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function sessionSet(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* private mode */
  }
}

function gtag(): Gtag | null {
  const fn = (window as Window & { gtag?: Gtag }).gtag;
  return typeof fn === 'function' ? fn : null;
}

export function applyConsentMode(choice: { analytics: boolean; advertising: boolean }): void {
  const fn = gtag();
  if (!fn) return;
  fn('consent', 'update', consentModeState(choice));
  fn('set', 'ads_data_redaction', !choice.advertising);
}

export function deleteGaCookies(): void {
  const writes = expireGaCookieWrites(document.cookie, location.hostname, location.protocol === 'https:');
  for (const write of writes) document.cookie = write;
}

function loadGoogleTag(): void {
  if (document.querySelector('script[data-ga-loader]')) return;
  const fn = gtag();
  if (!fn) return;
  fn('js', new Date());
  fn('config', GA_MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.dataset.gaLoader = '1';
  document.head.appendChild(script);
}

function loadRum(): void {
  if (document.querySelector('script[data-rum-loader]')) return;
  const script = document.createElement('script');
  script.src = '/web-vitals-rum.js';
  script.defer = true;
  script.dataset.rumLoader = '1';
  document.head.appendChild(script);
}

function publish(choice: ConsentRecord): void {
  document.dispatchEvent(new CustomEvent('notofilia-consent', { detail: choice }));
}

function applyChoice(choice: ConsentRecord): void {
  applyConsentMode(choice);
  if (shouldLoadGoogleTag(choice)) loadGoogleTag();
  if (shouldLoadRum(choice)) loadRum();
  if (!choice.analytics) deleteGaCookies();
  publish(choice);
}

function writeChoice(choice: ConsentRecord): void {
  storageSet(CONSENT_STORAGE_KEY, serializeConsent(choice));
  storageRemove(LEGACY_CONSENT_STORAGE_KEY);
}

async function logChoice(choice: ConsentRecord): Promise<boolean> {
  try {
    const language = document.documentElement.lang === 'en' ? 'en' : 'es';
    const response = await fetch('/api/consent', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      credentials: 'same-origin',
      keepalive: true,
      body: JSON.stringify({
        visitorId: choice.vid,
        analytics: choice.analytics,
        advertising: choice.advertising,
        version: choice.v,
        language,
        source: choice.source,
      }),
    });
    return response.ok || response.status === 204;
  } catch {
    return false;
  }
}

function nonEssentialLoaded(): boolean {
  return Boolean(document.querySelector('script[data-ga-loader], script[data-rum-loader]'));
}

export function bootConsent(): void {
  const root = document.getElementById('cookie-consent-banner');
  if (!root || root.dataset.booted === '1') return;
  root.dataset.booted = '1';

  const first = root.querySelector<HTMLElement>('[data-consent-first]');
  const prefs = root.querySelector<HTMLElement>('[data-consent-prefs-panel]');
  const gpcNote = root.querySelector<HTMLElement>('[data-consent-gpc]');
  const analyticsBox = root.querySelector<HTMLInputElement>('[data-consent-analytics]');
  const advertisingBox = root.querySelector<HTMLInputElement>('[data-consent-advertising]');
  const prefsTitle = root.querySelector<HTMLElement>('#cookie-prefs-title');
  let opener: HTMLElement | null = null;
  let layerBeforePrefs: 'banner' | 'gpc' | 'quiet' = 'banner';
  let current: ConsentRecord | null = null;

  function show(which: 'banner' | 'gpc' | 'prefs' | 'quiet', focus = false): void {
    const open = which !== 'quiet';
    root.hidden = !open;
    if (first) first.hidden = which !== 'banner';
    if (prefs) prefs.hidden = which !== 'prefs';
    if (gpcNote) gpcNote.hidden = which !== 'gpc';
    root.querySelectorAll('[data-consent-open-prefs]').forEach((button) => {
      button.setAttribute('aria-expanded', which === 'prefs' ? 'true' : 'false');
    });
    if (!focus) return;
    if (which === 'prefs') prefsTitle?.focus();
    else if (which === 'banner' || which === 'gpc') root.focus();
    else if (opener && document.contains(opener)) opener.focus();
    else document.getElementById('main-content')?.focus();
  }

  function reflectToggles(choice: ConsentRecord | null): void {
    if (analyticsBox) analyticsBox.checked = choice?.analytics === true;
    if (advertisingBox) advertisingBox.checked = choice?.advertising === true;
  }

  async function commit(choice: ConsentRecord, reloadIfTagLoaded: boolean): Promise<void> {
    const previous = current;
    current = choice;
    writeChoice(choice);
    applyChoice(choice);
    const ok = await logChoice(choice);
    if (ok && current === choice) {
      const logged = { ...choice, logged: true };
      current = logged;
      writeChoice(logged);
    }
    const turnedAnalyticsOff = previous?.analytics === true && !choice.analytics;
    if (reloadIfTagLoaded && turnedAnalyticsOff && nonEssentialLoaded()) {
      location.reload();
      return;
    }
    if (!choice.analytics) deleteGaCookies();
  }

  function openPreferences(from: HTMLElement | null): void {
    opener = from;
    layerBeforePrefs = layerBeforePreferences({
      rootHidden: root.hidden,
      prefsHidden: prefs?.hidden !== false,
      gpcHidden: gpcNote?.hidden !== false,
      current: layerBeforePrefs,
    });
    reflectToggles(current);
    show('prefs', true);
  }

  const gpc = gpcSignaled(
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl,
    document.documentElement.dataset.gpc,
  );
  const resolved = resolveConsent(storageGet(CONSENT_STORAGE_KEY), gpc);
  current = resolved.choice;
  storageRemove(LEGACY_CONSENT_STORAGE_KEY);
  if (resolved.ui === 'gpc' && resolved.choice) {
    const already = parseConsent(storageGet(CONSENT_STORAGE_KEY));
    if (!already || already.vid !== resolved.choice.vid) writeChoice(resolved.choice);
  }

  if (resolved.choice) {
    applyChoice(resolved.choice);
    if (!resolved.choice.logged) {
      const pending = resolved.choice;
      void logChoice(pending).then((ok) => {
        if (!ok || !current || current.t !== pending.t || current.vid !== pending.vid) return;
        const logged = { ...current, logged: true };
        current = logged;
        writeChoice(logged);
      });
    }
  } else {
    deleteGaCookies();
  }

  if (resolved.ui === 'banner') show('banner');
  else if (resolved.ui === 'gpc' && sessionGet(GPC_ACK_STORAGE_KEY) !== '1') show('gpc');
  else show('quiet');

  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest('button');
    if (!button || !root.contains(button)) return;

    if (button.hasAttribute('data-consent-accept')) {
      const choice = makeChoice({
        analytics: true,
        advertising: true,
        source: 'banner',
        vid: current?.vid,
      });
      void commit(choice, false);
      show('quiet', true);
      return;
    }
    if (button.hasAttribute('data-consent-reject')) {
      const choice = makeChoice({
        analytics: false,
        advertising: false,
        source: 'banner',
        vid: current?.vid,
      });
      void commit(choice, true);
      show('quiet', true);
      return;
    }
    if (button.hasAttribute('data-consent-open-prefs')) {
      openPreferences(button);
      return;
    }
    if (button.hasAttribute('data-consent-back')) {
      show(layerBeforePrefs, true);
      return;
    }
    if (button.hasAttribute('data-consent-save')) {
      const choice = makeChoice({
        analytics: analyticsBox?.checked === true,
        advertising: advertisingBox?.checked === true,
        source: 'banner',
        vid: current?.vid,
      });
      void commit(choice, true);
      show('quiet', true);
      return;
    }
    if (button.hasAttribute('data-consent-gpc-hide')) {
      sessionSet(GPC_ACK_STORAGE_KEY, '1');
      show('quiet', true);
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLElement>('[data-cookie-settings]');
    if (!button) return;
    event.preventDefault();
    openPreferences(button);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || prefs?.hidden !== false) return;
    event.preventDefault();
    root.querySelector<HTMLElement>('[data-consent-back]')?.click();
  });

  // Keep the parsed record available for the advertising embed on this page.
  if (current && shouldLoadAdvertisingEmbed(current)) publish(current);
}

export function readAdvertisingGranted(): boolean {
  const record = parseConsent(storageGet(CONSENT_STORAGE_KEY));
  return record?.advertising === true;
}
