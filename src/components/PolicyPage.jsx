import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SEO } from './SEO';
import { useTheme } from '../context/ThemeContext';
import { openCookieSettings } from '../utils/cookies';

const policies = [
  ['/privacy-policy', 'Confidentialité'],
  ['/cookie-policy', 'Cookies'],
  ['/policy', 'Mentions légales'],
];

export const PolicyPage = ({ path, title, description, children }) => {
  const { theme } = useTheme();
  const dark = theme === 'dark';

  return (
    <div className={`min-h-screen flex flex-col ${dark ? 'bg-[#050505] text-white' : 'bg-[#F5F5F7] text-black'}`}>
      <SEO path={path} title={`${title} | Optimum Tech`} description={description} robots="noindex, follow" />
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-24 pt-28 sm:px-6 md:pt-36">
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 opacity-80 md:text-lg">{description}</p>
        <nav aria-label="Informations légales" className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
          {policies.filter(([to]) => to !== path).map(([to, label]) => (
            <a key={to} href={`${to}/`} className="inline-flex min-h-11 items-center underline underline-offset-4">{label}</a>
          ))}
          <button type="button" onClick={openCookieSettings} data-analytics-ignore="true"
            className={`min-h-11 rounded-full px-5 ${dark ? 'bg-[#69b6ff] text-black' : 'bg-[#005db8] text-white'}`}>
            Modifier mes choix de cookies
          </button>
        </nav>
        <div className={`mt-8 divide-y rounded-[2rem] border px-5 sm:px-9 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 ${dark
          ? 'divide-white/10 border-white/10 bg-white/5 [&_a]:text-[#85c5ff]'
          : 'divide-black/10 border-black/10 bg-white [&_a]:text-[#0058a8]'}`}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export const PolicySection = ({ title, children }) => (
  <section className="py-7 sm:py-9">
    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
    <div className="mt-4 space-y-3 text-base leading-7 opacity-90">{children}</div>
  </section>
);
