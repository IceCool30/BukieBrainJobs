import type { Metadata } from 'next';
import NotificationsScreen from './NotificationsScreen';

export const metadata: Metadata = {
  title: 'Notifications',
  description:
    'View and manage service and booking notifications on BukieBrainJobs.',
};

export default function Page() {
  return <NotificationsScreen />;
}
