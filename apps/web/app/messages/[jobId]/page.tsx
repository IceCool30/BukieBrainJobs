import type { Metadata } from 'next';
import JobIdScreen from './JobIdScreen';

export const metadata: Metadata = {
  title: 'Job Messages',
  description:
    'Chat with your BrainWorker about the booked service on BukieBrainJobs.',
};

export default function Page({
  params,
}: {
  params?: Promise<{ jobId: string }>;
}) {
  return <JobIdScreen {...(params ? { params } : {})} />;
}
