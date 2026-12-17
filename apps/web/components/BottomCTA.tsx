import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function BottomCTA({ city }: { city: string }) {
  return (
    <section className="bg-[var(--card-bg)] border-y border-[var(--lead)]">
      <div className="market-section flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2>Book a BrainWorker</h2>
          <p className="mt-3 text-[var(--text-muted)]">Choose a service or <Link href="/post-job" className="underline underline-offset-4 text-[var(--text-main)]">post a job</Link> to compare quotes in your area.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold">
          <Link href={`/services?city=${encodeURIComponent(city)}`} className="outlier-pill-button flex items-center gap-3 rounded-full px-6 py-4 bg-[var(--outlier-coral)] text-[var(--brand-navy)]">
            Find a service <ArrowRight size={18} aria-hidden />
          </Link>
          <Link href="/brainworker/register" className="flex min-h-11 items-center gap-2 hover:underline">Become a BrainWorker <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
