import { hasConsent } from './cookies.js';

const MEASUREMENT_ID = 'G-81DWTXG9MZ';
const DISABLE_KEY = `ga-disable-${MEASUREMENT_ID}`;
const CAMPAIGN_PARAMETERS = ['utm_id', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const advertisingDenied = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

let initialized = false;
let analyticsGranted = false;
let lastPageView = null;

const canMeasure = () => hasConsent('analytics') && !/^\/(?:admin|auth)(?:\/|$)/i.test(window.location.pathname);

const readPageLocation = () => {
  const { origin, pathname, searchParams } = new URL(window.location.href);
  const location = new URL(`${origin}${pathname}`);

  for (const parameter of CAMPAIGN_PARAMETERS) {
    const value = searchParams.get(parameter);
    if (value && /^[\p{L}\p{N} ._~+-]{1,120}$/u.test(value) && !/^\+?[\d .-]{8,}$/.test(value)) {
      location.searchParams.set(parameter, value);
    }
  }

  return location.href;
};

const readPageReferrer = () => {
  if (lastPageView) return lastPageView.page_location;
  try {
    const { origin, pathname, protocol } = new URL(document.referrer);
    if (protocol !== 'https:' && protocol !== 'http:') return '';
    return origin === window.location.origin ? `${origin}${pathname}` : `${origin}/`;
  } catch {
    return '';
  }
};

export const syncAnalyticsConsent = () => {
  window[DISABLE_KEY] = !canMeasure();
  if (!window[DISABLE_KEY] || !analyticsGranted) return;

  analyticsGranted = false;
  lastPageView = null;
  window.gtag('consent', 'update', { analytics_storage: 'denied', ...advertisingDenied });
};

const sendEvent = (name, parameters) => {
  if (!canMeasure() || typeof window.gtag !== 'function') return false;

  window[DISABLE_KEY] = false;
  if (!analyticsGranted) {
    analyticsGranted = true;
    window.gtag('consent', 'update', { analytics_storage: 'granted', ...advertisingDenied });
  }
  window.gtag('set', {
    page_location: parameters.page_location,
    page_referrer: parameters.page_referrer,
    page_title: document.title,
  });
  if (!initialized) {
    initialized = true;
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }

  window.gtag('event', name, { ...parameters, send_to: MEASUREMENT_ID });
  return true;
};

export const trackPageView = () => {
  const pageView = { page_location: readPageLocation(), page_referrer: readPageReferrer(), page_title: document.title };
  if (sendEvent('page_view', pageView)) lastPageView = pageView;
};

export const trackContactLead = () => {
  const page_location = readPageLocation();
  sendEvent('generate_lead', {
    method: 'contact_form',
    page_location,
    page_referrer: lastPageView?.page_location === page_location ? lastPageView.page_referrer : readPageReferrer(),
  });
};
