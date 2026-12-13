import type { ComponentProps } from 'react';

/**
 * Route loading skeleton. Server component. Uses only Outlier tokens.
 * aria-busy is announced as "Loading" so screen readers know a fetch is pending.
 */
export default function LoadingShell({ className = '' }: ComponentProps<'div'>) {
  const pulse = 'animate-pulse';
  return (
    <div className={`space-y-6 p-4 md:p-8 ${className}`} role="status" aria-label="Loading">
      <div className={`h-8 w-56 rounded-xl bg-[var(--card-hover)] ${pulse}`} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className={`h-32 rounded-2xl bg-[var(--card-bg)] border border-[var(--lead)] ${pulse}`} />
        <div className={`h-32 rounded-2xl bg-[var(--card-bg)] border border-[var(--lead)] ${pulse}`} />
        <div className={`h-32 rounded-2xl bg-[var(--card-bg)] border border-[var(--lead)] ${pulse}`} />
      </div>
    </div>
  );
}
