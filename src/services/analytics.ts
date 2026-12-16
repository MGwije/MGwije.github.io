/**
 * Google Analytics 4 (GA4) helper for SPA route tracking & studio events.
 * Uses Measurement ID G-17FT58752H (also loaded in index.html <head> for instant tag verification).
 */

const DEFAULT_GA_MEASUREMENT_ID = 'G-17FT58752H';

const GA_MEASUREMENT_ID = (
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID
).trim();

function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]{6,16}$/i.test(id);
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Ensure gtag is ready (reusing the <head> script from index.html without double-configuring).
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined' || !isValidGaId(GA_MEASUREMENT_ID)) {
    return;
  }
  initialized = true;

  if (typeof window.gtag === 'function') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  const scriptSrc = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = scriptSrc;
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
  });
}

/**
 * Send a GA4 page_view event on initial load and client-side route changes.
 */
export function trackPageView(pagePath: string, pageTitle?: string): void {
  if (!isValidGaId(GA_MEASUREMENT_ID) || typeof window === 'undefined') return;
  if (!initialized) initAnalytics();
  window.gtag?.('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle || document.title,
    page_location: window.location.href,
  });
}

/**
 * Track custom studio events (e.g., meme exports, template selections, workspace switches).
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!isValidGaId(GA_MEASUREMENT_ID) || typeof window === 'undefined') return;
  if (!initialized) initAnalytics();
  window.gtag?.('event', eventName, params || {});
}
