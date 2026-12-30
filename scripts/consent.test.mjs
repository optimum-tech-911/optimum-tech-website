import assert from 'node:assert/strict';
import test from 'node:test';
import { canMeasure, getPrefs, setPrefs, subscribeToConsent } from '../src/utils/cookies.js';
import { syncAnalyticsConsent, trackContactLead, trackPageView } from '../src/utils/googleAnalytics.js';

function browser(t) {
  const calls = [];
  const scripts = [];
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  };
  const globals = {
    localStorage: storage,
    window: Object.assign(new EventTarget(), {
      location: new URL('https://optimumtech.fr/contact/'),
      gtag: (...args) => calls.push(args),
    }),
    document: {
      title: 'Contact',
      referrer: '',
      createElement: () => ({}),
      head: { appendChild: (script) => scripts.push(script.src) },
    },
  };
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  return { calls, scripts, storage };
}

test('absent, malformed, refused and unreadable preferences never load GA or send events', (t) => {
  const { calls, scripts, storage } = browser(t);
  for (const value of [null, '{', '{"analytics":"true"}', '{"analytics":false}']) {
    storage.setItem('ot_cookies_prefs', value);
    trackPageView();
    trackContactLead();
  }
  storage.getItem = () => { throw new Error('Storage unavailable'); };
  assert.equal(getPrefs(), null);
  trackPageView();
  assert.deepEqual(calls, []);
  assert.deepEqual(scripts, []);
});

test('returning visitors with consent are excluded on policy and private routes', (t) => {
  const { calls, scripts } = browser(t);
  setPrefs({ analytics: true });
  for (const path of ['/privacy-policy/', '/cookie-policy', '/policy/', '/admin/analytics', '/auth/']) {
    window.location.pathname = path;
    assert.equal(canMeasure(), false, path);
    trackPageView();
    trackContactLead();
  }
  assert.deepEqual(calls, []);
  assert.deepEqual(scripts, []);
});

test('opt-in grants analytics only and revocation immediately stops events even if writes fail', (t) => {
  const { calls, scripts, storage } = browser(t);
  const unsubscribe = subscribeToConsent(syncAnalyticsConsent);
  setPrefs({ analytics: true });
  trackPageView();
  trackContactLead();
  assert.equal(scripts.length, 1);
  assert.match(scripts[0], /^https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-/);
  const ads = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  assert.deepEqual(calls[0], ['consent', 'update', { analytics_storage: 'granted', ...ads }]);
  assert.deepEqual(calls.filter(([kind]) => kind === 'event').map(([, name]) => name), ['page_view', 'generate_lead']);

  storage.setItem = () => { throw new Error('Quota exceeded'); };
  setPrefs({ analytics: false });
  assert.equal(storage.getItem('ot_cookies_prefs'), null);
  assert.equal(canMeasure(), false);
  assert.deepEqual(calls.at(-1), ['consent', 'update', { analytics_storage: 'denied', ...ads }]);
  const count = calls.length;
  trackPageView();
  trackContactLead();
  assert.equal(calls.length, count);
  unsubscribe();
});
