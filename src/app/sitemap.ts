import type { MetadataRoute } from 'next';
import { getAllRoutes } from '@/lib/content';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...getAllRoutes(), '/blog', '/en/blog', '/es/blog', '/de/blog', '/it/blog'];
  const now = new Date();

  return routes.map((route) => {
    const path = route === '/' ? '/' : `${route}/`;
    const isHome = ['/', '/en', '/es', '/de', '/it'].includes(route);
    return {
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority: route === '/' ? 1.0 : isHome ? 0.9 : 0.8,
    };
  });
}

