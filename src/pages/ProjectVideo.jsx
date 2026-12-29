import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ProjectVideoPlayer } from '../components/ProjectVideoPlayer';
import { SEO } from '../components/SEO';
import { useTheme } from '../context/ThemeContext';
import { buildProjectVideoSchema, projectVideoPath, videoProjects } from '../data/projectVideos';
import { buildWebPageSchema } from '../data/schema';
import { NotFoundPage } from './NotFound';

export const ProjectVideoPage = () => {
  const { slug } = useParams();
  const { theme } = useTheme();
  const project = videoProjects.find((item) => item.slug === slug);

  if (!project) return <NotFoundPage />;

  const projectPath = `/realisations/${project.slug}/`;
  const path = projectVideoPath(project.slug);
  const video = buildProjectVideoSchema(project);
  const title = `${video.name} en vidéo | Optimum Tech`;
  const { description } = video;

  return (
    <div className={`ux-page min-h-screen ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#F5F5F7] text-black'}`}>
      <SEO
        path={path}
        title={title}
        description={description}
        image={video.thumbnailUrl}
        imageAlt={`Aperçu de la vidéo de ${project.title}`}
        schema={[
          {
            ...buildWebPageSchema({ path, title, description }),
            mainEntity: { '@id': video['@id'] },
          },
          video,
        ]}
      />
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-6 md:pt-28">
        <Breadcrumbs items={[
          { label: 'Accueil', to: '/' },
          { label: 'Réalisations', to: '/realisations/' },
          { label: project.title, to: projectPath },
          { label: 'Vidéo' },
        ]} />
        <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl">{video.name}</h1>
        <ProjectVideoPlayer
          title={video.name}
          walkthrough={project.walkthrough}
          descriptionId="project-video-description"
          preload="metadata"
        />
        <p id="project-video-description" className={`mt-5 max-w-3xl text-base leading-7 ${theme === 'dark' ? 'text-white/75' : 'text-black/75'}`}>
          {description}
        </p>
        <Link
          to={projectPath}
          className={`mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 ${theme === 'dark' ? 'text-[#66afff]' : 'text-[#056aca]'}`}
        >
          Lire l’étude de cas de {project.title}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </main>
      <Footer />
    </div>
  );
};
