'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import styles from './Spotlight.module.css';

const trades = [
  { id: 'electrical', label: 'Electrical & solar', image: 'spark', alt: 'A technician checking rooftop solar panels' },
  { id: 'carpentry', label: 'Carpentry', image: 'wood', alt: 'A carpenter planing a wooden board' },
  { id: 'ac', label: 'AC repair', image: 'chill', alt: 'A technician inspecting an air conditioner' },
];
type Trade = (typeof trades)[number];

export function HomepageTitle() {
  return (
    <h1 className={styles.title}>
      Book a skilled local or remote worker <strong>in minutes</strong>{' '}
      <span>or find flexible work that pays what you are worth only on <b>BukieBrainJobs.</b></span>
    </h1>
  );
}

function useSpotlightPhoto(index: number) {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const requestedId = useRef(trades[0]!.id);
  useEffect(() => {
    requestedId.current = trades[index]!.id;
    setLoadedId(null);
  }, [index]);
  const handlePhotoLoad = (id: string, nextIndex: number) => {
    if (requestedId.current !== id) return;
    setLoadedId(id);
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVisibleIndex(nextIndex);
      setLoadedId(null);
    }
  };
  const finishPhotoTransition = (id: string, nextIndex: number) => {
    if (requestedId.current !== id || loadedId !== id) return;
    setVisibleIndex(nextIndex);
    setLoadedId(null);
  };
  const visibleTrade = trades[visibleIndex]!;
  const pendingTrade = trades[index]!.id === visibleTrade.id ? null : trades[index]!;
  return { visibleTrade, pendingTrade, loadedId, handlePhotoLoad, finishPhotoTransition };
}

function SpotlightPhoto({ visibleTrade, pendingTrade, loadedId, onLoad, onTransitionEnd }: {
  visibleTrade: Trade;
  pendingTrade: Trade | null;
  loadedId: string | null;
  onLoad: (id: string, index: number) => void;
  onTransitionEnd: (id: string, index: number) => void;
}) {
  const nextIndex = trades.findIndex(trade => trade.id === pendingTrade?.id);
  return (
    <div className={styles.photograph}>
      <Image src={`/images/${visibleTrade.image}.webp`} alt={visibleTrade.alt} fill priority
        sizes="(max-width: 767px) 100vw, 68vw" className={`${styles.photo} object-cover`} />
      {pendingTrade && <Image key={pendingTrade.id} src={`/images/${pendingTrade.image}.webp`} alt={pendingTrade.alt}
        fill sizes="(max-width: 767px) 100vw, 68vw" aria-hidden="true"
        className={`${styles.photo} ${styles.photoPending} ${loadedId === pendingTrade.id
          ? styles.photoPendingLoaded : ''} object-cover`}
        onLoad={() => onLoad(pendingTrade.id, nextIndex)}
        onTransitionEnd={() => onTransitionEnd(pendingTrade.id, nextIndex)} />}
    </div>
  );
}

function SpotlightControls({ city, trade, onMove }: { city: string; trade: Trade; onMove: (step: number) => void }) {
  return (
    <div className={styles.controls}>
      <span aria-live="polite" aria-atomic="true">
        <Link href={`/services/${trade.id}?city=${encodeURIComponent(city)}`}>
          {trade.label} <ArrowUpRight size={17} aria-hidden />
        </Link>
      </span>
      <button type="button" onClick={() => onMove(-1)} aria-label="Previous service"><ArrowLeft size={19} /></button>
      <button type="button" onClick={() => onMove(1)} aria-label="Next service"><ArrowRight size={19} /></button>
    </div>
  );
}

export function TradeSpotlight({ city }: { city: string }) {
  const [index, setIndex] = useState(0);
  const trade = trades[index]!;
  const photo = useSpotlightPhoto(index);
  const move = (step: number) => setIndex(current => (current + step + trades.length) % trades.length);
  return (
    <div className={styles.feature} role="group" aria-label="Featured services">
      <SpotlightPhoto {...photo} onLoad={photo.handlePhotoLoad} onTransitionEnd={photo.finishPhotoTransition} />
      <SpotlightControls city={city} trade={trade} onMove={move} />
    </div>
  );
}
