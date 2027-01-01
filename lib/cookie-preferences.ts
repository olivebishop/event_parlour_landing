/** Footer and consent dialog hydrate as separate Astro islands. */
export const OPEN_COOKIE_PREFERENCES_EVENT = "ep:open-cookie-preferences";
export const COOKIE_PREFERENCES_REQUEST = "epCookiePreferencesRequested";

export function openCookiePreferences() {
  if (typeof window === "undefined") return;
  document.documentElement.dataset[COOKIE_PREFERENCES_REQUEST] = "true";
  window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
}
