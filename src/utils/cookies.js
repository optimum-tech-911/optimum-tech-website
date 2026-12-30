const KEY = 'ot_cookies_prefs';
const CHANGE_EVENT = 'ot-consent-change';
const SETTINGS_EVENT = 'ot-cookie-settings';
let sessionPrefs = null;

export const getPrefs = () => {
  if (typeof window === 'undefined') return null;

  if (sessionPrefs) return sessionPrefs;
  try {
    const prefs = JSON.parse(localStorage.getItem(KEY));
    return typeof prefs?.analytics === 'boolean' ? prefs : null;
  } catch {
    return sessionPrefs;
  }
};

export const setPrefs = (prefs) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
    sessionPrefs = null;
  } catch {
    sessionPrefs = prefs;
    // A previous grant must not survive a failed attempt to store a refusal.
    if (!prefs.analytics) {
      try { localStorage.removeItem(KEY); } catch { /* Storage is unavailable. */ }
    }
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

export const hasConsent = (category) => {
  return getPrefs()?.[category] === true;
};

// Never initialize analytics on a disclosure page, even for returning visitors.
export const canMeasure = () =>
  typeof window !== 'undefined' &&
  !/^\/(?:admin|auth|privacy-policy|cookie-policy|policy)(?:\/|$)/i.test(window.location.pathname) &&
  hasConsent('analytics');

export const subscribeToConsent = (callback) => {
  const handleStorage = (event) => {
    if (event.key === KEY || event.key === null) {
      sessionPrefs = null;
      callback();
    }
  };

  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
};

export const subscribeToCookieSettings = (callback) => {
  window.addEventListener(SETTINGS_EVENT, callback);
  return () => window.removeEventListener(SETTINGS_EVENT, callback);
};

export const openCookieSettings = () => window.dispatchEvent(new Event(SETTINGS_EVENT));
