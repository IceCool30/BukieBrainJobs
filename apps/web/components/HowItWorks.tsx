'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatedTick } from './ui/AnimatedIcons';

const steps = [
  ['Find a service', 'Choose the service you need and the city where you need it. You can also post a job and ask for quotes.', 'craft.webp'],
  ['Compare BrainWorkers', 'Check each profile for the services offered, location and starting rate. Read the reviews before you decide.', 'trade.webp'],
  ['Agree on the details', 'Confirm what the job covers, how much it costs and when the BrainWorker will arrive.', 'service-electrical.jpg'],
  ['Review the work', 'Follow updates in your booking. Check the finished work before you approve payment, or raise a dispute if something is wrong.', 'home-service.webp'],
] as const;

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <section id="how-it-works" className="market-section grid items-center gap-7 border-t border-[var(--lead)] md:grid-cols-2 md:gap-[7%]">
      <div>
        <h2 className="mb-5">Before you book</h2>
        {steps.map(([title, detail], i) => (
          <div key={title} className="border-b border-[var(--rule)]">
            <button className="flex w-full items-center gap-3 py-5 text-left font-display text-xl font-bold"
              type="button" aria-expanded={i === active} aria-disabled={i === active} onClick={() => setActive(i)}>
              <AnimatedTick className="size-5 shrink-0 text-[var(--brand-green)]" delayMs={i * 60} />
              <span className="flex-1">{title}</span>
              {active === i ? <Minus size={19} aria-hidden /> : <Plus size={19} aria-hidden />}
            </button>
            {active === i && <p className="max-w-md pb-6 text-[var(--text-muted)]">{detail}</p>}
          </div>
        ))}
      </div>
      <div className="relative aspect-[5/3] overflow-hidden rounded-[var(--outlier-radius-card)] md:aspect-[6/5]">
        <Image src={`/images/${steps[active]![2]}`} alt="" fill sizes="(max-width: 768px) 92vw, 45vw" className="bbj-photo bbj-photo-wide object-cover object-[center_36%]" />
      </div>
    </section>
  );
}
