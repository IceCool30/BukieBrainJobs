import type { Metadata } from 'next';
import BookingIdScreen from './BookingIdScreen';

export const metadata: Metadata = {
  title: 'Booking Completion',
  description:
    'Finish your booking and confirm service completion on BukieBrainJobs.',
};

export default function Page({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return <BookingIdScreen params={params} />;
}
