import type { Metadata } from 'next';
import ProfileScreen from './ProfileScreen';

export const metadata: Metadata = {
  title: 'Brainworker Profile',
  description:
    'Manage your service profile, rates, and portfolio as a Brainworker on BukieBrainJobs.',
};

export default function Page() {
  return <ProfileScreen />;
}
