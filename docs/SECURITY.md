# Security baseline

Notofilia is an Astro static site on the `notofilia-v2` Worker (`run_worker_first`). HTML and assets come from Workers static assets. The Worker also serves `POST /api/identify` and `/api/comments/:slug`.

There is no `/.webmcp/` route in this repository. Cloudflare injects `/.webmcp/bridge.js` on `notofilia.com`. The audit is `docs/security/webmcp-audit-2026-12.md`. Do not add allow-lists for a fetch-any-URL RPC unless that route exists in the deployed Worker.

## Response headers

Enforcing headers, plus a report-only content security policy, are set in two places that must stay identical:

- `src/lib/security-headers.ts`, applied by `src/worker.ts` to every response, including `/api/*`
- `public/_headers` on `/*`, so asset responses carry the same policy

`public/_headers` also keeps the preview `X-Robots-Tag: noindex` rules and the immutable cache rules for `/_astro/*` and `/fonts/*`.

The content security policy is **report-only**. First-party executable scripts are bundled modules. Page data rides in `<script type="application/json">`, which the browser does not execute. Do not add `'unsafe-inline'` or `'unsafe-eval'` to `script-src`. Reports go to `POST /csp-report` (`report-uri` and `report-to csp`, with `Reporting-Endpoints`). The handler caps the body at 10 KB, rate-limits per address inside the isolate, logs the directive and the blocked and document URLs without query strings, and returns 204. Leave the policy report-only until those logs are quiet. Renaming the header to `Content-Security-Policy` is a separate change.

On `notofilia.com`, Cloudflare injects an inline challenge-platform loader whose body changes per request, plus the Web Analytics beacon from `static.cloudflareinsights.com`. `workers.dev` does not inject either. Hashing the loader will not hold. Cloudflare's JavaScript Detections docs say a nonce in the **enforcing** `Content-Security-Policy` header (not a `<meta>` policy) is copied onto the injected script, and that `/cdn-cgi/challenge-platform/` is covered by `script-src 'self'`. The docs do not say the same about `Content-Security-Policy-Report-Only`. Dashboard follow-up is in `docs/security/hardening-2026-12.md`.

`Cross-Origin-Resource-Policy` is intentionally unset so catalogue images can still be embedded elsewhere.

Hosts in the policy:

| Directive | Host | Why |
| --- | --- | --- |
| `script-src`, `connect-src`, `img-src` | `www.googletagmanager.com`, `google-analytics.com`, `*.google-analytics.com`, `analytics.google.com` | GA4. The tag file is injected only after analytics consent. The inline default denies storage first. |
| `script-src`, `frame-src`, `connect-src` | `challenges.cloudflare.com` | Turnstile on contact and comments |
| `script-src`, `frame-src` | `news.google.com` | Preferred-source button, loaded only after advertising consent |
| `connect-src`, `form-action` | `api.web3forms.com` | Contact form |
| `script-src` | `static.cloudflareinsights.com` | Cloudflare Web Analytics beacon, injected on the `notofilia.com` zone |
| `connect-src` | `cloudflareinsights.com` | Web Analytics collection |
| `script-src` | `web-vitals-script.leaderint.workers.dev` | Web Vitals library loaded by `/web-vitals-rum.js` after analytics consent. The operator is still `TODO(yezid)` in the privacy policy. Left in the policy because the site loads it. |
| `connect-src` | `rum-collector.leaderint.workers.dev` | Web Vitals beacons (path, user agent, metric, pageview id). No cookies. Same open question as the script host. |
| `font-src` | `'self'` | Fonts are self-hosted |

`Permissions-Policy` disables camera, microphone, geolocation, payment, and USB. Identify uses a file input with `capture`, which this policy does not block.

HSTS (`max-age=31536000; includeSubDomains; preload`) is set on the Cloudflare zone, not in the repo.

## APIs

`/api/comments/:slug`

- SQL is parameterized. New rows are `pending`. The page renders approved text with `textContent`.
- Turnstile is verified server-side for hostname and action `comment`.
- GET and POST accept only slugs of published news articles (`article.slug` in `src/data/news-articles.json`). English news pages post that same slug.
- JSON bodies are capped at 8 KB.

`POST /api/consent`

- Records a consent event in D1 table `consent_events` (same `comments_db` binding).
- Stores a SHA-256 of a random visitor id, the category choices, config version, language (`es` or `en`), and source (`banner` or `gpc`). Server time only.
- Does not read or store the IP, a name, or an email. Same-origin `POST` with JSON only. Body capped at 8 KB.
- A repeat of the same visitor hash, choices, version, language, and source returns 204 and does not insert.
- Each isolate allows 8 requests per minute per hashed `CF-Connecting-IP`. That hash lives only in the isolate’s memory and is never written to D1. Above that, the response is 429 and D1 is not touched.
- The database allows 40 new rows per minute, 20 rows per visitor hash, and stops at id 20,000. Further posts get 429.
- Optional worker secret `CONSENT_HASH_SALT`. If it is unset, the hash is still one-way but is not salted with a secret.

`/api/identify`

- Ranks a 16-character dHash against the in-worker index. It does not fetch a URL from the client.
- `POST` with `application/json` only. Body capped at 8 KB.
- `OPTIONS` does not send `Access-Control-Allow-Origin`.

This Worker has no rate-limit binding. Add a Cloudflare rate limiting rule for `/api/comments/*`, `/api/consent`, and `/api/identify`: 30 requests per minute per IP, block for 10 minutes.

## Operator steps (not in git)

- **Web3Forms.** The access key in the contact form is public by design. In the Web3Forms dashboard, restrict the key to `notofilia.com` and require the captcha. The page already includes the honeypot and the Turnstile widget; the browser check does not stop a direct POST.
- **`dev.notofilia.com`.** On 7 Dec 2026 it returned HTTP 522. The Worker sends `noindex, nofollow` for every host that is not `notofilia.com` or `www.notofilia.com`, and rewrites the robots meta on HTML. If the DNS record is unused, delete it. If it is still needed, point it at a live origin and put Cloudflare Access in front of it. A proxied name with no origin is a takeover risk.
- **`security.txt`.** Published at `/.well-known/security.txt`. `Contact` is the public contact form because no monitored security mailbox is in the repo. Replace that line with a `mailto:` when the address exists. Do not guess one.
- **`workers.dev`.** Same Worker as production. Turn the route off, or put Cloudflare Access in front of it, after confirming the custom domain is what serves `notofilia.com`.

## Re-check

```
curl -sI https://notofilia.com | grep -iE "content-security|referrer|permissions|frame|strict-transport"
curl -s -o /dev/null -w "%{http_code}\n" https://dev.notofilia.com
for p in /.env /.git/HEAD /package.json /wrangler.jsonc; do curl -s -o /dev/null -w "%{http_code} $p\n" https://notofilia.com$p; done
```
