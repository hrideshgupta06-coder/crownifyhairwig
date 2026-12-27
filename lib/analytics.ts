/** Google Analytics 4. Nothing here runs until the visitor allows analytics. */
type Params = Record<string, string | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let active = false;

const disableKey = (id: string) => `ga-disable-${id}`;
const setDisabled = (id: string, disabled: boolean) => {
  (window as unknown as Record<string, boolean>)[disableKey(id)] = disabled;
};

export function enableAnalytics(id: string): void {
  setDisabled(id, false);
  active = true;
  if (window.gtag) return;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // Google's script only accepts the arguments object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  // Measurement only: no advertising features.
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

/** Stops measuring and deletes the Google Analytics cookies. */
export function disableAnalytics(id: string): void {
  active = false;
  setDisabled(id, true);
  const parts = window.location.hostname.split(".");
  const domains = parts.map((_, index) => `; domain=.${parts.slice(index).join(".")}`);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ["", ...domains]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

/** Never pass names, phone numbers or anything else that identifies a visitor. */
export function trackEvent(name: string, params: Params = {}): void {
  if (active) window.gtag?.("event", name, params);
}
