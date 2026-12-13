import type { Metadata } from 'next';
import VerificationStatusScreen from './VerificationStatusScreen';

export const metadata: Metadata = {
  title: 'Verification Status',
  description:
    'Check your service provider verification progress on BukieBrainJobs.',
};

export default function Page() {
  return <VerificationStatusScreen />;
}
