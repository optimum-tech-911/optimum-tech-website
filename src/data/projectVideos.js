import { caseStudyProjects } from './projects.js';
import { buildCanonicalUrl, schemaIds } from './schema.js';
import { siteMeta } from './siteMeta.js';

export const projectVideoPath = (slug) => `/realisations/${slug}/video`;

export const videoProjects = caseStudyProjects.filter((project) => project.walkthrough?.src);

export const buildProjectVideoSchema = (project) => {
  const { title, description, src, poster, uploadDate, durationSeconds } = project.walkthrough;
  const url = buildCanonicalUrl(projectVideoPath(project.slug));

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${url}#video`,
    url,
    name: title,
    description,
    thumbnailUrl: new URL(poster, siteMeta.url).href,
    contentUrl: new URL(src, siteMeta.url).href,
    uploadDate,
    duration: `PT${durationSeconds}S`,
    publisher: { '@id': schemaIds.organization },
  };
};
