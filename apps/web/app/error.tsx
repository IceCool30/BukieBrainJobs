'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Mail, RefreshCw } from 'lucide-react';
import LoadingShell from '../components/loading/LoadingShell';

/**
 * Route error boundary. Shows the route's skeleton plus a real action, and
 * retries the route on demand.
 */
export default function Error({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  const [retrying, setRetrying] = useState(false);
  const retryResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    console.error('Route error', error);
  }, [error]);

  useEffect(() => {
    return () => {
      if (retryResetTimerRef.current !== null) {
        window.clearTimeout(retryResetTimerRef.current);
        retryResetTimerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] flex flex-col selection:bg-[var(--amber)] selection:text-[#001A41]">
      <LoadingShell className="space-y-4" />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-lg text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--text-main)]">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
            This page failed to load. A retry often fixes it. If it keeps happening, return to the homepage or dashboard.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              disabled={retrying}
              onClick={() => {
                if (retryResetTimerRef.current !== null) {
                  window.clearTimeout(retryResetTimerRef.current);
                }
                setRetrying(true);
                reset();
                retryResetTimerRef.current = window.setTimeout(() => {
                  retryResetTimerRef.current = null;
                  setRetrying(false);
                }, 0);
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]"
            >
              <RefreshCw className={`h-4 w-4 text-[var(--brand-green)] ${retrying ? 'animate-spin' : ''}`} />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]"
            >
              <LayoutDashboard className="h-4 w-4 text-[var(--brand-green)]" />
              Go to homepage
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]"
            >
              <Mail className="h-4 w-4 text-[var(--brand-green)]" />
              Open dashboard
            </Link>
          </div>
        </div>
      </main>
      <footer className="border-t border-[var(--lead)] bg-[var(--card-bg)] py-6 text-center text-xs text-[var(--text-muted)]">
        <p>Your route is not loading. Try again, or return home.</p>
      </footer>
    </div>
  );
}
