import type { Metadata } from 'next';
import ServicesScreen from './ServicesScreen';

export const metadata: Metadata = {
  title: 'Brainworker Services',
  description:
    'Manage your service catalog and rates as a verified service provider on BukieBrainJobs.',
};

export default function Page() {
  return <ServicesScreen />;
}
