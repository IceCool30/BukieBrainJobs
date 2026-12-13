import type { MetadataRoute } from 'next';
import { metadata } from './layout';

// BBJ-AUD-132: allow the public marketing routes, disallow everything else.
export default function robots(): MetadataRoute.Robots {
  const base = metadata.metadataBase;
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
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
        ],
        disallow: [
          '/dashboard',
          '/profile',
          '/notifications',
          '/messages',
          '/onsite',
          '/receipt',
          '/scheduling',
          '/disputes',
          '/completion',
          '/verify',
          '/forgot-password',
          '/reset-password',
          '/offline',
          '/brainworker',
          '/brainworkers',
          '/job',
        ],
      },
    ],
    ...(base ? { host: base.host } : {}),
  };
}
