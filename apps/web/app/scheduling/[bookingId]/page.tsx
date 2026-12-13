import type { Metadata } from 'next';
import BookingIdScreen from './BookingIdScreen';

export const metadata: Metadata = {
  title: 'Booking Scheduling',
  description:
    'Confirm arrival windows, reschedule, and track dispatch for your booking on BukieBrainJobs.',
};

export default function Page({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return <BookingIdScreen params={params} />;
}
