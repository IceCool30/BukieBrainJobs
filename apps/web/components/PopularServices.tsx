'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, type ServiceCategory } from '../lib/mock/homepage-data';
import ServiceCategoryRail from './ServiceCategoryRail';

interface Props {
  onSelectCategory?: ((category: ServiceCategory) => void) | undefined;
  mobile?: boolean;
  city?: string;
}

function ServiceCard({ category, onSelectCategory }: Props & { category: ServiceCategory }) {
  return (
    <button type="button" onClick={() => onSelectCategory?.(category)}
      className="service-print group text-left focus-visible:ring-2 focus-visible:ring-[var(--amber)]">
      <span className="relative block aspect-[5/4] overflow-hidden rounded-[var(--outlier-radius-card)] bbj-photo">
        <Image src={category.photoUrl} alt="" fill sizes="(max-width: 767px) 46vw, 24vw" className="object-cover" />
      </span>
      <span className="mt-2.5 flex items-start justify-between gap-1 font-display text-base font-extrabold leading-snug tracking-tight md:text-xl">
        {category.title}<ArrowUpRight className="hidden size-5 shrink-0 sm:block" aria-hidden />
      </span>
      <span className="mt-1.5 block text-sm text-[var(--text-muted)] tabular-nums">From {category.startingPrice}</span>
    </button>
  );
}

export default function PopularServices({ onSelectCategory, mobile, city }: Props) {
  return (
    <section id={mobile ? 'mobile-services' : 'services'} className="market-section">
      <div className="flex items-center justify-between gap-2 mb-5 md:mb-7">
        <h2>Browse services</h2>
        <Link href={city ? `/services?city=${encodeURIComponent(city)}` : '/services'} className="inline-flex items-center gap-2 text-sm font-semibold min-h-11 hover:underline underline-offset-4">
          {mobile ? 'View all' : 'View all services'} <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <div className="grid grid-cols-2 items-start gap-x-4 gap-y-7 md:grid-cols-4 md:gap-x-6 md:gap-y-9">
        {SERVICE_CATEGORIES.slice(0, mobile ? 6 : undefined).map(category => (
          <ServiceCard key={category.id} category={category} onSelectCategory={onSelectCategory} />
        ))}
      </div>
      {mobile && <div className="mt-5"><ServiceCategoryRail onSelectCategory={onSelectCategory} /></div>}
    </section>
  );
}
