import Link from 'next/link';
import Image from 'next/image';
import { Home, Search, Briefcase, LayoutDashboard } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] font-sans text-[var(--text-main)] transition-colors duration-200">
      {/* Branded Header */}
      <header className="w-full border-b border-[var(--lead)] bg-[var(--card-bg)] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/"
            aria-label="BukieBrainJobs Home"
            className="flex items-center gap-3 rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
          >
            <Image
              src="/images/logo-icon.png"
              alt="BukieBrainJobs Logo"
              width={38}
              height={38}
              className="rounded-xl"
              priority
            />
            <span className="text-lg font-extrabold tracking-tight text-[var(--text-main)]">
              BukieBrainJobs
            </span>
          </Link>

          <Link
            href="/services"
            className="rounded-lg text-xs font-semibold text-[var(--text-main)] transition-colors hover:text-[var(--brand-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
          >
            Services Directory
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-lg text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lead)] bg-[var(--card-bg)] px-3.5 py-1 text-xs font-bold text-[var(--brand-green)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand-green)]" />
            Status 404: Page not found
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">
            We could not find that page
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            The page you are looking for may have been moved, renamed, or is temporarily unavailable. Let us help you get back on track.
          </p>

          {/* Quick Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="outlier-pill-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--amber)] px-6 text-sm font-bold text-[var(--brand-navy)] transition-colors hover:bg-[var(--amber-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
            >
              <Home className="h-4 w-4 text-[var(--brand-navy)]" />
              Return to Homepage
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] px-6 text-sm font-bold text-[var(--text-main)] transition-colors hover:bg-[var(--card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
            >
              <Search className="h-4 w-4 text-[var(--brand-green)]" />
              Browse Services
            </Link>
          </div>

          {/* Helpful Alternatives */}
          <div className="mt-12 border-t border-[var(--lead)] pt-6">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Other helpful destinations
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <Link
                href="/post-job"
                className="inline-flex items-center gap-1.5 rounded-lg text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                <Briefcase className="h-3.5 w-3.5 text-[var(--brand-green)]" />
                Post a Job Request
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-[var(--brand-green)]" />
                Customer Dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Simplified Footer */}
      <footer className="border-t border-[var(--lead)] bg-[var(--card-bg)] py-6 text-center text-xs text-[var(--text-muted)]">
        <p>© 2026 BukieBrainJobs. Trusted Nigerian BrainWorker Marketplace.</p>
      </footer>
    </div>
  );
}
