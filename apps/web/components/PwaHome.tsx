'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu } from 'lucide-react';
import { NIGERIAN_LOCATIONS } from '../lib/mock/homepage-data';
import { HomepageTitle, TradeSpotlight } from './TradeSpotlight';
import ServiceSearch, { type DiscoveryProps } from './ServiceSearch';
import PopularServices from './PopularServices';
import styles from './Spotlight.module.css';

function MobileHeader({ onOpenDrawer }: { onOpenDrawer: () => void }) {
  return (
    <div className="relative z-10 flex items-center justify-between px-5 pt-[max(.875rem,env(safe-area-inset-top))]">
      <Image src="/images/logo-icon.png" alt="BukieBrainJobs" width={44} height={44}
        className="h-11 w-11 rounded-xl object-contain shadow-xs" priority />
      <button type="button" onClick={onOpenDrawer} aria-label="Open menu" aria-haspopup="dialog"
        className="flex size-11 items-center justify-center rounded-full bg-[#0B0E13]/80 text-white shadow-sm hover:bg-[var(--amber-hover)]">
        <Menu className="size-5" aria-hidden />
      </button>
    </div>
  );
}

export default function PwaHome({ onOpenDrawer, ...props }: DiscoveryProps & { onOpenDrawer: () => void }) {
  const fallbackCity = useState(NIGERIAN_LOCATIONS[0]!);
  const city = props.cityState ?? fallbackCity;
  return (
    <>
      <section className={`${styles.mobile} bg-[#0B0E13]`}>
        <TradeSpotlight city={city[0].name} />
        <MobileHeader onOpenDrawer={onOpenDrawer} />
        <div className={styles.copy}>
          <HomepageTitle />
          <ServiceSearch {...props} cityState={city} mobile />
        </div>
      </section>
      <PopularServices mobile city={city[0].name} onSelectCategory={item => props.onSelectCategory?.(item, city[0].name)} />
    </>
  );
}
