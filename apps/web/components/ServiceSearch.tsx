'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, History, Search, X } from 'lucide-react';
import type { ServiceCategory } from '../lib/mock/homepage-data';
import { MAX_SEARCH_QUERY_LENGTH, normalizeSearchQuery } from '../lib/services';
import { readHistory, saveHistory, selectedService, suggestions } from '../lib/services/homeSearch';
import CityPicker, { type CityState } from './CityPicker';
import styles from './ServiceSearch.module.css';

export interface DiscoveryProps {
  cityState?: CityState;
  onSearchSubmit?: (query: string, city: string) => void;
  onSelectCategory?: (service: ServiceCategory, city: string) => void;
}

type Props = DiscoveryProps & { cityState: CityState; mobile?: boolean };
type Entry = ServiceCategory | string;
const popular = ['Generator servicing', 'AC repair', 'Plumbing'];

function useSearch(props: Props) {
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const [index, highlight] = useState(-1);
  const [open, setOpen] = useState(false);
  const rows: Entry[] = [...(query.trim() ? [] : recent), ...suggestions(query)];
  const active = open ? rows[index] : undefined;
  const close = () => { setOpen(false); highlight(-1); };
  const update = (value: string) => { setQuery(value); highlight(-1); setOpen(true); };
  const refresh = () => { setRecent(readHistory()); setOpen(true); };
  function submit(entry: Entry = active ?? query) {
    const term = typeof entry === 'string' ? normalizeSearchQuery(entry) : entry.title;
    const service = typeof entry === 'string' ? selectedService(term) : entry;
    const city = props.cityState[0].name;
    if (term) saveHistory([term, ...readHistory().filter(s => s.toLowerCase() !== term.toLowerCase())].slice(0, 5));
    setQuery(term);
    close();
    if (service && props.onSelectCategory) props.onSelectCategory(service, city);
    else props.onSearchSubmit?.(term, city);
  }
  return { query, rows, active, index, open, recent, refresh, submit, close, update, highlight, setRecent };
}

type SearchState = ReturnType<typeof useSearch>;

function navigate(event: KeyboardEvent<HTMLInputElement>, search: SearchState) {
  if (event.nativeEvent.isComposing) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    search.close();
    return;
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  event.preventDefault();
  if (!search.open) search.refresh();
  const count = search.rows.length;
  if (!count) return;
  const next = event.key === 'ArrowDown' ? search.index + 1 : (search.index < 1 ? count : search.index) - 1;
  search.highlight(next % count);
}

function Result({ entry }: { entry: Entry }) {
  if (typeof entry === 'string') return <><History size={17} aria-hidden /><span>{entry}</span></>;
  return (
    <>
      <Image className="bbj-photo" src={entry.photoUrl} alt="" width={44} height={44} />
      <span className={styles.details}>{entry.title}<small>{entry.popularServices.slice(0, 2).join(' · ')}</small></span>
      <span className={styles.price}>From {entry.startingPrice}</span>
    </>
  );
}

function Results({ search, id }: { search: SearchState; id: string }) {
  const history = !search.query.trim() && search.recent.length > 0;
  const title = history ? 'Recent searches' : search.query.trim() ? 'Matching services' : 'Explore services';
  return (
    <div tabIndex={-1} className={`${styles.panel} ${styles.results}`} onMouseDown={e => e.preventDefault()}>
      <div className={styles.heading}>
        {search.rows.length > 0 && title}
        {history && <button type="button" aria-label="Clear recent searches" onClick={e => {
          saveHistory([]); search.setRecent([]); search.highlight(-1);
          e.currentTarget.form?.querySelector('input')?.focus();
        }}>Clear</button>}
      </div>
      {!search.rows.length && <p role="status">No matching service. Try a different name or browse all services.</p>}
      <div id={id} role="listbox" aria-label="Service suggestions">
        {search.rows.map((entry, i) => (
          <div key={i} role="presentation">
            {history && i === search.recent.length && <div className={styles.heading}>Explore services</div>}
            <button type="button" role="option" id={`${id}-${i}`} tabIndex={-1} aria-selected={search.index === i}
              onClick={() => search.submit(entry)}><Result entry={entry} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function useSearchInput(activeId?: string) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' });
  }, [activeId]);
  useEffect(() => {
    const shortcut = (e: globalThis.KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.altKey || e.ctrlKey || e.isComposing || e.defaultPrevented) return;
      if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable], dialog, [role="dialog"]')) return;
      if (!input.current?.getClientRects().length) return;
      e.preventDefault();
      input.current.focus();
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  return input;
}

function QueryField({ search, mobile }: { search: SearchState; mobile: boolean }) {
  const id = `${mobile ? 'pwa' : 'hero'}-service-suggestions`;
  const active = search.active ? `${id}-${search.index}` : undefined;
  const input = useSearchInput(active);
  return (
    <div className={styles.field} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) search.close(); }}
      onKeyDown={e => { if (e.key === 'Escape' && e.target !== input.current) { input.current?.focus(); search.close(); } }}>
      <Search aria-hidden size={19} />
      <input ref={input} id={mobile ? 'pwa-search-input' : 'hero-service-input'} name="serviceQuery"
        role="combobox" aria-label="Search for a service" aria-autocomplete="list" aria-expanded={search.open}
        aria-controls={search.open ? id : undefined} aria-activedescendant={active} autoComplete="off"
        enterKeyHint="search" maxLength={MAX_SEARCH_QUERY_LENGTH} value={search.query}
        placeholder={mobile ? 'What service do you need?' : 'Search services'}
        onChange={e => search.update(e.target.value)} onFocus={search.refresh}
        onClick={() => { if (!search.open) search.refresh(); }} onKeyDown={e => navigate(e, search)} />
      {search.query && <button type="button" aria-label="Clear search" className={styles.clear}
        onClick={() => { search.update(''); input.current?.focus(); }}><X size={17} aria-hidden /></button>}
      {search.open && <Results search={search} id={id} />}
    </div>
  );
}

export default function ServiceSearch(props: Props) {
  const search = useSearch(props);
  const mobile = props.mobile ?? false;
  return (
    <>
      <form role="search" className={styles.search} data-mobile={mobile}
        onSubmit={e => { e.preventDefault(); search.submit(); }}>
        <QueryField search={search} mobile={mobile} />
        <CityPicker state={props.cityState} id={`${mobile ? 'pwa' : 'hero'}-location-options`} />
        <button type="submit" className={`${styles.submit} outlier-pill-button bg-[var(--outlier-coral)] text-[#001A41] hover:bg-[var(--outlier-coral-hover)]`}>
          Search <ArrowRight size={17} aria-hidden />
        </button>
      </form>
      {!mobile && <div className={styles.quick}><span>Popular:</span>
        {popular.map(term => <button key={term} type="button" onClick={() => search.submit(term)}>{term}</button>)}
      </div>}
    </>
  );
}
