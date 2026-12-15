import { contactLegacyRedirect } from './data/contact';
import { catalogImageRedirect } from './lib/catalog-image-renames.ts';
import { publicImageRedirect } from './lib/public-image-renames.ts';
import { cfImageFallbackPath } from './lib/cf-image-path.ts';
import { planSeoResponse } from './lib/gsc-redirects';
import { applySecurityHeaders } from './lib/security-headers.ts';
import { isProductionHost, stagingRobotsHeaders } from './lib/staging-headers.ts';
import { COMMENTS_API_PATTERN, handleCommentsRequest } from './worker/comments';
import { CONSENT_API_PATH, handleConsentRequest } from './worker/consent';
import { handleCspReport, isCspReportPath } from './worker/csp-report';
import { IDENTIFY_API_PATH, handleIdentifyRequest } from './worker/identify';

function queryNoindex(url: URL): boolean {
  return url.searchParams.has('motivo') || url.searchParams.has('q') || url.searchParams.has('email');
}

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '/en' || pathname === '/en/';
}

class GpcHintHandler {
  element(element: Element) {
    element.setAttribute('data-gpc', '1');
  }
}

function applyGpcHint(request: Request, response: Response): Response {
  if (request.headers.get('Sec-GPC') !== '1') return response;
  const type = response.headers.get('content-type') ?? '';
  if (!type.includes('text/html')) return response;
  return new HTMLRewriter().on('html', new GpcHintHandler()).transform(response);
}

function withSecurity(url: URL, response: Response, request: Request): Response {
  return applySecurityHeaders(applyRobots(url, applyGpcHint(request, response)));
}

const STAGING_ROBOTS = 'noindex, nofollow';

class StagingRobotsMeta {
  private saw = false;

  meta(element: Element) {
    if ((element.getAttribute('name') ?? '').toLowerCase() !== 'robots') return;
    element.setAttribute('content', STAGING_ROBOTS);
    this.saw = true;
  }

  head(element: Element) {
    element.onEndTag((end) => {
      if (!this.saw) end.before(`<meta name="robots" content="${STAGING_ROBOTS}">`, { html: true });
    });
  }
}

function rewriteStagingRobotsMeta(response: Response): Response {
  const type = response.headers.get('content-type') ?? '';
  if (!type.includes('text/html')) return response;
  const rewriter = new StagingRobotsMeta();
  return new HTMLRewriter()
    .on('meta', {
      element(element) {
        rewriter.meta(element);
      },
    })
    .on('head', {
      element(element) {
        rewriter.head(element);
      },
    })
    .transform(response);
}

function applyRobots(url: URL, response: Response): Response {
  const staging = stagingRobotsHeaders(url.hostname);
  const stagingHost = !isProductionHost(url.hostname);
  if (!stagingHost && !queryNoindex(url)) return response;
  const rewritten = stagingHost ? rewriteStagingRobotsMeta(response) : response;
  const headers = new Headers(rewritten.headers);
  headers.set('X-Robots-Tag', stagingHost ? (staging['X-Robots-Tag'] ?? STAGING_ROBOTS) : 'noindex');
  return new Response(rewritten.body, {
    status: rewritten.status,
    statusText: rewritten.statusText,
    headers,
  });
}

async function goneResponse(request: Request, env: Env, url: URL): Promise<Response> {
  const nf = url.pathname.startsWith('/en') ? '/en/404/' : '/404';
  const page = await env.ASSETS.fetch(new Request(new URL(nf, url.origin), request));
  const headers = new Headers(page.headers);
  headers.set('X-Robots-Tag', 'noindex');
  return new Response(page.body, { status: 410, statusText: 'Gone', headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const secure = (response: Response) => withSecurity(url, response, request);
    if (url.pathname === '/sitemap-index.xml' || url.pathname === '/sitemap-index.xml/') {
      return secure(Response.redirect(new URL('/sitemap.xml', url).href, 301));
    }
    const planned = planSeoResponse(url.pathname);
    if (planned.type === 'gone') {
      return secure(await goneResponse(request, env, url));
    }
    if (planned.type === 'redirect') {
      return secure(Response.redirect(new URL(planned.target, url).href, 301));
    }
    const legacy = contactLegacyRedirect(url.pathname);
    if (legacy && !isHomePath(legacy)) {
      return secure(Response.redirect(new URL(legacy, url).href, 301));
    }
    if (isCspReportPath(url.pathname)) {
      return secure(await handleCspReport(request));
    }
    if (url.pathname.replace(/\/$/, '') === IDENTIFY_API_PATH) {
      return secure(await handleIdentifyRequest(request));
    }
    if (url.pathname.replace(/\/$/, '') === CONSENT_API_PATH) {
      return secure(await handleConsentRequest(request, env));
    }
    // Only the comments API is dynamic. Static helpers such as
    // /api/catalogue-summary.json must fall through to ASSETS.
    if (COMMENTS_API_PATTERN.test(url.pathname)) {
      return secure(await handleCommentsRequest(request, env));
    }

    if (planned.type === 'probe-dc') {
      const probe = await env.ASSETS.fetch(new Request(new URL(planned.path, url.origin), request));
      if (probe.status === 200) {
        return secure(Response.redirect(new URL(planned.path, url).href, 301));
      }
    }

    const renamedImage = catalogImageRedirect(url.pathname) ?? publicImageRedirect(url.pathname);
    if (renamedImage) {
      const target = new URL(renamedImage, url);
      target.search = url.search;
      return secure(Response.redirect(target.href, 301));
    }

    let asset = await env.ASSETS.fetch(request);
    if (asset.status === 404) {
      const fallbackPath = cfImageFallbackPath(url.pathname);
      if (fallbackPath) {
        asset = await env.ASSETS.fetch(new Request(new URL(`${fallbackPath}${url.search}`, url.origin), request));
      }
    }
    if (
      asset.status === 404 &&
      (url.pathname === '/en' || url.pathname.startsWith('/en/')) &&
      !url.pathname.startsWith('/en/404')
    ) {
      const notFound = await env.ASSETS.fetch(new URL('/en/404/', url.origin));
      asset = new Response(notFound.body, {
        status: 404,
        statusText: 'Not Found',
        headers: notFound.headers,
      });
    }
    // The 404 page files exist as assets, so a direct /404 hit would be 200.
    // Force HTTP 404 when those paths are requested explicitly.
    const errorPage =
      url.pathname === '/404' ||
      url.pathname === '/404/' ||
      url.pathname === '/404.html' ||
      url.pathname === '/en/404' ||
      url.pathname === '/en/404/' ||
      url.pathname === '/en/404.html';
    if (errorPage && asset.status === 200) {
      const headers = new Headers(asset.headers);
      headers.set('X-Robots-Tag', 'noindex');
      asset = new Response(asset.body, {
        status: 404,
        statusText: 'Not Found',
        headers,
      });
    }
    return secure(asset);
  },
};

export { COMMENTS_API_PATTERN };
