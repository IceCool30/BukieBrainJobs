import type { Metadata } from 'next';
import BookingIdScreen from './BookingIdScreen';

export const metadata: Metadata = {
  title: 'On-Site Service',
  description:
    'Check in for an on-site service and share progress with the customer on BukieBrainJobs.',
};

export default function Page({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return <BookingIdScreen params={params} />;
}
