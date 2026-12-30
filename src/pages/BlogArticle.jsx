import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, Target } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO.jsx';
import { useTheme } from '../context/ThemeContext';
import { getBlogPostBySlug, indexableBlogPosts } from '../data/blogPosts';
import { buildCanonicalUrl } from '../data/schema';
import { editorialTeam, resourceTopics, siteMeta } from '../data/siteMeta';
import { NotFoundPage } from './NotFound';

const formatDate = (date) =>
  new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));

export const BlogArticlePage = () => {
  const { theme } = useTheme();
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedPosts = indexableBlogPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .slice(0, 3);
  const articleLinks = resourceTopics
    .flatMap((topic) => topic.links)
    .filter((href) => href !== `/blog/${post.slug}`)
    .slice(0, 4)
    .map((href) => indexableBlogPosts.find((item) => `/blog/${item.slug}` === href))
    .filter(Boolean);
  const commercialLinksBySlug = {
    'site-internet-professionnel-entreprise-france-2026': [
      { to: '/realisations/le-petit-bougiote/', label: 'Le menu numérique du Petit Bougiote' },
      { to: '/realisations/the-porters/video/', label: 'Voir la démonstration de The Porters' },
      { to: '/creation-site-web/', label: 'Création de site web professionnel' },
    ],
    'combien-coute-creation-site-web-professionnel-france': [
      { to: '/realisations/the-porters/', label: 'The Porters, simulateur et éditeur de contenu' },
      { to: '/creation-site-web/', label: 'Création de site web professionnel' },
    ],
    'site-vitrine-ou-web-app-que-choisir-pour-son-activite': [
      { to: '/creation-site-web', label: 'Création de site web professionnel' },
      { to: '/application-web-sur-mesure', label: 'Développement d’application web sur mesure' },
      { to: '/logiciel-sur-mesure', label: 'Logiciel sur mesure et outil métier' },
      { to: '/realisations/kabamana', label: 'Exemple de plateforme : Kabamana' },
    ],
    'comment-choisir-son-agence-web-beziers-pieges': [
      { to: '/agence-web-herault', label: 'Création de site internet dans l’Hérault' },
      { to: '/creation-site-web-montpellier', label: 'Création de site web à Montpellier' },
      { to: '/realisations', label: 'Examiner nos réalisations' },
    ],
    'application-web-sur-mesure-rentable-entreprises': [
      { to: '/application-web-sur-mesure', label: 'Application web sur mesure pour entreprise' },
      { to: '/logiciel-sur-mesure', label: 'Logiciel sur mesure et outil métier' },
      { to: '/realisations/kabamana', label: 'Exemple de plateforme : Kabamana' },
    ],
    'automatisation-intelligence-artificielle-gagner-temps-chiffre-affaires': [
      { to: '/automatisation-ia', label: 'Automatisation IA utile pour entreprise' },
      { to: '/logiciel-sur-mesure', label: 'Outil métier et logiciel sur mesure' },
    ],
    'comment-une-entreprise-locale-transforme-son-site-en-demandes-de-contact': [
      { to: '/site-internet-entreprise-locale', label: 'Site internet pour entreprise locale' },
      { to: '/creation-site-web', label: 'Création de site web professionnel' },
    ],
    'etre-trouve-google-entreprise-locale-france': [
      { to: '/site-internet-entreprise-locale', label: 'Site internet pour entreprise locale' },
      { to: '/referencement-seo', label: 'Référencement SEO local' },
    ],
    'seo-local-entreprise-ce-qu-il-faut-vraiment-comprendre': [
      { to: '/referencement-seo', label: 'Référencement SEO local' },
      { to: '/site-internet-entreprise-locale', label: 'Site internet pour entreprise locale' },
    ],
    'google-business-profile-et-site-web-comment-les-deux-travaillent-ensemble': [
      { to: '/site-internet-entreprise-locale', label: 'Site internet pour entreprise locale' },
      { to: '/creation-site-web', label: 'Création de site web professionnel' },
    ],
    'cabinet-dentaire-site-moderne-attirer-plus-de-patients': [
      { to: '/site-internet-dentiste', label: 'Site internet pour dentiste et cabinet dentaire' },
    ],
    'cabinet-medical-site-professionnel-inspirer-confiance': [
      { to: '/site-internet-medecin', label: 'Site internet pour médecin et cabinet médical' },
    ],
  };
  const commercialLinks = commercialLinksBySlug[post.slug] || [];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: 'fr-FR',
    mainEntityOfPage: buildCanonicalUrl(`/blog/${post.slug}`),
    image: post.image ? `${siteMeta.url}${post.image}` : `${siteMeta.url}/apple-touch-icon.png`,
    author: {
      '@type': 'Organization',
      name: editorialTeam.name,
      url: buildCanonicalUrl('/a-propos'),
    },
    publisher: {
      '@id': `${siteMeta.url}/#organization`,
    },
    keywords: [post.targetKeyword, post.category, 'Optimum Tech'],
  };

  return (
    <div
      className={`ux-page flex min-h-screen flex-col transition-colors duration-500 ${
        theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#F5F5F7] text-black'
      }`}
    >
      <SEO
        path={`/blog/${post.slug}`}
        title={`${post.title} | Optimum Tech`}
        description={post.description}
        image={post.image ? `${siteMeta.url}${post.image}` : undefined}
        imageAlt={post.heroTitle}
        robots={post.noindex ? 'noindex, follow' : undefined}
        type="article"
        schema={articleSchema}
        publishedTime={post.publishedAt}
        modifiedTime={post.updatedAt || post.publishedAt}
      />
      <Navbar />

      <main className="flex-1 px-5 pb-20 pt-28 sm:px-6 md:pt-32">
        <article className="mx-auto max-w-5xl">
          <Link
            to="/blog"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              theme === 'dark'
                ? 'border-white/10 bg-white/5 text-white/80 hover:bg-white/10'
                : 'border-black/10 bg-white/70 text-black/75 hover:bg-white'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au blog
          </Link>

          <div
            className={`mt-6 overflow-hidden rounded-[1.75rem] border md:rounded-[2.5rem] ${
              theme === 'dark'
                ? 'border-white/10 bg-white/5'
                : 'border-black/10 bg-white/80 shadow-xl'
            }`}
          >
            {post.image && (
              <div className="relative h-[280px] overflow-hidden md:h-[420px]">
                <img
                  src={post.image}
                  alt={post.heroTitle}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${post.heroTheme}`} />
              </div>
            )}
            <div className={`bg-gradient-to-br ${post.heroTheme} px-6 py-10 md:px-10 md:py-14`}>
              <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A84FF]">
                <span>{post.category}</span>
              </div>
              <h1 className="max-w-4xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-6xl">{post.title}</h1>
              <p className={`mt-5 max-w-3xl text-base leading-8 md:text-xl ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`}>
                {post.description}
              </p>
              <div className={`mt-6 flex flex-wrap gap-5 text-sm ${theme === 'dark' ? 'text-white/68' : 'text-black/68'}`}>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  Mis à jour le {formatDate(post.updatedAt || post.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  {post.readTime}
                </span>
                <span>Par {editorialTeam.name}</span>
              </div>
            </div>

            <div
              className={`grid gap-6 border-t px-6 py-6 md:grid-cols-[1fr_280px] md:px-10 md:py-8 ${
                theme === 'dark' ? 'border-white/10' : 'border-black/5'
              }`}
            >
              <div>
                <p className={`text-lg leading-8 ${theme === 'dark' ? 'text-white/78' : 'text-black/78'}`}>
                  {post.excerpt}
                </p>
              </div>
              <aside
                className={`rounded-[1.6rem] border p-5 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-black/20'
                    : 'border-black/10 bg-black/5'
                }`}
              >
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A84FF]">
                  <Target className="h-4 w-4" />
                  À qui s’adresse ce guide ?
                </div>
                <p className={`mt-3 text-sm leading-7 ${theme === 'dark' ? 'text-white/75' : 'text-black/75'}`}>
                  {post.audience}
                </p>
                <div className={`mt-5 text-xs uppercase tracking-[0.16em] ${theme === 'dark' ? 'text-white/45' : 'text-black/45'}`}>
                  Contact
                </div>
                <a href={siteMeta.phoneHref} className="mt-2 block text-sm font-medium text-[#0A84FF]">
                  {siteMeta.phone}
                </a>
              </aside>
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="min-w-0 space-y-10">
              <section
                className={`rounded-[2rem] border p-6 md:p-8 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-white/5'
                    : 'border-black/10 bg-white/80 shadow-lg'
                }`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0A84FF]">
                  Ce que vous allez comprendre
                </p>
                <div className={`mt-5 grid gap-4 md:grid-cols-2 ${theme === 'dark' ? 'text-white/76' : 'text-black/76'}`}>
                  {post.sections.slice(0, 4).map((section) => (
                    <div
                      key={section.heading}
                      className={`rounded-[1.5rem] border p-4 ${
                        theme === 'dark' ? 'border-white/10 bg-black/20' : 'border-black/10 bg-black/5'
                      }`}
                    >
                      <p className="text-sm font-medium leading-7">{section.heading}</p>
                    </div>
                  ))}
                </div>
              </section>

              {post.sections.map((section) => (
                <section
                  key={section.heading}
                  className={`rounded-[2rem] border p-6 md:p-8 ${
                    theme === 'dark'
                      ? 'border-white/10 bg-white/5'
                      : 'border-black/10 bg-white/80 shadow-lg'
                  }`}
                >
                  <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{section.heading}</h2>
                  <div className={`mt-5 space-y-5 text-base leading-8 ${theme === 'dark' ? 'text-white/76' : 'text-black/76'}`}>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets?.length ? (
                    <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-8">
                      {section.bullets.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ) : null}
                  {section.table ? (
                    <div className="mt-6 overflow-x-auto rounded-xl border border-current/10">
                      <table className="w-full text-left text-sm leading-7">
                        <caption className="px-4 py-3 text-left font-semibold">{section.table.caption}</caption>
                        <thead>
                          <tr className={theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}>
                            {section.table.headers.map((header) => <th key={header} scope="col" className="px-4 py-3">{header}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map(([label, detail]) => (
                            <tr key={label} className="border-t border-current/10">
                              <th scope="row" className="px-4 py-3 font-medium">{label}</th>
                              <td className="px-4 py-3">{detail}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ))}

              <section
                className={`rounded-[2rem] border p-6 md:p-8 ${
                  theme === 'dark'
                    ? 'border-[#0A84FF]/20 bg-[#0A84FF]/10'
                    : 'border-[#0A84FF]/15 bg-[#0A84FF]/8 shadow-lg'
                }`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0A84FF]">
                  Passer à l’action
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
                  Le bon dispositif digital doit être utile avant d’être impressionnant
                </h2>
                <p className={`mt-4 max-w-3xl text-base leading-8 ${theme === 'dark' ? 'text-white/78' : 'text-black/78'}`}>
                  {post.cta}
                </p>
                <div className="mt-6">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-3 rounded-full bg-[#0A84FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0A84FF]/90"
                    >
                      Envoyer un message
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={siteMeta.phoneHref}
                      className={`inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-semibold transition ${
                        theme === 'dark'
                          ? 'border-white/10 bg-white/5 text-white hover:bg-white/10'
                          : 'border-black/10 bg-white/70 text-black hover:bg-white'
                      }`}
                    >
                      Nous appeler
                    </a>
                  </div>
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <div
                className={`rounded-[2rem] border p-5 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-white/5'
                    : 'border-black/10 bg-white/80 shadow-lg'
                }`}
              >
                <p className={`text-sm uppercase tracking-[0.18em] ${theme === 'dark' ? 'text-white/45' : 'text-black/45'}`}>
                  Articles liés
                </p>
                <div className="mt-4 space-y-4">
                  {relatedPosts.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/blog/${item.slug}`}
                      className={`block rounded-[1.5rem] border p-4 transition ${
                        theme === 'dark'
                          ? 'border-white/10 bg-black/20 hover:border-[#0A84FF]/30'
                          : 'border-black/10 bg-black/5 hover:border-[#0A84FF]/30'
                      }`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0A84FF]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-7">{item.title}</h3>
                    </Link>
                  ))}
                </div>
              </div>

              {commercialLinks.length ? (
                <div
                  className={`rounded-[2rem] border p-5 ${
                    theme === 'dark'
                      ? 'border-white/10 bg-white/5'
                      : 'border-black/10 bg-white/80 shadow-lg'
                  }`}
                >
                  <p className={`text-sm uppercase tracking-[0.18em] ${theme === 'dark' ? 'text-white/45' : 'text-black/45'}`}>
                    Pages utiles
                  </p>
                  <div className="mt-4 space-y-3">
                    {commercialLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block rounded-[1.4rem] border px-4 py-4 transition ${
                          theme === 'dark'
                            ? 'border-white/10 bg-black/20 hover:border-[#0A84FF]/30'
                            : 'border-black/10 bg-black/5 hover:border-[#0A84FF]/30'
                        }`}
                      >
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div
                className={`rounded-[2rem] border p-5 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-white/5'
                    : 'border-black/10 bg-white/80 shadow-lg'
                }`}
              >
                <p className={`text-sm uppercase tracking-[0.18em] ${theme === 'dark' ? 'text-white/45' : 'text-black/45'}`}>
                  À lire ensuite
                </p>
                <div className="mt-4 space-y-3">
                  {articleLinks.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/blog/${item.slug}`}
                      className={`block rounded-[1.4rem] border px-4 py-4 transition ${
                        theme === 'dark'
                          ? 'border-white/10 bg-black/20 hover:border-[#0A84FF]/30'
                          : 'border-black/10 bg-black/5 hover:border-[#0A84FF]/30'
                      }`}
                    >
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};
