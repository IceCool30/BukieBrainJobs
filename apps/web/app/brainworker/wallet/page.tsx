import type { Metadata } from 'next';
import WalletScreen from './WalletScreen';

export const metadata: Metadata = {
  title: 'Brainworker Wallet',
  description:
    'Track and manage your service provider earnings and payouts on BukieBrainJobs.',
};

export default function Page() {
  return <WalletScreen />;
}
