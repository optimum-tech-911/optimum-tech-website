const KEY = 'ot_cookies_prefs';
const CHANGE_EVENT = 'ot-consent-change';
const SETTINGS_EVENT = 'ot-cookie-settings';
let sessionPrefs = null;

export const getPrefs = () => {
  if (typeof window === 'undefined') return null;

  try {
    const v = localStorage.getItem(KEY);
    return v ? JSON.parse(v) : sessionPrefs;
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
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

export const hasConsent = (category) => {
  const prefs = getPrefs();
  if (!prefs) return false;
  return !!prefs[category];
};

export const subscribeToConsent = (callback) => {
  const handleStorage = (event) => {
    if (event.key === KEY || event.key === null) callback();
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
