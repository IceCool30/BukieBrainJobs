import type { Metadata } from 'next';
import BookingIdScreen from './BookingIdScreen';

export const metadata: Metadata = {
  title: 'Booking Receipt',
  description: 'View and print your service booking receipt on BukieBrainJobs.',
};

export default function Page() {
  return <BookingIdScreen />;
}
