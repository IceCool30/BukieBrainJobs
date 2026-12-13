import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Lock,
} from 'lucide-react';
import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {
  AnimatedShieldCheck,
  AnimatedTick,
  AnimatedUserCheck,
} from '../../components/ui/AnimatedIcons';

export const metadata: Metadata = {
  title: 'Service guarantee',
  description: 'The BukieBrainJobs guarantee of verified services and bookings.',
};

const BOOKING_STEPS = [
  {
    title: 'Review the service and profile',
    description: 'Look through the service, starting price, and profile information before you move to the booking review.',
    icon: AnimatedUserCheck,
  },
  {
    title: 'Prepare the details that matter',
    description: 'Keep the scope, location, timing, and budget details ready for the next step.',
    icon: Lock,
  },
  {
    title: 'Keep a clear record',
    description: 'Keep the details you have reviewed together, then contact support if you need help.',
    icon: FileText,
  },
];

const BOOKING_CHECKS = [
  'Service details that fit the job you need done',
  'Starting price and budget details to consider',
  'The profile information shown for a BrainWorker',
];

export default function GuaranteePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] pt-[var(--header-height)] transition-colors duration-200">
        <section className="bg-[var(--strip-bg)] text-white">
          <div className="mx-auto grid max-w-[1280px] gap-6 px-4 pb-9 pt-8 sm:gap-8 sm:px-6 sm:pb-12 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8 lg:pb-14">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <div>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--strip-text)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--strip-bg)]"
              >
                <ArrowLeft className="h-4 w-4 text-[var(--amber)]" />
                Back to home
              </Link>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--nav-accent)] dark:text-[var(--brand-green)]">
              <AnimatedShieldCheck className="h-4 w-4 text-[var(--brand-green)]" />
              BukieGuarantee
            </div>
            <div className="space-y-4">
              <h1 className="max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
                Review the details before you move ahead.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--strip-text)] sm:text-base">
                Review the service, BrainWorker profile, and support options before you continue.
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

          <aside className="self-end rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xs p-5 shadow-xs sm:p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--nav-accent)] dark:text-[var(--brand-green)]">Before you book</p>
            <ul className="mt-3.5 space-y-3">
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

      <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--nav-accent)] dark:text-[var(--brand-green)]">What to review</p>
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">A simple way to prepare for the next step.</h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            BukieGuarantee brings the service and profile details together, so you can decide what to do next with a clearer picture.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {BOOKING_STEPS.map(({ title, description, icon: Icon }, index) => (
            <article key={title} className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] text-[var(--brand-green)]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xl font-bold text-[var(--text-muted)]/40">0{index + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-base font-bold tracking-tight text-[var(--text-main)] sm:text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--lead)] bg-[var(--card-bg)]">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-9 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.7fr)] lg:items-center lg:px-8 lg:py-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] text-[var(--brand-green)]">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">Take a moment to review.</h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Check the scope, starting price, location, and timing before you move to the next step.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--lead)] bg-[var(--tag-bg)] p-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-green)]">A clearer view</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-main)]">
              Use the booking preparation pages to keep the job details you have reviewed close at hand.
            </p>
          </div>
        </div>
      </section>

      <section id="verification" className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-xs sm:p-7">
          <div className="max-w-2xl space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-green-border)] bg-[var(--brand-green-dim)] text-[var(--brand-green)]">
              <AnimatedUserCheck className="h-5 w-5" />
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">Look through the profile details.</h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Check the service information shown on a BrainWorker profile alongside the job details before you continue.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--lead)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">Questions about the details you are reviewing? Contact support with what you already have.</p>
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
