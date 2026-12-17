import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, MapPin } from 'lucide-react';
import { NIGERIAN_LOCATIONS, type NigerianLocation } from '../lib/mock/homepage-data';
import styles from './ServiceSearch.module.css';

const cities = NIGERIAN_LOCATIONS.filter(city => city.status === 'active');
export type CityState = [NigerianLocation, (city: NigerianLocation) => void];

function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const rows = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role=option]'));
  const index = rows.findIndex(row => row === event.target);
  const positions: Record<string, number> = {
    ArrowDown: (index + 1) % rows.length,
    ArrowUp: (index + rows.length - 1) % rows.length,
    Home: 0,
    End: rows.length - 1,
  };
  const next = positions[event.key];
  if (next === undefined) return;
  event.preventDefault();
  rows[next]?.focus();
}

function Cities({ id, city, choose }: { id: string; city: NigerianLocation; choose: CityState[1] }) {
  const selected = useRef<HTMLButtonElement>(null);
  useEffect(() => { selected.current?.focus({ preventScroll: true }); selected.current?.scrollIntoView?.({ block: 'nearest' }); }, []);
  return (
    <div tabIndex={-1} className={`${styles.panel} ${styles.cities}`} id={id} role="listbox" aria-label="Choose a location" onKeyDown={moveFocus}>
      {cities.map(item => (
        <button key={item.id} ref={city.id === item.id ? selected : null} type="button" role="option"
          tabIndex={-1} aria-selected={city.id === item.id} onClick={() => choose(item)}>
          <span>{item.name}<small>{item.popularArea}</small></span>
          {city.id === item.id && <Check aria-hidden size={18} />}
        </button>
      ))}
    </div>
  );
}

export default function CityPicker({ id, state }: { id: string; state: CityState }) {
  const [city, setCity] = state;
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  function dismiss() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  return (
    <div className={styles.location} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => { if (e.key === 'Escape' && open) dismiss(); }}>
      <button ref={trigger} type="button" className={styles.city} aria-label={`Choose city: ${city.name}`}
        aria-expanded={open} aria-controls={open ? id : undefined} aria-haspopup="listbox"
        onKeyDown={e => { if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); setOpen(true); } }}
        onClick={() => setOpen(!open)}>
        <MapPin aria-hidden size={17} /><span>{city.name}</span><ChevronDown aria-hidden size={15} />
      </button>
      {open && <Cities id={id} city={city} choose={item => { setCity(item); dismiss(); }} />}
    </div>
  );
}
