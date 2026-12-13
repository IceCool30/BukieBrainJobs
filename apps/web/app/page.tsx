import type { Metadata } from 'next';
import HomeClientIsland from '../components/HomeClientIsland';

export const metadata: Metadata = {
  title: 'BukieBrainJobs | Find trusted local BrainWorkers',
  description:
    'Explore local service categories, prepare booking details, and find flexible work with BukieBrainJobs.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'BukieBrainJobs | Find trusted local BrainWorkers',
    description: 'Explore local service categories and flexible work with BukieBrainJobs.',
    images: ['/images/og-banner-1200x630.png'],
    type: 'website',
    locale: 'en_NG',
    siteName: 'BukieBrainJobs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BukieBrainJobs | Find trusted local BrainWorkers',
    description: 'Explore local service categories and flexible work with BukieBrainJobs.',
    images: ['/images/og-banner-1200x630.png'],
  },
};

export default function CustomerHomepage() {
  return <HomeClientIsland />;
}
