/** Cookie choice for Notofilia. EU opt-in, applied to every visitor. */

export const CONSENT_STORAGE_KEY = 'notofilia-consent';
export const LEGACY_CONSENT_STORAGE_KEY = 'notofilia-analytics-consent';
export const GPC_ACK_STORAGE_KEY = 'notofilia-gpc-ack';

/** Bump this to show the banner again to everyone who already chose. */
export const CONSENT_CONFIG_VERSION = 1;

/** 12 months, counted as 365 days from the stored timestamp. */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const VISITOR_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ConsentSource = 'banner' | 'gpc';

export type ConsentRecord = {
  v: number;
  t: number;
  analytics: boolean;
  advertising: boolean;
  source: ConsentSource;
  vid: string;
  logged?: boolean;
};

export type ConsentUi = 'banner' | 'gpc' | 'quiet';

export function newVisitorId(): string {
  return crypto.randomUUID();
}

export function parseConsent(raw: string | null, now = Date.now()): ConsentRecord | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== 'object') return null;
  const row = data as Record<string, unknown>;
  if (row.v !== CONSENT_CONFIG_VERSION) return null;
  if (typeof row.t !== 'number' || !Number.isFinite(row.t)) return null;
  if (row.t > now + 24 * 60 * 60 * 1000) return null;
  if (now - row.t >= CONSENT_MAX_AGE_MS) return null;
  if (typeof row.analytics !== 'boolean' || typeof row.advertising !== 'boolean') return null;
  if (row.source !== 'banner' && row.source !== 'gpc') return null;
  if (typeof row.vid !== 'string' || !VISITOR_ID.test(row.vid)) return null;
  return {
    v: CONSENT_CONFIG_VERSION,
    t: row.t,
    analytics: row.analytics,
    advertising: row.advertising,
    source: row.source,
    vid: row.vid,
    logged: row.logged === true,
  };
}

export function serializeConsent(record: ConsentRecord): string {
  return JSON.stringify({
    v: record.v,
    t: record.t,
    analytics: record.analytics,
    advertising: record.advertising,
    source: record.source,
    vid: record.vid,
    logged: record.logged === true,
  });
}

export function makeChoice(
  input: {
    analytics: boolean;
    advertising: boolean;
    source: ConsentSource;
    vid?: string;
    now?: number;
    logged?: boolean;
  },
): ConsentRecord {
  const vid = input.vid && VISITOR_ID.test(input.vid) ? input.vid : newVisitorId();
  return {
    v: CONSENT_CONFIG_VERSION,
    t: input.now ?? Date.now(),
    analytics: input.analytics,
    advertising: input.advertising,
    source: input.source,
    vid,
    logged: input.logged === true,
  };
}

export function gpcSignaled(signal: boolean | undefined, dataGpc: string | null | undefined): boolean {
  return signal === true || dataGpc === '1';
}

/**
 * A stored banner choice of this version, still inside 12 months, wins over GPC.
 * GPC with no such choice is a reject. An expired or old-version record is ignored.
 */
export function resolveConsent(
  raw: string | null,
  gpc: boolean,
  now = Date.now(),
): { choice: ConsentRecord | null; ui: ConsentUi } {
  const stored = parseConsent(raw, now);
  if (stored?.source === 'banner') return { choice: stored, ui: 'quiet' };
  if (gpc) {
    const choice =
      stored?.source === 'gpc'
        ? stored
        : makeChoice({ analytics: false, advertising: false, source: 'gpc', now });
    return { choice, ui: 'gpc' };
  }
  return { choice: null, ui: 'banner' };
}

/**
 * Where Back and Escape return. A second click while preferences are already
 * open must keep the layer that was underneath, so a stored grant is not
 * replaced by the first-layer Reject button.
 */
export function layerBeforePreferences(input: {
  rootHidden: boolean;
  prefsHidden: boolean;
  gpcHidden: boolean;
  current: ConsentUi;
}): ConsentUi {
  if (!input.prefsHidden) return input.current;
  if (input.rootHidden) return 'quiet';
  if (!input.gpcHidden) return 'gpc';
  return 'banner';
}

export function consentModeState(choice: { analytics: boolean; advertising: boolean }): {
  analytics_storage: 'granted' | 'denied';
  ad_storage: 'granted' | 'denied';
  ad_user_data: 'granted' | 'denied';
  ad_personalization: 'granted' | 'denied';
} {
  const ads = choice.advertising ? 'granted' : 'denied';
  return {
    analytics_storage: choice.analytics ? 'granted' : 'denied',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  };
}

export function shouldLoadGoogleTag(choice: { analytics: boolean }): boolean {
  return choice.analytics === true;
}

export function shouldLoadRum(choice: { analytics: boolean }): boolean {
  return choice.analytics === true;
}

export function shouldLoadAdvertisingEmbed(choice: { advertising: boolean }): boolean {
  return choice.advertising === true;
}

/** Google Analytics cookies this site deletes when analytics is off. */
export function gaCookieNames(cookieString: string): string[] {
  if (!cookieString) return [];
  const names = new Set<string>();
  for (const part of cookieString.split(';')) {
    const name = part.split('=')[0]?.trim() ?? '';
    if (!name) continue;
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat' || name.startsWith('_gat_')) {
      names.add(name);
    }
  }
  return [...names];
}

export function cookieDomains(hostname: string): string[] {
  const domains = new Set<string>();
  if (!hostname) return [];
  domains.add(hostname);
  domains.add(`.${hostname}`);
  const parts = hostname.split('.').filter(Boolean);
  if (parts.length >= 2) domains.add(`.${parts.slice(-2).join('.')}`);
  return [...domains];
}

/** Set-Cookie style strings that expire GA cookies on this host. */
export function expireGaCookieWrites(cookieString: string, hostname: string, secure: boolean): string[] {
  const names = gaCookieNames(cookieString);
  const domains = cookieDomains(hostname);
  const expires = 'Thu, 01 Jan 1970 00:00:00 GMT';
  const writes: string[] = [];
  for (const name of names) {
    writes.push(`${name}=; expires=${expires}; path=/`);
    if (secure) writes.push(`${name}=; expires=${expires}; path=/; Secure`);
    for (const domain of domains) {
      writes.push(`${name}=; expires=${expires}; path=/; domain=${domain}`);
      if (secure) writes.push(`${name}=; expires=${expires}; path=/; domain=${domain}; Secure`);
    }
  }
  return writes;
}
