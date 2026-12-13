import type { Metadata } from 'next';
import ServicesScreen from './ServicesScreen';

export const metadata: Metadata = {
  title: 'Find trusted service providers',
  description:
    'Browse service categories and get quotes from local providers on BukieBrainJobs.',
};

export default function Page() {
  return <ServicesScreen />;
}
