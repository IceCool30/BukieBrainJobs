import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublicBrainWorkers, type PublicBrainWorker } from '../lib/mock/homepage-data';

type Props = { profileCity?: string | undefined };

function WorkerCard({ worker, profileCity }: Props & { worker: PublicBrainWorker }) {
  const query = profileCity ? `?city=${encodeURIComponent(profileCity)}` : '';
  return (
    <Link href={`/brainworkers/${worker.id}${query}`} aria-label={`View ${worker.name}'s profile`}
      className="group flex items-center gap-4 border-t border-[var(--rule)] py-5 sm:gap-6">
      <Image src={worker.avatarUrl} alt={`Portrait of ${worker.name}`} width={104} height={104}
        className="bbj-portrait size-[76px] shrink-0 rounded-[var(--outlier-radius-card)] object-contain sm:size-[104px]" />
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">{worker.name}</h3>
        <p className="text-sm text-[var(--text-muted)]">{worker.title} · {worker.location}</p>
        <p className="mt-1.5 text-sm font-semibold tabular-nums">From {worker.startingRate}</p>
      </div>
      <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-colors group-hover:text-[var(--amber)]" />
    </Link>
  );
}

export default function FeaturedBrainWorkers({ profileCity }: Props) {
  return (
    <section id="workers" className="market-section">
      <h2 className="mb-7">Featured BrainWorkers</h2>
      <div className="grid gap-x-[6%] lg:grid-cols-2">
        {getPublicBrainWorkers().map(worker => <WorkerCard key={worker.id} worker={worker} profileCity={profileCity} />)}
      </div>
    </section>
  );
}
