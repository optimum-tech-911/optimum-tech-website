import React from 'react';
import { ArrowLeft, Check, ExternalLink, Play } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactActions } from '../components/ContactActions';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProjectPreview } from '../components/ProjectPreview';
import { SEO } from '../components/SEO';
import { useTheme } from '../context/ThemeContext';
import { getProjectBySlug, PROJECT_STATUS, projectCaseStudies } from '../data/projects';
import { buildCanonicalUrl, buildWebPageSchema, schemaIds } from '../data/schema';
import { siteMeta } from '../data/siteMeta';
import { NotFoundPage } from './NotFound';

const detailSections = [
  ['Le contexte', 'context'],
  ['Le besoin', 'problem'],
  ['La réponse', 'solution'],
  ['Le résultat recherché', 'outcome'],
];

const ProjectWalkthrough = ({ title, walkthrough, theme }) => {
  const { src, poster, linkedinUrl, description, label = 'Le projet en vidéo', width = 1600, height = 1080 } = walkthrough;

  return (
    <section
      id="demonstration"
      aria-labelledby="project-walkthrough-title"
      className={`mt-12 grid scroll-mt-28 items-center gap-6 rounded-[2rem] border p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10 ${
        theme === 'dark' ? 'border-white/10 bg-white/[0.045]' : 'border-black/10 bg-white shadow-lg shadow-black/[0.03]'
      }`}
    >
      <div>
        <h2 id="project-walkthrough-title" className="text-2xl font-bold tracking-tight md:text-3xl">
          {label}
        </h2>
        {description && (
          <p id="project-walkthrough-description" className={`mt-3 text-base leading-7 ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`}>
            {description}
          </p>
        )}
        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 ${theme === 'dark' ? 'text-[#66afff] hover:text-white' : 'text-[#056aca] hover:text-[#034989]'}`}
          >
            Voir la publication LinkedIn
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
      <video
        className="block h-auto w-full rounded-2xl bg-black"
        src={src}
        poster={poster}
        width={width}
        height={height}
        controls
        preload="none"
        playsInline
        aria-label={`Démonstration de ${title}`}
        aria-describedby={description ? 'project-walkthrough-description' : undefined}
      >
        <a href={src}>Ouvrir la vidéo de {title}</a>
      </video>
    </section>
  );
};

const ProjectGallery = ({ gallery, theme }) => (
  <section className="mt-12" aria-labelledby="project-gallery-title">
    <h2 id="project-gallery-title" className="text-2xl font-bold tracking-tight md:text-3xl">{gallery.title}</h2>
    <p className={`mt-3 max-w-3xl text-base leading-7 ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`}>
      {gallery.description}
    </p>
    <div className={`mt-6 grid gap-4 ${gallery.images.length > 1 ? 'sm:grid-cols-2' : ''}`}>
      {gallery.images.map(({ src, alt, width, height, caption }) => (
        <figure key={src} className={`flex flex-col overflow-hidden rounded-[1.5rem] border p-4 md:p-5 ${
          theme === 'dark' ? 'border-white/10 bg-white/[0.04]' : 'border-black/10 bg-white'
        }`}>
          <a href={src} target="_blank" rel="noopener noreferrer" className="rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A84FF]">
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-auto max-h-[26rem] w-auto max-w-full rounded-xl object-contain"
            />
          </a>
          <figcaption className={`mt-4 text-sm ${theme === 'dark' ? 'text-white/65' : 'text-black/65'}`}>
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
);

export const ProjectDetailPage = () => {
  const { slug } = useParams();
  const { theme } = useTheme();
  const project = getProjectBySlug(slug);

  if (!project) return <NotFoundPage />;

  const caseStudy = projectCaseStudies[project.id];
  const status = PROJECT_STATUS[project.status];
  const path = `/realisations/${project.slug}`;
  const heading = caseStudy.title || project.title;
  const pageTitle = caseStudy.title || `${project.title} : étude de cas`;
  const title = `${pageTitle} | Optimum Tech`;
  const walkthrough = project.walkthrough?.src ? project.walkthrough : null;
  const description = caseStudy.metaDescription || project.description;
  const primaryAction = caseStudy.primaryAction ?? (project.url ? { href: project.url, label: 'Voir le projet' } : null);
  const externalAction = /^https?:\/\//.test(primaryAction?.href ?? '');
  const isPlatform = project.category === 'apps' || project.showcase?.group === 'platforms';
  const defaultServices = project.category === 'health' ? [
    ['/site-internet-dentiste', 'Création de site internet pour dentiste', 'Soins, informations pratiques et parcours de contact adaptés aux patients.'],
    ['/referencement-seo', 'Référencement local du cabinet', 'Structurer les pages utiles et relier le site à votre présence locale.'],
  ] : isPlatform ? [
    ['/application-web-sur-mesure', 'Création de plateforme web', 'Comptes, parcours, catalogue et espaces clients selon votre activité.'],
    ['/logiciel-sur-mesure', 'Développement de logiciel métier', 'Dossiers, tableaux de bord et outils adaptés aux utilisateurs.'],
  ] : [
    ['/creation-site-web', 'Création de site internet sur mesure', 'Design, contenus et parcours pour présenter votre activité et recevoir des demandes.'],
    ['/site-internet-entreprise-locale', 'Site pour entreprise locale', 'Services, informations pratiques et prise de contact pour vos clients.'],
  ];
  const relatedServices = caseStudy.relatedServices ?? defaultServices;

  return (
    <div className={`ux-page min-h-screen ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#F5F5F7] text-black'}`}>
      <SEO
        path={path}
        title={title}
        description={description}
        image={`${siteMeta.url}${project.image}`}
        imageAlt={`Aperçu de ${project.title}, réalisation Optimum Tech`}
        schema={{
          ...buildWebPageSchema({ path, title, description, dateModified: project.updatedAt || '2026-10-02' }),
          mainEntity: {
            '@type': 'CreativeWork',
            '@id': `${buildCanonicalUrl(path)}#project`,
            name: project.title,
            description: project.description,
            ...(project.url ? { url: new URL(project.url, siteMeta.url).href } : {}),
            image: `${siteMeta.url}${project.image}`,
            creator: { '@id': schemaIds.organization },
          },
          relatedLink: relatedServices.map(([url]) => buildCanonicalUrl(url)),
        }}
      />
      <Navbar />

      <main className="px-5 pb-20 pt-28 sm:px-6 md:pt-36">
        <article className="mx-auto max-w-7xl">
          <Breadcrumbs items={[
            { label: 'Accueil', to: '/' },
            { label: 'Réalisations', to: '/realisations' },
            { label: project.title },
          ]} />

          <header className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <div>
              <Link to="/realisations" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0576e6] hover:text-[#0A84FF]">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Toutes les réalisations
              </Link>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#0A84FF]/30 bg-[#0A84FF]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0A84FF]">
                  {project.sector}
                </span>
                <span className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
                  theme === 'dark' ? 'border-white/10 bg-white/5 text-white/60' : 'border-black/10 bg-white text-black/60'
                }`}>
                  {status.label}
                </span>
              </div>
              <h1 className="mt-5 text-4xl font-bold tracking-[-0.05em] sm:text-5xl md:text-7xl">{heading}</h1>
            </div>
            <div>
              <p className={`text-lg leading-8 md:text-xl ${theme === 'dark' ? 'text-white/65' : 'text-black/65'}`}>
                {project.description}
              </p>
              {(primaryAction || walkthrough) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {primaryAction && (
                    <a
                      href={primaryAction.href}
                      target={externalAction ? '_blank' : undefined}
                      rel={externalAction ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0576e6]"
                    >
                      {primaryAction.label}
                      {externalAction ? <ExternalLink className="h-4 w-4" aria-hidden="true" /> : null}
                    </a>
                  )}
                  {walkthrough && (
                    <a
                      href="#demonstration"
                      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-bold transition hover:border-[#0A84FF]/50 ${
                        theme === 'dark' ? 'border-white/15 bg-white/5 text-white' : 'border-black/10 bg-white text-black'
                      }`}
                    >
                      Voir la démonstration
                      <Play className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </header>

          {caseStudy.gallery && <ProjectGallery gallery={caseStudy.gallery} theme={theme} />}

          {walkthrough ? (
            <ProjectWalkthrough title={project.title} walkthrough={walkthrough} theme={theme} />
          ) : (
            <section className="mt-12" aria-label={`Aperçu de ${project.title}`}>
              <ProjectPreview project={project} />
            </section>
          )}

          <section className="mt-20 grid gap-5 md:grid-cols-2">
            {detailSections.map(([label, key]) => (
              <div key={key} className={`rounded-[2rem] border p-7 md:p-8 ${
                theme === 'dark' ? 'border-white/10 bg-white/[0.045]' : 'border-black/10 bg-white shadow-lg shadow-black/[0.03]'
              }`}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0576e6]">{label}</p>
                <p className={`mt-4 text-base leading-8 md:text-lg ${theme === 'dark' ? 'text-white/72' : 'text-black/72'}`}>
                  {caseStudy[key]}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <div className={`rounded-[2rem] border p-7 md:p-9 ${
              theme === 'dark' ? 'border-white/10 bg-white/[0.045]' : 'border-black/10 bg-white shadow-lg shadow-black/[0.03]'
            }`}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0576e6]">Fonctionnalités clés</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">Une expérience pensée autour de l’usage</h2>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {caseStudy.features.map((feature) => (
                  <li key={feature} className={`flex items-start gap-3 rounded-2xl p-4 ${theme === 'dark' ? 'bg-black/25' : 'bg-black/[0.035]'}`}>
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0A84FF]/15 text-[#0576e6]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-6">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className={`rounded-[2rem] border p-7 md:p-9 ${
              theme === 'dark' ? 'border-white/10 bg-[#0d1524]' : 'border-blue-200 bg-blue-50'
            }`}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0576e6]">Socle technique</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {caseStudy.technologies.map((technology) => (
                  <span key={technology} className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                    theme === 'dark' ? 'border-white/10 bg-white/5 text-white/70' : 'border-black/10 bg-white text-black/70'
                  }`}>
                    {technology}
                  </span>
                ))}
              </div>
              <p className={`mt-8 text-sm leading-7 ${theme === 'dark' ? 'text-white/55' : 'text-black/55'}`}>
                La sélection technique est adaptée au besoin réel du projet, à sa maintenance et à son évolution.
              </p>
            </aside>
          </section>

          {walkthrough && project.url && project.category !== 'games' && (
            <section className="mt-14" aria-labelledby="project-preview-title">
              <h2 id="project-preview-title" className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">Aperçu du site</h2>
              <ProjectPreview project={project} />
            </section>
          )}

          <section className="mt-14" aria-labelledby="project-services-title">
            <h2 id="project-services-title" className="text-2xl font-bold tracking-tight md:text-3xl">
              {project.category === 'games' ? 'À découvrir aussi' : 'Les services pour construire votre projet'}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {relatedServices.map(([url, label, description]) => (
                <Link key={url} to={url} className={`rounded-2xl border p-6 transition hover:border-[#0A84FF]/50 ${theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white'}`}>
                  <h3 className="text-lg font-bold">{label}</h3>
                  <p className={`mt-3 text-sm leading-7 ${theme === 'dark' ? 'text-white/65' : 'text-black/65'}`}>{description}</p>
                </Link>
              ))}
            </div>
            <p className={`mt-5 text-sm leading-7 ${theme === 'dark' ? 'text-white/65' : 'text-black/65'}`}>
              Vous préparez un projet dans l’Hérault ? Découvrez notre accompagnement pour la{' '}
              <Link to="/creation-site-web-montpellier" className="font-semibold text-[#0576e6] underline underline-offset-4">création de site web à Montpellier</Link>.
            </p>
          </section>

          <section className={`mt-14 rounded-[2.5rem] border p-8 text-center md:p-12 ${
            theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white shadow-xl'
          }`}>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0576e6]">Un besoin similaire ?</p>
            <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Construisons une solution adaptée à votre activité.
            </h2>
            <ContactActions includeContactPage className="mt-8 justify-center" />
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};
