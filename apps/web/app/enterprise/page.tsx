import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Layers,
  Users,
} from 'lucide-react';
import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'BukieBrainJobs for enterprises',
  description:
    'Workforce, vendor, and management solutions for growing businesses on BukieBrainJobs.',
};

const FOCUS_POINTS = [
  {
    icon: Building2,
    title: 'Estates and facilities',
    description: 'For recurring work across buildings, units, and shared spaces.',
  },
  {
    icon: Users,
    title: 'Teams and BrainWorkers',
    description: 'For teams that need a clearer way to coordinate service work with BrainWorkers.',
  },
  {
    icon: Layers,
    title: 'Clearer oversight',
    description: 'A simpler view of requests, costs, and completed work as the service grows.',
  },
];

export default function EnterprisePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] pt-[var(--header-height)] transition-colors duration-200">
        <section className="relative isolate min-h-[480px] overflow-hidden border-b border-[var(--lead)] sm:min-h-[580px] transition-colors">
          <Image
            src="/images/enterprise-cityscape-backdrop.jpg"
            alt="Modern business buildings in a city district"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[64%_48%] sm:object-center"
          />

          <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 pb-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[var(--nav-accent)] backdrop-blur-xs">
                <Building2 className="h-3.5 w-3.5" />
                Enterprise
              </div>
              <Link
                href="/services"
                className="motion-press inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-bold text-white backdrop-blur-xs transition-colors duration-200 ease-[var(--ease-ui-out)] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                Explore services
                <ArrowRight className="h-4 w-4 text-[var(--nav-accent)]" />
              </Link>
            </div>

          <div className="flex min-h-[408px] items-end py-8 sm:min-h-[508px] sm:py-14">
            <div className="max-w-xl rounded-2xl border border-white/20 bg-black/60 backdrop-blur-xs p-6 shadow-lg sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--nav-accent)]">
                <Building2 className="h-3.5 w-3.5" />
                BukieBrainJobs for business
              </div>
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Business services for recurring work.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] sm:text-lg">
                Coordinate recurring maintenance across properties, teams, and locations with one clear service workflow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end lg:gap-16">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-green)]">Built for recurring work</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
              A simpler way to manage recurring work.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-[var(--text-muted)]">
            Manage property operations, facility needs, and ongoing service coordination in one place.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {FOCUS_POINTS.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] p-5 shadow-[0_12px_30px_rgba(0,26,65,0.05)] sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nav-accent)]/60 bg-[#EAF7EF] text-[var(--brand-green)]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-main)]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--lead)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-main)]">Need a service now?</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
              Explore the services shown for the work you need done today.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <Link
              href="/services"
              className="outlier-pill-button motion-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--amber)] px-6 text-sm font-bold text-[var(--brand-navy)] transition-colors hover:bg-[var(--amber-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 hover:scale-[1.02] active:scale-[0.98]"
            >
              Browse services
              <ArrowRight className="h-4 w-4 text-[var(--brand-navy)]" aria-hidden="true" />
            </Link>
            <Link
              href="/"
              className="motion-press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-main)] transition-colors hover:border-[var(--rule)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}
