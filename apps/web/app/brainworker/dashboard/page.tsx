import type { Metadata } from 'next';
import DashboardScreen from './DashboardScreen';

export const metadata: Metadata = {
  title: 'Brainworker Dashboard',
  description:
    'Manage your operational dashboard, leads, and bookings as a service provider on BukieBrainJobs.',
};

export default function Page() {
  return <DashboardScreen />;
}
