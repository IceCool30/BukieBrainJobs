'use client';

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from './Navbar';
import type { CityState } from './CityPicker';
import PwaHome from './PwaHome';
import Footer from './Footer';
import HeroSection from './HeroSection';
import PartnerBar from './PartnerBar';
import PopularServices from './PopularServices';
import FeaturedBrainWorkers from './FeaturedBrainWorkers';
import HowItWorks from './HowItWorks';
import BottomCTA from './BottomCTA';
import FAQSection from './FAQSection';
import { NIGERIAN_LOCATIONS, SERVICE_CATEGORIES, ServiceCategory } from '../lib/mock/homepage-data';

function useHomeCity(): CityState {
  const [city, setCity] = React.useState(NIGERIAN_LOCATIONS[0]!);
  React.useEffect(() => {
    try {
      const saved = sessionStorage.getItem('bbj_home_city');
      const match = NIGERIAN_LOCATIONS.find(item => item.id === saved && item.status === 'active');
      if (match) setCity(match);
    } catch {
      // Storage can be blocked. City selection still works in memory.
    }
  }, []);
  return [city, item => {
    setCity(item);
    try {
      sessionStorage.setItem('bbj_home_city', item.id);
    } catch {
      console.warn('The selected city could not be saved for this tab.');
    }
  }];
}

/**
 * Client island for the homepage.
 *
 * The server page (`app/page.tsx`) owns the route metadata. This island owns
 * the interactive chrome (navigation drawer ref and the discovery handlers)
 * and renders both the desktop marketing tree and the mobile web/PWA tree.
 * Responsive visibility is resolved with CSS media queries, including
 * `@media (display-mode: standalone)`, so the first client render already
 * matches the final layout and no post-hydration tree swap happens.
 */
export default function HomeClientIsland() {
  const router = useRouter();
  const cityState = useHomeCity();
  const [city] = cityState;
  const drawerRef = useRef<(() => void) | null>(null);

  const goToDiscovery = (details: { service?: string; city?: string; categoryId?: string }) => {
    const params = new URLSearchParams();
    if (details.service) params.set('q', details.service);
    if (details.city) params.set('city', details.city);
    if (details.categoryId) params.set('category', details.categoryId);
    const query = params.toString();
    router.push(query ? `/services?${query}` : '/services');
  };

  const handleSearchSubmit = (serviceQuery: string, location?: string) => {
    const city = location || 'Lagos';
    const matched = serviceQuery && SERVICE_CATEGORIES.find((category) =>
      category.title.toLowerCase().includes(serviceQuery.toLowerCase()),
    );
    const details: { service?: string; city: string; categoryId?: string } = { city };
    if (serviceQuery) details.service = serviceQuery;
    if (matched) details.categoryId = matched.id;
    goToDiscovery(details);
  };

  const handleSelectCategory = (category: ServiceCategory, selectedCity = city.name) => {
    goToDiscovery({
      service: category.title,
      categoryId: category.id,
      city: selectedCity,
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] flex flex-col font-sans selection:bg-[var(--amber)] selection:text-[var(--brand-navy)] transition-colors duration-200">
      {/* Desktop header: full marketing header at md and up, outside standalone shells. */}
      <div className="block [@media(max-width:767px)]:hidden [@media(display-mode:standalone)]:hidden">
        <Navbar />
      </div>

      {/* Mobile web / PWA header chrome: compact shell below md and in standalone display mode. */}
      <div className="hidden [@media(max-width:767px)]:block [@media(display-mode:standalone)]:block">
        <Navbar drawerOpenRef={drawerRef} hideOnPwa={true} />
      </div>

      <main className="flex-grow">
        {/* Desktop marketing tree: full marketing homepage at md and up, outside standalone shells. */}
        <div data-testid="homepage-desktop-tree" className="block [@media(max-width:767px)]:hidden [@media(display-mode:standalone)]:hidden">
          <HeroSection cityState={cityState} onSearchSubmit={handleSearchSubmit} onSelectCategory={handleSelectCategory} />
          <PopularServices city={city.name} onSelectCategory={handleSelectCategory} />
        </div>

        {/* Mobile web / PWA tree: compact mobile homepage below md and in standalone display mode. */}
        <div data-testid="homepage-mobile-tree" className="hidden [@media(max-width:767px)]:block [@media(display-mode:standalone)]:block">
          <PwaHome
            cityState={cityState}
            onOpenDrawer={() => drawerRef.current?.()}
            onSelectCategory={handleSelectCategory}
            onSearchSubmit={handleSearchSubmit}
          />
        </div>

        <PartnerBar />
        <FeaturedBrainWorkers profileCity={city.name} />
        <HowItWorks />
        <BottomCTA city={city.name} />
        <FAQSection />
      </main>

      {/* Corporate footer. */}
      <Footer />
    </div>
  );
}
