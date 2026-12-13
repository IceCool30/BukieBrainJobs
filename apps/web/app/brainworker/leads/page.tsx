import type { Metadata } from 'next';
import LeadsScreen from './LeadsScreen';

export const metadata: Metadata = {
  title: 'Brainworker Leads',
  description:
    'Review job leads and share your availability with customers on BukieBrainJobs.',
};

export default function Page() {
  return <LeadsScreen />;
}
