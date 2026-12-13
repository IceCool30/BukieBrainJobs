import type { MetadataRoute } from 'next';
import { metadata } from './layout';

const baseUrl = metadata.metadataBase ?? new URL('https://bukie-brain-jobs.vercel.app');

// BBJ-AUD-132: sitemap includes only public marketing routes.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/',
    '/jobs',
    '/services',
    '/book',
    '/enterprise',
    '/guarantee',
    '/privacy',
    '/terms',
    '/post-job',
    '/login',
    '/register',
  ];

  return routes.map((route) => ({ url: new URL(route, baseUrl).toString() }));
}
