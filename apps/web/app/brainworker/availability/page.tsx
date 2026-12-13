import type { Metadata } from 'next';
import AvailabilityScreen from './AvailabilityScreen';

export const metadata: Metadata = {
  title: 'Brainworker Availability',
  description:
    'Manage your availability and coverage as a verified service provider on BukieBrainJobs.',
};

export default function Page() {
  return <AvailabilityScreen />;
}
