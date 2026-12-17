'use client';

import { useState } from 'react';
import { NIGERIAN_LOCATIONS } from '../lib/mock/homepage-data';
import { HomepageTitle, TradeSpotlight } from './TradeSpotlight';
import ServiceSearch, { type DiscoveryProps } from './ServiceSearch';
import styles from './Spotlight.module.css';

export default function HeroSection(props: DiscoveryProps) {
  const fallbackCity = useState(NIGERIAN_LOCATIONS[0]!);
  const city = props.cityState ?? fallbackCity;
  return (
    <section className={`${styles.hero} bg-[#0B0E13]`}>
      <TradeSpotlight city={city[0].name} />
      <div className={styles.copy}>
        <HomepageTitle />
        <ServiceSearch {...props} cityState={city} />
      </div>
    </section>
  );
}
