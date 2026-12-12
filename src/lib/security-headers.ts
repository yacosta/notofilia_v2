/**
 * Response headers for notofilia.com.
 * Enforcing CSP. Reports still go to /csp-report.
 * Do not add 'unsafe-inline' or 'unsafe-eval' to script-src.
 * Do not merge this until /csp-report has been quiet for about a week.
 */
export const CSP_REPORT_PATH = '/csp-report';

export const CONTENT_SECURITY_POLICY_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com https://challenges.cloudflare.com https://news.google.com https://static.cloudflareinsights.com https://web-vitals-script.leaderint.workers.dev",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://challenges.cloudflare.com https://api.web3forms.com https://cloudflareinsights.com https://rum-collector.leaderint.workers.dev",
  "frame-src https://challenges.cloudflare.com https://news.google.com",
  "form-action 'self' https://api.web3forms.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
  `report-uri ${CSP_REPORT_PATH}`,
  'report-to csp',
].join('; ');

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Content-Security-Policy': CONTENT_SECURITY_POLICY_REPORT_ONLY,
  'Reporting-Endpoints': `csp="${CSP_REPORT_PATH}"`,
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

export function applySecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
