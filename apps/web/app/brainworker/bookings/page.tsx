import type { Metadata } from 'next';
import BookingsScreen from './BookingsScreen';

export const metadata: Metadata = {
  title: 'Brainworker Bookings',
  description: 'Manage and track your provider bookings on BukieBrainJobs.',
};

export default function Page() {
  return <BookingsScreen />;
}
