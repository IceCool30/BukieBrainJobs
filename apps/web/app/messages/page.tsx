import type { Metadata } from 'next';
import MessagesScreen from './MessagesScreen';

export const metadata: Metadata = {
  title: 'Messages',
  description:
    'Read and reply to messages with your booked services on BukieBrainJobs.',
};

export default function Page() {
  return <MessagesScreen />;
}
