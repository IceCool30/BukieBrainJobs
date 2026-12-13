import type { Metadata } from 'next';
import RegisterScreen from './RegisterScreen';

export const metadata: Metadata = {
  title: 'Register as a Brainworker',
  description:
    'Create a service provider account and start offering verified work on BukieBrainJobs.',
};

export default function Page() {
  return <RegisterScreen />;
}
