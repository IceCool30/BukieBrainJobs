import { Suspense } from 'react';
import type { Metadata } from 'next';
import BookingScreen from '../../components/BookingScreen';

export const metadata: Metadata = {
  title: 'Book a BrainWorker service',
  description:
    'Request a service and get quotes from vetted local professionals on BukieBrainJobs.',
};

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg)]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--amber)] border-t-transparent" />
        </div>
      }
    >
      <BookingScreen />
    </Suspense>
  );
}
