import type { Metadata } from 'next';
import OnboardingScreen from './OnboardingScreen';

export const metadata: Metadata = {
  title: 'Brainworker Onboarding',
  description:
    'Complete your service profile and trade setup step by step on BukieBrainJobs.',
};

export default function Page() {
  return <OnboardingScreen />;
}
