import type { MetadataRoute } from 'next';
import { FEATURED_PROJECTS, SITE_URL } from '@/data/portfolio';
import { WRITING_ARTICLES } from '@/data/writing';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = FEATURED_PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const writingRoutes: MetadataRoute.Sitemap = WRITING_ARTICLES.map((article) => ({
    url: `${SITE_URL}/writing/${article.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...writingRoutes];
}
