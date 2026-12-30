import type { MetadataRoute } from 'next';
import { FEATURED_PROJECTS, SITE_URL } from '@/data/portfolio';
import { DESIGN_PROJECTS } from '@/data/design';
import { MOBILE_APPS } from '@/data/mobile';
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

  const designRoutes: MetadataRoute.Sitemap = DESIGN_PROJECTS.map((design) => ({
    url: `${SITE_URL}/design/${design.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const appRoutes: MetadataRoute.Sitemap = MOBILE_APPS.map((app) => ({
    url: `${SITE_URL}/apps/${app.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes, ...appRoutes, ...designRoutes, ...writingRoutes];
}
