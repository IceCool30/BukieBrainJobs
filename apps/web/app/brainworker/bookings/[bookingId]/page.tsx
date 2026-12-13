import type { Metadata } from 'next';
import BookingDetailScreen from './BookingDetailScreen';

export const metadata: Metadata = {
  title: 'Brainworker Booking Detail',
  description:
    'View and manage a single booking as a service provider on BukieBrainJobs.',
};

export default function Page({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return <BookingDetailScreen params={params} />;
}
