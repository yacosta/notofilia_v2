/**
 * Google consent default. Runs before the cookie banner updates consent.
 * Storage stays denied until Accept. Do not grant a category here.
 *
 * gtag.js runs a queued item as a command only when it is an `arguments`
 * object. A real array takes a different path and the command is dropped.
 * Keep `dataLayer.push(arguments)` inside a non-arrow function.
 */
type Gtag = (...args: unknown[]) => void;

export function installGtagConsentDefault(): void {
  const w = window as Window & { dataLayer?: unknown[]; gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  function gtag() {
    w.dataLayer?.push(arguments);
  }
  w.gtag = gtag as Gtag;
  w.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });
  w.gtag('set', 'ads_data_redaction', true);
}

installGtagConsentDefault();
