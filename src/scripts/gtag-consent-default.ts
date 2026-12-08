/**
 * Google consent default. Runs before the cookie banner updates consent.
 * Storage stays denied until Accept. Do not grant a category here.
 */
type Gtag = (...args: unknown[]) => void;

export function installGtagConsentDefault(): void {
  const w = window as Window & { dataLayer?: unknown[]; gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  const gtag: Gtag = (...args) => {
    w.dataLayer?.push(args);
  };
  w.gtag = gtag;
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });
  gtag('set', 'ads_data_redaction', true);
}

installGtagConsentDefault();
