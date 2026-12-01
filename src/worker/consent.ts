import { readLimitedJson } from '../lib/read-json.ts';
import { json } from './comments.ts';

export const CONSENT_API_PATH = '/api/consent';

const VISITOR_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ConsentLogEnv = {
  COMMENTS_DB: D1Database;
  CONSENT_HASH_SALT?: string;
};

export async function hashVisitorId(id: string, salt = ''): Promise<string> {
  const data = new TextEncoder().encode(`notofilia|${salt}|${id}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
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

  const visitorHash = await hashVisitorId(visitorId, env.CONSENT_HASH_SALT ?? '');

  try {
    await env.COMMENTS_DB.prepare(
      `
      INSERT INTO consent_events (
        visitor_hash, necessary, analytics, advertising, config_version, language, source
      )
      VALUES (?, 1, ?, ?, ?, ?, ?)
    `,
    )
      .bind(visitorHash, analytics ? 1 : 0, advertising ? 1 : 0, version, language, source)
      .run();
  } catch (error) {
    console.error('consent log failed', error instanceof Error ? error.name : 'error');
    return json({ error: 'No se pudo registrar el consentimiento.' }, { status: 500 });
  }

  return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
}
