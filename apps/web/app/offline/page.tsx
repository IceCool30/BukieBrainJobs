import type { Metadata } from 'next';
import OfflineScreen from './OfflineScreen';

export const metadata: Metadata = {
  title: 'Offline page',
  description:
    'You are offline. Use this page while you have no connection; it reloads when you are back online.',
};

export default function Page() {
  return <OfflineScreen />;
}
