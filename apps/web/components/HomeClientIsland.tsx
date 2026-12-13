'use client';

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from './Navbar';
import PwaHome from './PwaHome';
import Footer from './Footer';
import HeroSection from './HeroSection';
import PartnerBar from './PartnerBar';
import PopularServices from './PopularServices';
import FeaturedBrainWorkers from './FeaturedBrainWorkers';
import HowItWorks from './HowItWorks';
import BottomCTA from './BottomCTA';
import FAQSection from './FAQSection';
import { SERVICE_CATEGORIES, ServiceCategory } from '../lib/mock/homepage-data';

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
    const matched = SERVICE_CATEGORIES.find((category) =>
      category.title.toLowerCase().includes(serviceQuery.toLowerCase()),
    );
    const details: { service?: string; city: string; categoryId?: string } = { city };
    if (serviceQuery) details.service = serviceQuery;
    if (matched) details.categoryId = matched.id;
    goToDiscovery(details);
  };

  const handleSelectCategory = (category: ServiceCategory, city?: string) => {
    goToDiscovery({
      service: category.title,
      categoryId: category.id,
      ...(city ? { city } : {}),
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] flex flex-col font-sans selection:bg-[var(--amber)] selection:text-[var(--brand-navy)] transition-colors duration-200">
      {/* Desktop header: full marketing header at md and up, outside standalone shells. */}
      <div className="block [@media(max-width:767px)]:hidden [@media(display-mode:standalone)]:hidden">
        <Navbar drawerOpenRef={drawerRef} hideOnPwa={false} />
      </div>

      {/* Mobile web / PWA header chrome: compact shell below md and in standalone display mode. */}
      <div className="hidden [@media(max-width:767px)]:block [@media(display-mode:standalone)]:block">
        <Navbar drawerOpenRef={drawerRef} hideOnPwa={true} />
      </div>

      <main className="flex-grow">
        {/* Desktop marketing tree: full marketing homepage at md and up, outside standalone shells. */}
        <div data-testid="homepage-desktop-tree" className="block [@media(max-width:767px)]:hidden [@media(display-mode:standalone)]:hidden">
          <HeroSection onSearchSubmit={handleSearchSubmit} onSelectCategory={handleSelectCategory} />
          <PartnerBar />
          <PopularServices onSelectCategory={handleSelectCategory} />
          <FeaturedBrainWorkers />
          <HowItWorks />
          <BottomCTA />
          <FAQSection />
        </div>

        {/* Mobile web / PWA tree: compact mobile homepage below md and in standalone display mode. */}
        <div data-testid="homepage-mobile-tree" className="hidden [@media(max-width:767px)]:block [@media(display-mode:standalone)]:block">
          <PwaHome
            onOpenDrawer={() => drawerRef.current?.()}
            onSelectCategory={handleSelectCategory}
            onSearchSubmit={handleSearchSubmit}
          />
        </div>
      </main>

      {/* Corporate footer. */}
      <Footer />
    </div>
  );
}
