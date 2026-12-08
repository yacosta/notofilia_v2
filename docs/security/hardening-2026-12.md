# Security hardening — December 2026

Source prompt: the December 2026 external scan. This file is the record of what the repo changed. Dashboard items stay in the pull request.

`dev` and `main` had diverged (8 commits on `dev` not in `main`, 58 on `main` not in `dev`). Pushing to `main` is what runs the Cloudflare Workers build (`npm run build` then `npx wrangler deploy`). This change is based on `main` so it can merge and deploy. The enforcing CSP is a separate draft and is not deployed.

## Step 0 — where things live

- [x] Response headers are in the repo, in two places that stay identical: `src/lib/security-headers.ts` (applied by `src/worker.ts` to every response, `run_worker_first`) and `public/_headers`. HSTS is not in the repo. The live zone sends `strict-transport-security: max-age=31536000; includeSubDomains; preload`. No dashboard transform rule is required for the headers this file lists.
- [x] `notofilia.com` and `notofilia-v2.yacosta.workers.dev` are the same Worker (`notofilia-v2` in `wrangler.jsonc`). On 7 December 2026 both returned the same report-only CSP. `www.notofilia.com` is a 301 to `https://notofilia.com/` at the edge, before the Worker CSP.
- [x] `leaderint` is in this repo. `public/web-vitals-rum.js` loads `https://web-vitals-script.leaderint.workers.dev` and posts to `https://rum-collector.leaderint.workers.dev` with `site_id` 19828, and only after analytics consent (`src/lib/consent-ui.ts`). Git history: `835b748e Add a Web Vitals RUM beacon to every page head.` The privacy policy still has `TODO(yezid)` for who operates those two Workers. Left in the CSP. Not removed.
- [x] `/.webmcp/bridge.js` is not in the repo. Cloudflare injects it on `notofilia.com` only. Audit: `webmcp-audit-2026-12.md`.
- [x] `dev.notofilia.com` returned HTTP 522 on 7 December 2026. It is not a usable preview. Verify on `http://127.0.0.1:8787` with `wrangler dev`, and on `https://notofilia-v2.yacosta.workers.dev` after this branch is deployed. That workers.dev URL currently serves production.

## Step 1 — report-only CSP that reports

- [x] `script-src` includes `https://static.cloudflareinsights.com`. `connect-src` includes `https://cloudflareinsights.com`.
- [x] `leaderint` hosts stay. Flagged above.
- [x] Gtag consent default moved to `src/scripts/gtag-consent-default.ts`. Still defaults to denied for `analytics_storage`, `ad_storage`, `ad_user_data`, and `ad_personalization`, with `wait_for_update: 500` and `ads_data_redaction`. The cookie banner was already a bundled module. Contact, comments, search, identify, fancy-serial, and the type catalog no longer use `define:vars`. Their data is `<script type="application/json">`.
- [x] Cloudflare’s injected loader is documented, not hashed. See `docs/SECURITY.md`.
- [x] `POST /csp-report` accepts `application/csp-report`, `application/reports+json`, and `application/json`, caps the body at 10 KB, rate-limits, logs a compact line, returns 204 with `Cache-Control: no-store`. The policy has `report-uri /csp-report` and `report-to csp`. The response also sends `Reporting-Endpoints: csp="/csp-report"`. The path is not a page and is not in the sitemap.
- [x] Existing directives kept, including `form-action` for Web3Forms and the GA, Turnstile, and news.google.com hosts. Still report-only. No `'unsafe-inline'` in `script-src`.

## Step 2 — enforcing CSP

- [ ] Separate draft pull request. Not in this change. Wait for quiet `/csp-report` logs, then rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.

## Step 3 — staging

- [x] Any host other than `notofilia.com` and `www.notofilia.com` gets `X-Robots-Tag: noindex, nofollow` and, on HTML, `<meta name="robots" content="noindex, nofollow">`. Canonicals stay on `https://notofilia.com`. Production robots and the AI-crawler policy are unchanged. Query `noindex` on production (`q`, `motivo`, `email`) stays `noindex` without adding `nofollow`.
- [ ] Dashboard: turn off the workers.dev route, or put Cloudflare Access in front of it. Listed in the pull request.

## Step 4 — security.txt

- [x] `public/.well-known/security.txt` is served as `text/plain` and is not in the sitemap.
- [ ] **Open: monitored mailbox.** None is in the repo (the privacy policy still asks for one). `Contact` points at `https://notofilia.com/contacto/` so the file does not invent an address. Replace it with `mailto:` when you name the inbox.

## Step 5 — WebMCP

- [x] `docs/security/webmcp-audit-2026-12.md`. Recommendation: restrict. The C2PA tools are read-only. The bridge still probes `POST /mcp` with same-origin credentials because `data-mcp-url` is unset.

## Step 6 — rules

- [x] Security headers section in `.cursor/rules/00-site-standards.mdc`. A new `40-security.mdc` was not added; `40-banrep-production.mdc` and `40-publish-sync.mdc` already use that number.

## Pull requests

- Report-only, staging, security.txt, audit, rules: https://github.com/yacosta/notofilia_v2/pull/619 (targets `main`; merging it starts the Workers build)
- Enforcing CSP, draft, not deployed: https://github.com/yacosta/notofilia_v2/pull/620 (based on the report-only branch so it does not ship with 619)
