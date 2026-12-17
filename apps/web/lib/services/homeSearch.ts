import { SERVICE_CATEGORIES, type ServiceCategory } from '../mock/homepage-data';
import { matchesService, normalizeSearchQuery } from './index';

const aliases: Record<string, string[]> = {
  generator: ['gen', 'nepa', 'changeover', 'mikano', 'perkins', 'firman', 'sumec', 'diesel', 'petrol', 'avr', 'oil change', 'rewinding'],
  ac: ['ac', 'air conditioner', 'cooling', 'chiller', 'split unit', 'gas refill', 'r410', 'r22', 'standing ac', 'compressor'],
  electrical: ['solar', 'inverter', 'battery', 'light', 'panel', 'backup', 'mppt', 'lithium', 'tubular', 'electrician', 'wiring', 'fuse', 'breaker', 'short circuit', 'socket', 'switch', 'light fitting', 'conduit'],
  plumbing: ['plumber', 'pipe', 'leak', 'tank', 'pumping machine', 'pressure pump', 'water', 'tap', 'toilet', 'drain', 'borehole'],
  cleaning: ['fumigation', 'post tenant', 'house paint', 'deep clean', 'scrub', 'post-construction', 'janitorial'],
  'tv-mounting': ['tv', 'television', 'dstv', 'gotv', 'dish', 'wall mount', 'cable', 'bracket', 'satellite', 'cctv'],
  carpentry: ['carpenter', 'wood', 'furniture', 'door', 'lock', 'cabinet', 'wardrobe', 'kitchen cabinet'],
};

export function suggestions(query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return SERVICE_CATEGORIES.slice(0, 4);
  const words = ` ${term.replace(/[^a-z0-9]+/g, ' ')} `;
  return SERVICE_CATEGORIES.filter(category => matchesService(category, term) ||
    aliases[category.id]?.some(alias => alias.startsWith(term) || words.includes(` ${alias} `)));
}

export function selectedService(term: string): ServiceCategory | undefined {
  const matches = suggestions(term);
  const exact = matches.find(item => item.title.toLowerCase() === term.toLowerCase());
  const only = matches.length === 1 && matches[0];
  // The catalogue does not recognize local aliases such as “borehole”.
  return exact ?? (only && !matchesService(only, term) ? only : undefined);
}

const historyKey = 'bbj_recent_searches';

export function readHistory(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(historyKey) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.map(normalizeSearchQuery).filter(term => term && term !== 'All Services'))].slice(0, 5);
  } catch {
    console.warn('Search history could not be read.');
    return [];
  }
}

export function saveHistory(terms: string[]) {
  try {
    if (terms.length) localStorage.setItem(historyKey, JSON.stringify(terms));
    else localStorage.removeItem(historyKey);
  } catch {
    console.warn('Search history is unavailable in this browser.');
  }
}
