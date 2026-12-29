import React, { Suspense } from 'react';
import { Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { CookieBanner } from './components/CookieBanner.jsx';
import { ScrollToTop } from './components/ScrollToTop.jsx';
import { FloatingContact } from './components/FloatingContact.jsx';
import { hasConsent, subscribeToConsent } from './utils/cookies.js';
import { installClickTracking, trackFirstPartyPageView } from './utils/analytics.js';
import { syncAnalyticsConsent, trackPageView } from './utils/googleAnalytics.js';

const lazyPage = (loader, exportName) =>
  React.lazy(() => loader().then((module) => ({ default: module[exportName] })));

export const pageLoaders = {
  Home: () => import('./pages/Home.jsx'),
  Services: () => import('./pages/Services.jsx'),
  SeoLandingRoute: () => import('./pages/SeoLandingRoute.jsx'),
  Projects: () => import('./pages/Projects.jsx'),
  Games: () => import('./pages/Games.jsx'),
  ProjectDetailPage: () => import('./pages/ProjectDetail.jsx'),
  ProjectVideoPage: () => import('./pages/ProjectVideo.jsx'),
  SectorPage: () => import('./pages/SectorPage.jsx'),
  JobsPage: () => import('./pages/Jobs.jsx'),
  Contact: () => import('./pages/Contact.jsx'),
  AboutPage: () => import('./pages/About.jsx'),
  BlogPage: () => import('./pages/Blog.jsx'),
  BlogArticlePage: () => import('./pages/BlogArticle.jsx'),
  Policy: () => import('./pages/Policy.jsx'),
  PrivacyPolicy: () => import('./pages/PrivacyPolicy.jsx'),
  CookiePolicy: () => import('./pages/CookiePolicy.jsx'),
  MenuPage: () => import('./pages/Menu.jsx'),
  AuthPage: () => import('./pages/Auth.jsx'),
  AdminRoute: () => import('./pages/AdminRoute.jsx'),
  NotFoundPage: () => import('./pages/NotFound.jsx'),
};

const pageExports = {
  Home: 'Home',
  Services: 'Services',
  SeoLandingRoute: 'SeoLandingRoute',
  Projects: 'Projects',
  Games: 'Games',
  ProjectDetailPage: 'ProjectDetailPage',
  ProjectVideoPage: 'ProjectVideoPage',
  SectorPage: 'SectorPage',
  JobsPage: 'JobsPage',
  Contact: 'Contact',
  AboutPage: 'AboutPage',
  BlogPage: 'BlogPage',
  BlogArticlePage: 'BlogArticlePage',
  Policy: 'Policy',
  PrivacyPolicy: 'PrivacyPolicy',
  CookiePolicy: 'CookiePolicy',
  MenuPage: 'MenuPage',
  AuthPage: 'AuthPage',
  AdminRoute: 'AdminRoute',
  NotFoundPage: 'NotFoundPage',
};

export const clientPages = Object.fromEntries(
  Object.entries(pageLoaders).map(([key, loader]) => [key, lazyPage(loader, pageExports[key])])
);

export const getPageKeyForPath = (pathname) => {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  if (normalizedPath === '/') return 'Home';
  if (normalizedPath === '/services') return 'Services';
  if (normalizedPath === '/projects' || normalizedPath === '/realisations') return 'Projects';
  if (normalizedPath === '/jeux') return 'Games';
  if (/^\/realisations\/[^/]+\/video$/.test(normalizedPath)) return 'ProjectVideoPage';
  if (normalizedPath.startsWith('/realisations/')) return 'ProjectDetailPage';
  if (normalizedPath.startsWith('/secteurs/')) return 'SectorPage';
  if (normalizedPath === '/jobs') return 'JobsPage';
  if (normalizedPath === '/contact') return 'Contact';
  if (normalizedPath === '/a-propos') return 'AboutPage';
  if (normalizedPath === '/blog') return 'BlogPage';
  if (normalizedPath.startsWith('/blog/')) return 'BlogArticlePage';
  if (normalizedPath === '/policy') return 'Policy';
  if (normalizedPath === '/privacy-policy') return 'PrivacyPolicy';
  if (normalizedPath === '/cookie-policy') return 'CookiePolicy';
  if (normalizedPath === '/menu') return 'MenuPage';
  if (normalizedPath === '/auth') return 'AuthPage';
  if (normalizedPath === '/admin') return 'AdminRoute';
  if (normalizedPath.split('/').filter(Boolean).length === 1) return 'SeoLandingRoute';

  return 'NotFoundPage';
};

const PageLoader = () => (
  <div className="page-loader" role="status" aria-live="polite">
    <span className="page-loader-dot" aria-hidden="true" />
    <span>Chargement de la page...</span>
  </div>
);

const hasAnalyticsConsent = () => hasConsent('analytics');
const noAnalyticsConsent = () => false;

const PageWrapper = ({ children }) => {
  const { pathname, search } = useLocation();
  const analyticsConsent = React.useSyncExternalStore(subscribeToConsent, hasAnalyticsConsent, noAnalyticsConsent);

  React.useEffect(() => {
    if (!analyticsConsent) return undefined;

    // Measure after the route has loaded and Helmet has committed its title.
    const frame = window.requestAnimationFrame(() => {
      trackPageView();
      trackFirstPartyPageView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [analyticsConsent, pathname, search]);

  return (
    <div id="main-content" tabIndex={-1}>
      {children}
    </div>
  );
};

export default function App({ pages = clientPages }) {
  const location = useLocation();
  const {
    Home,
    Services,
    SeoLandingRoute,
    Projects,
    Games,
    ProjectDetailPage,
    ProjectVideoPage,
    SectorPage,
    JobsPage,
    Contact,
    AboutPage,
    BlogPage,
    BlogArticlePage,
    Policy,
    PrivacyPolicy,
    CookiePolicy,
    MenuPage,
    AuthPage,
    AdminRoute,
    NotFoundPage,
  } = pages;

  React.useEffect(() => {
    if (import.meta.env.DEV && import.meta.env.VITE_SEED_PROJECTS === 'true') {
      import('./utils/seedProjects.js').then(({ seedProjects }) => seedProjects());
    }
  }, []);

  React.useEffect(() => {
    return subscribeToConsent(syncAnalyticsConsent);
  }, []);

  React.useEffect(() => {
    syncAnalyticsConsent();
  }, [location.pathname]);

  React.useEffect(() => installClickTracking(), []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu principal
      </a>
      <Suspense fallback={<PageLoader />}>
        <ScrollToTop />
        <CookieBanner />
        <Routes location={location}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
            <Route path="/projects" element={<Navigate to="/realisations" replace />} />
            <Route path="/realisations" element={<PageWrapper><Projects /></PageWrapper>} />
            <Route path="/realisations/:slug" element={<PageWrapper><ProjectDetailPage /></PageWrapper>} />
            <Route path="/realisations/:slug/video" element={<PageWrapper><ProjectVideoPage /></PageWrapper>} />
            <Route path="/jeux" element={<PageWrapper><Games /></PageWrapper>} />
            <Route path="/secteurs/:sectorSlug" element={<PageWrapper><SectorPage /></PageWrapper>} />
            <Route path="/jobs" element={<PageWrapper><JobsPage /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/a-propos" element={<PageWrapper><AboutPage /></PageWrapper>} />
            <Route path="/blog" element={<PageWrapper><BlogPage /></PageWrapper>} />
            <Route path="/blog/:slug" element={<PageWrapper><BlogArticlePage /></PageWrapper>} />
            <Route path="/policy" element={<PageWrapper><Policy /></PageWrapper>} />
            <Route path="/privacy-policy" element={<PageWrapper><PrivacyPolicy /></PageWrapper>} />
            <Route path="/cookie-policy" element={<PageWrapper><CookiePolicy /></PageWrapper>} />
            <Route path="/menu" element={<PageWrapper><MenuPage /></PageWrapper>} />
            <Route path="/auth" element={<PageWrapper><AuthPage /></PageWrapper>} />
            <Route path="/admin" element={<PageWrapper><AdminRoute /></PageWrapper>} />
            <Route path="/:slug" element={<PageWrapper><SeoLandingRoute /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
        </Routes>
      </Suspense>
      <FloatingContact />
    </>
  );
}
