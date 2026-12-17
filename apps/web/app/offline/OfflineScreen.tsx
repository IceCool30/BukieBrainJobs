'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, RefreshCw } from 'lucide-react';

const dashboard = '/dashboard?state=offline';

function resume() {
  // A fallback keeps the original URL, unlike a direct /offline visit.
  if (window.location.pathname === '/offline') window.location.replace('/');
  else window.location.reload();
}

async function hasDashboard() {
  try {
    const response = await window.caches?.match(dashboard);
    return Boolean(response?.ok && response.headers.get('content-type')?.startsWith('text/html'));
  } catch {
    // Private browsing can deny Cache Storage access.
    return false;
  }
}

function RecoveryActions() {
  const [cached, setCached] = useState(false);
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    void hasDashboard().then(setCached);
    window.addEventListener('online', resume);
    return () => window.removeEventListener('online', resume);
  }, []);

  return (
    <div className="mt-7 flex flex-col items-center gap-3">
      <button type="button" onClick={() => navigator.onLine ? resume() : setOffline(true)}
        className="outlier-pill-button flex min-h-12 w-full items-center justify-center gap-2 bg-[var(--outlier-coral)] px-6 text-sm font-bold text-[var(--brand-navy)]">
        <RefreshCw size={16} aria-hidden /> Retry Connection
      </button>
      <p role="status" className="text-sm text-[var(--text-muted)] empty:hidden">
        {offline && 'Still offline. Please check your internet or mobile data connection.'}
      </p>
      {cached && <a href={dashboard} className="py-3 text-sm font-semibold hover:underline">View Cached Dashboard</a>}
      <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline">
        <ArrowLeft size={16} aria-hidden /> Return to Home
      </Link>
    </div>
  );
}

export default function OfflineScreen() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[var(--bg)] px-5 py-10 text-center text-[var(--text-main)]">
      <div className="w-full max-w-sm">
        <Image src="/images/logo-icon.png" alt="BukieBrainJobs" width={56} height={56} unoptimized priority className="mx-auto" />
        <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight">You&apos;re Currently Offline</h1>
        <p className="mt-3 text-[var(--text-muted)]">Check your Wi-Fi or mobile data. This page will reopen when you reconnect.</p>
        <RecoveryActions />
      </div>
    </main>
  );
}
