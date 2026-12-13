'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  Menu,
  MapPin,
  ChevronDown,
  X,
  History,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  ServiceCategory,
  NIGERIAN_LOCATIONS,
  NigerianLocation,
} from '../lib/mock/homepage-data';
import PartnerBar from './PartnerBar';
import FeaturedBrainWorkers from './FeaturedBrainWorkers';
import HowItWorks from './HowItWorks';
import FAQSection from './FAQSection';
import ServiceCategoryRail from './ServiceCategoryRail';
import BottomCTA from './BottomCTA';

interface PwaHomeProps {
  onOpenDrawer: () => void;
  onSearchSubmit?: (service: string, location: string) => void;
  onSelectCategory?: (category: ServiceCategory, city: string) => void;
}

const SYNONYM_MAP: Record<string, string[]> = {
  generator: ['gen', 'generator', 'nepa', 'changeover', 'mikano', 'perkins', 'firman', 'sumec', 'diesel', 'petrol', 'avr', 'oil change'],
  ac: ['ac', 'air conditioner', 'cooling', 'chiller', 'split unit', 'gas refill', 'r410', 'r22', 'standing ac', 'compressor'],
  solar: ['solar', 'inverter', 'battery', 'light', 'panel', 'backup', 'mppt', 'lithium'],
  plumbing: ['plumber', 'plumbing', 'pipe', 'leak', 'tank', 'overhead tank', 'pumping machine', 'pressure pump', 'water', 'tap', 'toilet', 'drain'],
  cleaning: ['clean', 'cleaning', 'fumigation', 'post tenant', 'house paint', 'deep clean', 'scrub', 'post-construction', 'janitorial'],
  tv: ['tv', 'television', 'dstv', 'gotv', 'dish', 'wall mount', 'cable', 'bracket'],
  electrical: ['electric', 'electrician', 'wiring', 'fuse', 'breaker', 'short circuit', 'socket', 'switch', 'light fitting'],
  carpentry: ['carpenter', 'carpentry', 'wood', 'furniture', 'door', 'lock', 'cabinet', 'wardrobe'],
};

const TRENDING_SEARCHES = [
  'Generator Servicing',
  'AC Gas Recharge',
  'Solar Inverter Setup',
  'Plumbing & Water Tanks',
  'Deep Cleaning',
  'DSTV Dish Mounting',
];

export default function PwaHome({
  onOpenDrawer,
  onSearchSubmit,
  onSelectCategory,
}: PwaHomeProps) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['AC Gas Refill', 'Mikano Generator']);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [selectedLocation, setSelectedLocation] = useState<NigerianLocation>(
    NIGERIAN_LOCATIONS[0] || {
      id: 'lagos',
      name: 'Lagos',
      state: 'Lagos State',
      status: 'active',
      popularArea: 'Ikeja / Lekki / VI',
    }
  );
  const [locationOpen, setLocationOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [servicesVisible, setServicesVisible] = useState(false);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bbj_recent_searches');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecentSearches(parsed.slice(0, 5));
        }
      }
    } catch {
      // safe fallback
    }
  }, []);

  useEffect(() => {
    const target = servicesRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setServicesVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (searchContainerRef.current?.contains(event.target as Node)) return;
      setSearchOpen(false);
      setLocationOpen(false);
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const getMatched = (q: string): ServiceCategory[] => {
    const clean = q.trim().toLowerCase();
    if (!clean) return SERVICE_CATEGORIES.slice(0, 5);

    return SERVICE_CATEGORIES.filter((c) => {
      const matchTitle = c.title.toLowerCase().includes(clean);
      const matchSub = c.popularServices.some((s) => s.toLowerCase().includes(clean));
      let matchSyn = false;
      for (const [key, synonyms] of Object.entries(SYNONYM_MAP)) {
        if (
          (c.id.includes(key) || c.title.toLowerCase().includes(key)) &&
          synonyms.some((syn) => syn.includes(clean) || clean.includes(syn))
        ) {
          matchSyn = true;
          break;
        }
      }
      return matchTitle || matchSub || matchSyn;
    });
  };

  const matched = getMatched(query);

  const handleSelectLocation = (loc: NigerianLocation) => {
    setLocationOpen(false);
    setSearchOpen(false);
    setSelectedLocation(loc);
  };

  const saveRecentSearch = (term: string) => {
    if (!term.trim()) return;
    setRecentSearches((items) => {
      const updated = [term, ...items.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 5);
      try {
        localStorage.setItem('bbj_recent_searches', JSON.stringify(updated));
      } catch {
        // safe fallback
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('bbj_recent_searches');
    } catch {
      // safe fallback
    }
  };

  const executeSearch = (term = query) => {
    const finalQuery = term.trim() || 'All Services';
    saveRecentSearch(finalQuery);
    setSearchOpen(false);
    setLocationOpen(false);

    const exact = SERVICE_CATEGORIES.find((category) => category.title.toLowerCase() === finalQuery.toLowerCase());
    if (exact) {
      onSelectCategory?.(exact, selectedLocation.name);
      return;
    }
    onSearchSubmit?.(finalQuery, selectedLocation.name);
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const selected = matched[highlightedIndex];
    if (selected) {
      setQuery(selected.title);
      executeSearch(selected.title);
      return;
    }
    executeSearch();
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setSearchOpen(false);
      event.currentTarget.blur();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((index) => (index < matched.length - 1 ? index + 1 : 0));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((index) => (index > 0 ? index - 1 : matched.length - 1));
    }
  };


  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] pb-12 transition-colors duration-200">
      {/* Compact photo-governed mobile hero */}
      <section className="relative min-h-[340px] pb-6 bg-[#0B0E13]">
        <Image
          src="/images/hero-portrait-1920.png"
          alt="BukieBrainJobs BrainWorkers at work"
          fill
          priority
          className="object-cover object-[78%_52%]"
        />
        {/* Obsidian dark overlays preserving face illumination */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0B0E13] via-[#0B0E13]/70 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E13]/75 via-[#0B0E13]/30 to-transparent pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
          <div className="flex items-center">
            <Image
              src="/images/logo-icon.png"
              alt="BukieBrainJobs"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl object-contain shadow-xs"
              priority
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenDrawer}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--amber)] text-[var(--brand-navy)] shadow-sm transition-colors duration-200 ease-[var(--ease-ui-out)] hover:bg-[var(--amber-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Hero Title & Mobile Search */}
        <div className="relative z-10 px-4 pt-8 text-left space-y-3">
          <h1 className="font-display font-extrabold text-lg leading-snug tracking-tight text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.55)]">
            Book a skilled local or remote worker in minutes or find flexible work that pays what you are worth only on{' '}
            <span className="text-[#2FE896]">BukieBrainJobs.</span>
          </h1>

          <div ref={searchContainerRef} className="relative">
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-col items-stretch gap-1.5 rounded-2xl border border-white/20 bg-[#161B22]/95 backdrop-blur-md p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] ring-4 ring-white/10"
            >
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 h-4 w-4 shrink-0 text-slate-400" />
                <input
                  ref={searchInputRef}
                  id="pwa-search-input"
                  name="searchQuery"
                  aria-label="Search for a service"
                  aria-autocomplete="list"
                  aria-controls={query.trim() ? 'pwa-service-suggestions' : undefined}
                  aria-activedescendant={
                    highlightedIndex >= 0 ? `pwa-service-option-${matched[highlightedIndex]?.id}` : undefined
                  }
                  aria-expanded={searchOpen && !locationOpen}
                  role="combobox"
                  type="text"
                  autoComplete="off"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setHighlightedIndex(-1);
                    setLocationOpen(false);
                    setSearchOpen(true);
                  }}
                  onFocus={() => {
                    setLocationOpen(false);
                    setSearchOpen(true);
                  }}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="What service do you need?"
                  className="h-11 w-full rounded-xl bg-transparent pl-10 pr-8 text-sm font-medium text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setHighlightedIndex(-1);
                      setLocationOpen(false);
                      setSearchOpen(true);
                      searchInputRef.current?.focus();
                    }}
                    className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:text-white"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex gap-1.5">
                <div className="relative min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setLocationOpen((open) => !open);
                    }}
                    aria-expanded={locationOpen}
                    aria-controls="pwa-location-options"
                    className="flex h-11 w-full items-center justify-between gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white transition-colors duration-200 ease-[var(--ease-ui-out)] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2FE896]" />
                    <span className="truncate">{selectedLocation.name}</span>
                    <ChevronDown className="h-3 w-3 shrink-0 text-slate-400" />
                  </button>

                  {locationOpen && (
                    <div
                      id="pwa-location-options"
                      role="listbox"
                      aria-label="Choose a location"
                      className="absolute left-0 top-full z-[60] mt-2 w-full min-w-56 rounded-xl border border-white/15 bg-[#161B22] py-2 shadow-2xl text-white"
                    >
                      <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Available locations
                      </div>
                      {NIGERIAN_LOCATIONS.filter((location) => location.status === 'active').map((location) => (
                        <button
                          key={location.id}
                          type="button"
                          onClick={() => handleSelectLocation(location)}
                          role="option"
                          aria-selected={selectedLocation.id === location.id}
                          className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium transition-colors duration-200 ease-[var(--ease-ui-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 ${
                            selectedLocation.id === location.id
                              ? 'bg-white/10 font-bold text-white'
                              : 'text-slate-300 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-green)]" />
                            {location.name}
                          </span>
                          <span className="text-[10px] text-slate-400">{location.popularArea}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="outlier-pill-button flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--outlier-coral)] px-5 text-xs font-bold text-[#001A41] shadow-md transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-ui-out)] hover:bg-[var(--outlier-coral-hover)] active:opacity-90 font-mono uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                >
                  <span>Search</span>
                  <ArrowRight className="h-4 w-4 text-[var(--brand-navy)]" />
                </button>
              </div>
            </form>

            {searchOpen && !locationOpen && (
              <div
                id="pwa-service-suggestions"
                role={query.trim() ? 'listbox' : undefined}
                aria-label={query.trim() ? 'Service suggestions' : undefined}
                className="motion-popover relative z-50 mt-2 max-h-[320px] space-y-3 overflow-y-auto rounded-2xl border border-white/15 bg-[#161B22] p-3 shadow-2xl text-white"
              >
                {!query.trim() && (
                  <div className="space-y-3">
                    {recentSearches.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <History className="h-3.5 w-3.5" />
                            Recent searches
                          </span>
                          <button
                            type="button"
                            onClick={clearRecentSearches}
                            className="text-[10px] lowercase text-slate-400 hover:text-white cursor-pointer"
                          >
                            Clear
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => {
                                setQuery(term);
                                executeSearch(term);
                              }}
                              className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors duration-200 ease-[var(--ease-ui-out)] hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5 border-t border-white/10 pt-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        <TrendingUp className="h-3.5 w-3.5 text-[#2FE896]" />
                        Services to explore
                      </div>
                      <div className="grid gap-1.5">
                        {TRENDING_SEARCHES.slice(0, 4).map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setQuery(term);
                              executeSearch(term);
                            }}
                            className="flex items-center justify-between rounded-xl border border-transparent p-2 text-left text-xs font-medium text-slate-200 transition-colors duration-200 ease-[var(--ease-ui-out)] hover:border-white/10 hover:bg-white/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
                          >
                            <span className="truncate">{term}</span>
                            <ArrowRight className="h-3 w-3 shrink-0 text-slate-400" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {query.trim() && (
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Matching services
                    </div>
                    {matched.length === 0 ? (
                      <div className="px-3 py-4 text-center text-xs text-slate-400">
                        We couldn&apos;t find a close match for &quot;{query}&quot;. Search to browse the services shown here.
                      </div>
                    ) : (
                      matched.map((category, index) => (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => {
                            setQuery(category.title);
                            setSearchOpen(false);
                            onSelectCategory?.(category, selectedLocation.name);
                          }}
                          id={`pwa-service-option-${category.id}`}
                          role="option"
                          aria-selected={highlightedIndex === index}
                          className={`motion-press flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 ease-[var(--ease-ui-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 ${
                            highlightedIndex === index
                              ? 'bg-white/10 font-semibold text-white'
                              : 'text-slate-200 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/5">
                            <Image src={category.photoUrl} alt={category.title} fill sizes="40px" className="object-cover" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-bold text-white">{category.title}</span>
                            <span className="block truncate text-[11px] text-slate-400">
                              {category.popularServices.slice(0, 2).join(' · ')}
                            </span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block text-xs font-extrabold text-[#2FE896]">From {category.startingPrice}</span>
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          <p className="ml-auto max-w-[310px] pt-1 text-right text-xs font-medium leading-snug text-slate-100 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">
            Find a BrainWorker for the job, or offer your skills for work that respects your time.
          </p>
        </div>
      </section>

      <PartnerBar compact />

      {/* Popular Services Grid */}
      <div ref={servicesRef} className={`motion-reveal px-4 pt-6${servicesVisible ? ' is-visible' : ''}`}>
        <div className="motion-reveal-item">
          <ServiceCategoryRail onSelectCategory={(category) => onSelectCategory?.(category, selectedLocation.name)} />
        </div>

        <div className="motion-reveal-item flex items-baseline justify-between pt-5">
          <h2 className="font-display font-bold text-base text-[var(--text-main)]">Browse services</h2>
          <Link href="/services" className="motion-press text-sm font-semibold text-[var(--brand-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4">
          {SERVICE_CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory?.(cat, selectedLocation.name)}
              className="motion-press motion-reveal-item group text-left block rounded-2xl active:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-[var(--lead)] bg-[var(--card-bg)] shadow-sm">
                <Image
                  src={cat.photoUrl}
                  alt={cat.title}
                  fill
                  sizes="50vw"
                  className="object-cover transition-transform duration-[180ms] group-active:scale-[1.035]"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-[var(--card-bg)]/90 backdrop-blur-xs border border-[var(--lead)] px-2 py-1 text-[10px] font-semibold text-[var(--text-main)] shadow-sm">
                  From {cat.startingPrice}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-xs font-bold leading-snug text-[var(--text-main)]">{cat.title}</p>
            </button>
          ))}
        </div>
      </div>

      <FeaturedBrainWorkers profileCity={selectedLocation.name} />
      <HowItWorks />
      <BottomCTA />
      <FAQSection />
    </div>
  );
}
