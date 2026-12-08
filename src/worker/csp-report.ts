import { CSP_REPORT_PATH } from '../lib/security-headers.ts';

const MAX_BODY = 10 * 1024;
const WINDOW_MS = 60_000;
const PER_CLIENT = 30;

const hits = new Map<string, number[]>();

export function resetCspRateForTests(): void {
  hits.clear();
}

export function allowCspReport(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  if (recent.length >= PER_CLIENT) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

/** Drop query strings and fragments so Workers Logs do not keep them. */
export function stripUrlQuery(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed === 'inline' || trimmed === 'eval' || trimmed === 'self') return trimmed;
  if (trimmed.startsWith('data:')) return 'data:';
  const cut = trimmed.split('#')[0]?.split('?')[0] ?? '';
  try {
    const url = new URL(cut, 'https://notofilia.com');
    if (!/^https?:/i.test(cut)) return url.pathname || cut.slice(0, 180);
    return url.href.slice(0, 300);
  } catch {
    return cut.slice(0, 180);
  }
}

function field(value: unknown): string {
  return typeof value === 'string' ? value.slice(0, 120) : '';
}

export type CompactCspReport = { directive: string; blocked: string; document: string };

export function compactCspReports(body: string): CompactCspReport[] {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return [];
  }
  const rows: CompactCspReport[] = [];
  const push = (source: Record<string, unknown>, fallbackUrl?: unknown) => {
    rows.push({
      directive: field(
        source.effectiveDirective ??
          source['effective-directive'] ??
          source.violatedDirective ??
          source['violated-directive'],
      ),
      blocked: stripUrlQuery(source.blockedURL ?? source['blocked-uri'] ?? source.blockedUri),
      document: stripUrlQuery(
        source.documentURL ?? source['document-uri'] ?? source.documentUri ?? fallbackUrl,
      ),
    });
  };
  if (Array.isArray(data)) {
    for (const item of data) {
      if (!item || typeof item !== 'object') continue;
      const row = item as Record<string, unknown>;
      const bodyObj =
        row.body && typeof row.body === 'object' ? (row.body as Record<string, unknown>) : row;
      push(bodyObj, row.url);
    }
    return rows;
  }
  if (data && typeof data === 'object') {
    const root = data as Record<string, unknown>;
    const report =
      root['csp-report'] && typeof root['csp-report'] === 'object'
        ? (root['csp-report'] as Record<string, unknown>)
        : root;
    push(report);
  }
  return rows;
}

function noStore(status: number, extra?: HeadersInit): Response {
  const headers = new Headers(extra);
  headers.set('cache-control', 'no-store');
  headers.set('x-robots-tag', 'noindex');
  return new Response(null, { status, headers });
}

async function readCapped(request: Request): Promise<Uint8Array | 'too-large'> {
  const declared = Number(request.headers.get('content-length') ?? '');
  if (Number.isFinite(declared) && declared > MAX_BODY) return 'too-large';
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > MAX_BODY) {
      await reader.cancel();
      return 'too-large';
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

async function clientKey(request: Request): Promise<string> {
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`csp|${ip}`));
  return [...new Uint8Array(digest)].slice(0, 8).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function acceptedType(header: string): boolean {
  const type = header.toLowerCase();
  return (
    type.includes('application/csp-report') ||
    type.includes('application/reports+json') ||
    type.includes('application/json')
  );
}

export function isCspReportPath(pathname: string): boolean {
  return pathname.replace(/\/$/, '') === CSP_REPORT_PATH;
}

export async function handleCspReport(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return noStore(405, { allow: 'POST' });
  }
  if (!acceptedType(request.headers.get('content-type') ?? '')) {
    return noStore(415);
  }
  const key = await clientKey(request);
  if (!allowCspReport(key)) return noStore(429);

  const body = await readCapped(request);
  if (body === 'too-large') return noStore(413);
  const text = new TextDecoder().decode(body);
  const reports = compactCspReports(text);
  if (reports.length === 0) {
    console.log(`csp-report unparsed bytes=${body.byteLength}`);
  } else {
    for (const report of reports) {
      console.log(
        `csp-report directive=${report.directive || '-'} blocked=${report.blocked || '-'} document=${report.document || '-'}`,
      );
    }
  }
  return noStore(204);
}
