import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PortfolioProjectCard } from '../components/PortfolioProjectCard';
import { SEO } from '../components/SEO';
import { useTheme } from '../context/ThemeContext';
import { getProjectsByCategory } from '../data/projects';
import { buildCanonicalUrl, buildCollectionPageSchema } from '../data/schema';
import { siteMeta } from '../data/siteMeta';

const path = '/jeux';
const title = 'Jeux vidéo Optimum Tech | Monaco Rush, MC Pao et L’Aventure de Boubou';
const description = 'Découvrez les jeux vidéo développés par Optimum Tech : l’arcade Monaco Rush, le jeu de plateforme MC Pao et le jeu éducatif 3D L’Aventure de Boubou.';
const games = getProjectsByCategory('games');

const schema = {
  ...buildCollectionPageSchema({ path, title, description }),
  dateModified: '2026-11-27',
  mainEntity: {
    '@type': 'ItemList',
    name: 'Jeux vidéo Optimum Tech',
    itemListElement: games.map((game, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: game.title,
      url: buildCanonicalUrl('/realisations/' + game.slug),
    })),
  },
};

export const Games = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const pageTheme = isDark ? 'bg-[#050505] text-white' : 'bg-[#F5F5F7] text-black';
  const introTheme = isDark ? 'text-white/70' : 'text-black/70';

  return (
    <div className={'ux-page min-h-screen ' + pageTheme}>
      <SEO
        path={path}
        title={title}
        description={description}
        image={siteMeta.url + '/projects/selected/monaco-rush.webp'}
        imageAlt="Capture du jeu Monaco Rush"
        schema={schema}
      />
      <Navbar />

      <main className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-6 md:pt-36">
        <div className="pointer-events-none absolute -right-28 top-16 h-[30rem] w-[34rem] rounded-full bg-[#0A84FF]/10 blur-[120px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <Breadcrumbs items={[
            { label: 'Accueil', to: '/' },
            { label: 'Réalisations', to: '/realisations' },
            { label: 'Jeux vidéo' },
          ]} />

          <header className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Jeux vidéo Optimum Tech</h1>
              <p className={'mt-4 max-w-2xl text-base leading-8 md:text-lg ' + introTheme}>
                De l’arcade automobile jouable sur navigateur au jeu de plateforme en pixel art et à l’aventure éducative en 3D.
              </p>
            </div>
            <a
              href="https://gmk.optimumtech.fr/"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0568C9] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#055BB0]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Jouer à GMK Monaco Rush
            </a>
          </header>

          <section className="mt-9" aria-labelledby="game-projects-title">
            <h2 id="game-projects-title" className="sr-only">Nos réalisations jeux vidéo</h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {games.map((game) => (
                <PortfolioProjectCard key={game.id} project={game} compact />
              ))}
            </div>
            <Link
              to="/realisations/chez-redouane-coiffeur"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0576e6] hover:underline dark:text-[#79b7ff]"
            >
              Voir l’arcade intégrée au site Chez Redouane
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};
