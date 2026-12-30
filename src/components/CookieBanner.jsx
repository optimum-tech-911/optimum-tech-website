import React from 'react';
import { setPrefs, getPrefs, hasConsent, subscribeToCookieSettings } from '../utils/cookies.js';
import '../styles/cookies.css';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

export const CookieBanner = () => {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const readingPolicy = /^\/(?:privacy-policy|cookie-policy|policy)\/?$/i.test(pathname);
  const [visible, setVisible] = React.useState(false);
  const [openSettings, setOpenSettings] = React.useState(false);
  const [analytics, setAnalytics] = React.useState(() => hasConsent('analytics'));
  const showSettings = React.useCallback(() => {
    setAnalytics(hasConsent('analytics'));
    setOpenSettings(true);
  }, []);

  React.useEffect(() => subscribeToCookieSettings(showSettings), [showSettings]);

  React.useEffect(() => {
    const prefs = getPrefs();
    if (prefs) return; // already decided, don't show banner
    const timer = setTimeout(() => {
      if (!getPrefs()) setVisible(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const saveConsent = (allowed) => {
    setPrefs({ analytics: allowed });
    setOpenSettings(false);
    setVisible(false);
  };

  return (
    <>
      {visible && !openSettings && !readingPolicy && (
        <div className="ot-cookie-banner ot-animate-in" role="dialog" data-analytics-ignore="true" aria-labelledby="cookie-banner-title">
          <div className="ot-cookie-content">
            <div id="cookie-banner-title" className="ot-cookie-title">{t('cookies.bannerTitle')}</div>
            <p className="ot-cookie-text">
              {t('cookies.bannerText')}{' '}
              <a className="underline underline-offset-2" href="/cookie-policy/" target="_blank" rel="noopener noreferrer">{t('cookies.policyLink')}</a>
            </p>
            <div className="ot-cookie-actions">
              <button type="button" className="ot-btn ot-btn-secondary" onClick={() => saveConsent(true)}>
                {t('cookies.acceptAll')}
              </button>
              <button type="button" className="ot-btn ot-btn-secondary" onClick={() => saveConsent(false)}>
                {t('cookies.rejectAll')}
              </button>
              <button
                type="button"
                className="ot-btn ot-btn-tertiary"
                onClick={showSettings}
              >
                {t('cookies.settings')}
              </button>
            </div>
          </div>
        </div>
      )}
      {openSettings && (
        <div className="ot-cookie-modal" role="dialog" data-analytics-ignore="true" aria-modal="true" aria-labelledby="cookie-settings-title">
          <div className="ot-modal-card ot-animate-in">
            <h2 id="cookie-settings-title" className="ot-modal-title">{t('cookies.settingsTitle')}</h2>
            <div className="ot-setting">
              <div>
                <div id="cookie-analytics-title" className="ot-setting-title">{t('cookies.analyticsTitle')}</div>
                <div className="ot-setting-desc">{t('cookies.analyticsDesc')}</div>
              </div>
              <label className="ot-switch">
                <input
                  type="checkbox"
                  aria-labelledby="cookie-analytics-title"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                />
                <span className="ot-slider" />
              </label>
            </div>
            <div className="ot-modal-actions">
              <button type="button" className="ot-btn ot-btn-primary" onClick={() => saveConsent(analytics)}>
                {t('cookies.save')}
              </button>
              <button
                type="button"
                className="ot-btn ot-btn-secondary"
                onClick={() => setOpenSettings(false)}
              >
                {t('cookies.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
