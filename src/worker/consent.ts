import { readLimitedJson } from '../lib/read-json.ts';
import { json } from './comments.ts';

export const CONSENT_API_PATH = '/api/consent';

/** Writes allowed from one address inside one isolate, per minute. Not stored. */
export const CONSENT_ISOLATE_LIMIT = 8;
/** New rows allowed in the shared database, per minute, across every caller. */
export const CONSENT_MINUTE_LIMIT = 40;
/** Rows kept for one hashed visitor id. A real choice changes a handful of times. */
export const CONSENT_VISITOR_LIMIT = 20;
/** Hard stop so a flood cannot grow the shared comments database without bound. */
export const CONSENT_TABLE_LIMIT = 20_000;

const VISITOR_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const WINDOW_MS = 60_000;
const isolateHits = new Map<string, number[]>();

export type ConsentLogEnv = {
  COMMENTS_DB: D1Database;
  CONSENT_HASH_SALT?: string;
};

export async function hashVisitorId(id: string, salt = ''): Promise<string> {
  const data = new TextEncoder().encode(`notofilia|${salt}|${id}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function resetConsentRateForTests(): void {
  isolateHits.clear();
}

/** In-memory burst limit. The key is a hash, and the map is discarded with the isolate. */
export function allowIsolateConsent(key: string, now = Date.now()): boolean {
  const recent = (isolateHits.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  if (recent.length >= CONSENT_ISOLATE_LIMIT) {
    isolateHits.set(key, recent);
    return false;
  }
  recent.push(now);
  isolateHits.set(key, recent);
  return true;
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function handleConsentRequest(request: Request, env: ConsentLogEnv): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname.replace(/\/$/, '') !== CONSENT_API_PATH) {
    return json({ error: 'Not found' }, { status: 404 });
  }
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, { status: 405, headers: { allow: 'POST' } });
  }
  if (!sameOrigin(request)) {
    return json({ error: 'Origen no válido.' }, { status: 403 });
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return json({ error: 'Solicitud no válida.' }, { status: 415 });
  }

  const parsed = await readLimitedJson(request);
  if (!parsed.ok) {
    return json(
      { error: parsed.tooLarge ? 'Solicitud demasiado grande.' : 'Solicitud no válida.' },
      { status: parsed.tooLarge ? 413 : 400 },
    );
  }

  const body = parsed.value as Record<string, unknown>;
  const visitorId = typeof body.visitorId === 'string' ? body.visitorId.trim() : '';
  const analytics = body.analytics;
  const advertising = body.advertising;
  const version = body.version;
  const language = body.language;
  const source = body.source;

  if (!VISITOR_ID.test(visitorId)) return json({ error: 'Solicitud no válida.' }, { status: 400 });
  if (typeof analytics !== 'boolean' || typeof advertising !== 'boolean') {
    return json({ error: 'Solicitud no válida.' }, { status: 400 });
  }
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1 || version > 100) {
    return json({ error: 'Solicitud no válida.' }, { status: 400 });
  }
  if (language !== 'es' && language !== 'en') return json({ error: 'Solicitud no válida.' }, { status: 400 });
  if (source !== 'banner' && source !== 'gpc') return json({ error: 'Solicitud no válida.' }, { status: 400 });

  const address = request.headers.get('cf-connecting-ip') ?? '';
  const rateKey = await hashVisitorId(address || 'missing', `${env.CONSENT_HASH_SALT ?? ''}|rate`);
  if (!allowIsolateConsent(rateKey)) {
    return json({ error: 'Demasiadas solicitudes.' }, { status: 429, headers: { 'cache-control': 'no-store' } });
  }

  const visitorHash = await hashVisitorId(visitorId, env.CONSENT_HASH_SALT ?? '');
  const analyticsBit = analytics ? 1 : 0;
  const advertisingBit = advertising ? 1 : 0;

  try {
    const latest = await env.COMMENTS_DB.prepare(
      `
      SELECT analytics, advertising, config_version, language, source
      FROM consent_events
      WHERE visitor_hash = ?
      ORDER BY id DESC
      LIMIT 1
    `,
    )
      .bind(visitorHash)
      .first<{
        analytics: number;
        advertising: number;
        config_version: number;
        language: string;
        source: string;
      }>();
    if (
      latest &&
      Number(latest.analytics) === analyticsBit &&
      Number(latest.advertising) === advertisingBit &&
      Number(latest.config_version) === version &&
      latest.language === language &&
      latest.source === source
    ) {
      return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
    }

    const visitorCount = await env.COMMENTS_DB.prepare(
      `SELECT COUNT(*) AS n FROM consent_events WHERE visitor_hash = ?`,
    )
      .bind(visitorHash)
      .first<{ n: number }>();
    if (Number(visitorCount?.n ?? 0) >= CONSENT_VISITOR_LIMIT) {
      return json({ error: 'Demasiadas solicitudes.' }, { status: 429, headers: { 'cache-control': 'no-store' } });
    }

    const minuteCount = await env.COMMENTS_DB.prepare(
      `
      SELECT COUNT(*) AS n
      FROM consent_events
      WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 minute')
    `,
    )
      .bind()
      .first<{ n: number }>();
    if (Number(minuteCount?.n ?? 0) >= CONSENT_MINUTE_LIMIT) {
      return json({ error: 'Demasiadas solicitudes.' }, { status: 429, headers: { 'cache-control': 'no-store' } });
    }

    const newest = await env.COMMENTS_DB.prepare(
      `SELECT id FROM consent_events ORDER BY id DESC LIMIT 1`,
    )
      .bind()
      .first<{ id: number }>();
    if (Number(newest?.id ?? 0) >= CONSENT_TABLE_LIMIT) {
      return json({ error: 'Demasiadas solicitudes.' }, { status: 429, headers: { 'cache-control': 'no-store' } });
    }

    await env.COMMENTS_DB.prepare(
      `
      INSERT INTO consent_events (
        visitor_hash, necessary, analytics, advertising, config_version, language, source
      )
      VALUES (?, 1, ?, ?, ?, ?, ?)
    `,
    )
      .bind(visitorHash, analyticsBit, advertisingBit, version, language, source)
      .run();
  } catch (error) {
    console.error('consent log failed', error instanceof Error ? error.name : 'error');
    return json({ error: 'No se pudo registrar el consentimiento.' }, { status: 500 });
  }

  return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
}
