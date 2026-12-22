// The hosted game shares Optimum Tech's existing consent and GA4 property.
export const developerMode = location.protocol === 'file:' ||
  ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

const measurementId = 'G-81DWTXG9MZ';
const disableKey = 'ga-disable-' + measurementId;
const consentKey = 'ot_cookies_prefs';
const hostedGame = location.origin === 'https://optimumtech.fr' &&
  /^\/monaco-rush\/(?:play\/)?(?:index\.html)?$/.test(location.pathname);
const advertisingDenied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
let initialized = false, granted = false, pageViewed = false;

function hasConsent() {
  try {
    return hostedGame && JSON.parse(localStorage.getItem(consentKey))?.analytics === true;
  } catch {
    return false;
  }
}

function syncConsent() {
  window[disableKey] = !hasConsent();
  if (granted && window[disableKey]) {
    granted = false;
    window.gtag('consent', 'update', {analytics_storage:'denied', ...advertisingDenied});
  }
}

function pageLocation() {
  const page = new URL(location.pathname.includes('/play/') ?
    'https://optimumtech.fr/monaco-rush/play/' : 'https://optimumtech.fr/monaco-rush/');
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id']) {
    const value = new URL(location.href).searchParams.get(key);
    if (value && /^[\p{L}\p{N} ._~+-]{1,120}$/u.test(value) && !/^\+?[\d .-]{8,}$/.test(value)) {
      page.searchParams.set(key, value);
    }
  }
  return page.href;
}

function safeReferrer() {
  try {
    const referrer = new URL(document.referrer);
    if (referrer.protocol !== 'https:') return '';
    if (referrer.origin === location.origin && /^\/(?:monaco-rush(?:\/play)?|jeux|realisations\/monaco-rush)\/$/.test(referrer.pathname)) {
      return referrer.origin + referrer.pathname;
    }
    return referrer.origin + '/';
  } catch {
    return '';
  }
}

export function gameEvent(name, parameters = {}) {
  if (!hostedGame) return;
  syncConsent();
  if (window[disableKey]) return;
  if (!initialized) {
    initialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied', ...advertisingDenied});
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view:false,
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:pageLocation(), page_referrer:safeReferrer(), page_title:document.title
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }
  if (!granted) {
    granted = true;
    window.gtag('consent','update',{analytics_storage:'granted', ...advertisingDenied});
  }
  const context = {send_to:measurementId, page_location:pageLocation(), page_referrer:safeReferrer(),
    page_title:document.title, game_name:'monaco_rush', game_version:'17.0.0'};
  if (!pageViewed) {
    pageViewed = true;
    window.gtag('event','page_view',context);
  }
  if (name !== 'page_view') window.gtag('event',name,{...context,...parameters});
}

if (hostedGame) {
  syncConsent();
  window.addEventListener('storage', event => {
    if (event.key === consentKey || event.key === null) syncConsent();
  });
  window.addEventListener('ot-consent-change', syncConsent);
}
