const PRODUCTION_HOSTS = new Set(['notofilia.com', 'www.notofilia.com']);

/** Production custom domains. Every other host, including workers.dev and previews, is staging. */
export function isProductionHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/:\d+$/, '');
  return PRODUCTION_HOSTS.has(host);
}

export function stagingRobotsHeaders(hostname: string): Record<string, string> {
  if (isProductionHost(hostname)) return {};
  return { 'X-Robots-Tag': 'noindex, nofollow' };
}
