import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AnimatedShieldCheck, AnimatedTick } from '../../components/ui/AnimatedIcons';

export const metadata: Metadata = {
  title: 'Service guarantee',
  description: 'The BukieBrainJobs guarantee of verified services and bookings.',
};

const BOOKING_STEPS = [
  {
    title: 'Review the service and profile',
    description: 'Check that the BrainWorker offers the service you need in your area. Read the reviews for similar jobs.',
  },
  {
    title: 'Prepare the details that matter',
    description: 'Describe the work, where it needs to happen and when you’re available. Add photos if they help explain the job.',
  },
  {
    title: 'Keep a clear record',
    description: 'Keep the agreed price, the work it covers and any changes in your booking messages.',
  },
];

const BOOKING_CHECKS = [
  'What the service covers',
  'What’s included in the price',
  'Who will do the work',
];

export default function GuaranteePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] pt-[var(--header-height)] transition-colors duration-200">
        <section className="bg-[var(--strip-bg)] text-white">
          <div className="mx-auto grid max-w-[1280px] gap-6 px-5 pb-9 pt-8 sm:gap-8 sm:px-6 sm:pb-12 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(340px,41%)] lg:px-8 lg:pb-14">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <div>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 rounded-full py-1.5 text-xs font-semibold text-[var(--strip-text)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--strip-bg)]"
              >
                <ArrowLeft className="h-4 w-4 text-[var(--amber)]" />
                Back to home
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--nav-accent)] dark:text-[var(--brand-green)]">
              <AnimatedShieldCheck className="h-4 w-4 text-[var(--brand-green)]" />
              BukieGuarantee
            </div>
            <div className="space-y-4">
              <h1 className="max-w-xl font-display text-4xl font-extrabold tracking-[-.04em] leading-[1.02] sm:text-6xl text-white">
                Review the details before you move ahead.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--strip-text)] sm:text-base">
                Before you book, agree on the work, the price and the date with your BrainWorker.
              </p>
            </div>
            <div>
              <Link
                href="/services"
                className="outlier-pill-button motion-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--amber)] px-6 py-3 text-sm font-bold text-[#001A41] transition-colors hover:bg-[var(--amber-hover)] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--strip-bg)] hover:scale-[1.02] active:scale-[0.98]"
              >
                Find a service
                <ArrowRight className="h-4 w-4 text-[#001A41]" />
              </Link>
            </div>
          </div>

          <aside className="self-center">
            <Image src="/images/home-service.webp" alt="A professional checking that a shelf is level" width={660} height={350}
              className="bbj-photo bbj-photo-wide mb-5 w-full aspect-[2/1] lg:aspect-[5/3] object-cover rounded-[var(--outlier-radius-card)]" />
            <ul className="space-y-3 lg:pl-4">
              {BOOKING_CHECKS.map((item, idx) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-white">
                  <AnimatedTick delayMs={idx * 90} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">Before you book</h2>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {BOOKING_STEPS.map(({ title, description }) => (
            <article key={title} className="border-t border-[var(--rule)] py-5 sm:pr-6 sm:py-6">
              <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--lead)] bg-[var(--card-bg)]">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-5 py-9 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.7fr)] lg:items-center lg:px-8 lg:py-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">What does the starting price cover?</h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              A starting price is an estimate. Ask for the full cost of your job, including any materials and travel.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--lead)] bg-[var(--tag-bg)] p-5">
            <p className="text-sm leading-relaxed text-[var(--text-main)]">
              If the scope changes, agree on the new cost before the extra work starts.
            </p>
          </div>
        </div>
      </section>

      <section id="verification" className="scroll-mt-20 mx-auto max-w-[1280px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="py-2">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">Check the BrainWorker’s profile</h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Check the name, location and trade on the profile against your booking. If the details don’t match, contact support before work starts.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--lead)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">Need help with a booking? Include your booking reference if you have one.</p>
          <a
            href="mailto:support@bukiebrainjobs.ng"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-bold text-[var(--brand-green)] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
          >
            Contact support
            <ArrowRight className="h-4 w-4 text-[var(--brand-green)]" />
          </a>
        </div>
      </footer>
    </main>
    <Footer />
    </>
  );
}
