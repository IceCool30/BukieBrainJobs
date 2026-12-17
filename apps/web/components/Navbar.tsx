'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Briefcase,
  Menu,
  X,
  LayoutDashboard,
} from 'lucide-react';
import { getMockAuthenticatedUser } from '../lib/auth/storage';
import ThemeToggle from './ThemeToggle';
import { AnimatedShieldCheck, AnimatedUserCheck } from './ui/AnimatedIcons';

interface NavbarProps {
  onPostJobClick?: () => void;
  onBecomeWorkerClick?: () => void;
  drawerOpenRef?: React.MutableRefObject<(() => void) | null>;
  hideOnPwa?: boolean;
}

const NAV_LINKS = [
  { href: '/services', label: 'Services', icon: Search },
  { href: '/guarantee', label: 'BukieGuarantee', icon: AnimatedShieldCheck },
  { href: '/guarantee#verification', label: 'Verification', icon: AnimatedUserCheck },
];

const DRAWER_LINKS = [
  { href: '/services', label: 'Services', icon: Search },
  { href: '/guarantee', label: 'BukieGuarantee', icon: AnimatedShieldCheck },
  { href: '/#how-it-works', label: 'How It Works', icon: Briefcase },
  { href: '/guarantee#verification', label: 'Verification', icon: AnimatedUserCheck },
  { href: '/login', label: 'Sign In', icon: AnimatedUserCheck },
];

// Hash links share a path with their page, so only plain paths can claim the current route.
function isCurrent(pathname: string | null, href: string) {
  if (!pathname || href.includes('#')) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

const HEADER_PILL = 'inline-flex items-center gap-2 min-h-11 px-3 text-sm font-medium rounded-full transition-colors';
const HEADER_GHOST = `${HEADER_PILL} text-white hover:text-[var(--outlier-coral)]`;
const HEADER_OUTLINE = `${HEADER_PILL} border border-white/50 text-white hover:border-white hover:bg-white/10`;

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return scrolled;
}

function useDashboard() {
  const [dashboard, setDashboard] = useState<string | null>(null);
  useEffect(() => {
    const user = getMockAuthenticatedUser();
    if (!user) return;
    const approved = user.role === 'brainworker' && user.isBrainWorkerApproved;
    setDashboard(approved ? '/brainworker/dashboard' : '/dashboard');
  }, []);
  return dashboard;
}

export default function Navbar({ onPostJobClick, onBecomeWorkerClick, drawerOpenRef, hideOnPwa }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const dashboard = useDashboard();
  const scrolled = useScrolled();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const openDrawer = useCallback(() => setMobileMenuOpen(true), []);
  const closeDrawer = useCallback(() => setMobileMenuOpen(false), []);
  React.useImperativeHandle(drawerOpenRef, () => openDrawer, [openDrawer]);

  const navigateTo = (href: string) => {
    closeDrawer();
    const target = href.startsWith('/#') ? document.getElementById(href.slice(2)) : null;
    if (target) {
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      return;
    }
    router.push(href);
  };

  const solid = scrolled || mobileMenuOpen;
  const overHero = pathname === '/';
  const drawer = mobileMenuOpen && (
    <DrawerPanel onClose={closeDrawer} onNavigate={navigateTo} dashboard={dashboard} pathname={pathname}
      onPostJob={onPostJobClick ?? (() => router.push('/post-job'))} onBecomeWorker={onBecomeWorkerClick} />
  );

  if (hideOnPwa) return (
    <>
      {scrolled && (
        <button type="button" onClick={openDrawer} aria-haspopup="dialog" aria-label="Open menu"
          className="fixed right-4 top-[max(.75rem,env(safe-area-inset-top))] z-50 grid size-11 place-items-center rounded-full border border-[var(--lead)] bg-[var(--card-bg)] text-[var(--text-main)] shadow-md">
          <Menu size={20} aria-hidden />
        </button>
      )}
      {drawer}
    </>
  );

  return (
    <>
    {/* Desktop header, never rendered on the PWA home */}
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full text-white transition-colors duration-300 pointer-events-auto ${
        solid || !overHero
          ? 'bg-[var(--strip-bg)] border-b border-white/10 dark:border-[var(--lead)] shadow-[0_8px_24px_-16px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-[var(--strip-bg)]/95 via-[var(--strip-bg)]/80 via-60% to-transparent'
      }`}
    >
      {/* Main Header Container */}
      <div
        className={`max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between transition-colors duration-300 ${
          solid || !overHero ? 'py-2' : 'py-4'
        }`}
      >
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/wordmark-banner-2280.png"
            alt="BukieBrainJobs"
            width={228}
            height={68}
            sizes="133px"
            className="hidden sm:block h-10 w-auto rounded-xl object-contain transition-transform duration-[180ms] ease-[var(--ease-ui-out)] group-hover:scale-[1.03]"
            priority
          />
          <Image
            src="/images/logo-icon.png"
            alt="BukieBrainJobs"
            width={40}
            height={40}
            className="sm:hidden object-contain h-10 w-10 rounded-xl"
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden min-[1100px]:flex items-center gap-6 text-sm font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]">
          {NAV_LINKS.map(({ href, label }) => {
            const current = isCurrent(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`relative flex items-center gap-1.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--strip-bg)] hover:text-[var(--nav-accent)] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[var(--amber)] after:transition-transform after:duration-200 ${current ? 'after:scale-x-100' : 'after:scale-x-0'}`}
              >

                {label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden min-w-0 items-center gap-1 md:flex">
          <ThemeToggle idPrefix="nav-theme" />
          {/* Secondary action: Become a BrainWorker */}
          {onBecomeWorkerClick ? (
            <button
              onClick={onBecomeWorkerClick}
              className={HEADER_GHOST}
            >
              Become a BrainWorker
            </button>
          ) : (
            <Link
              href="/brainworker/register"
              className={HEADER_GHOST}
            >
              Become a BrainWorker
            </Link>
          )}

          {/* Level 2 Secondary: Post a Job */}
          {onPostJobClick ? (
            <button
              onClick={onPostJobClick}
              className={HEADER_OUTLINE}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Post a Job
            </button>
          ) : (
            <Link
              href="/post-job"
              className={HEADER_OUTLINE}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Post a Job
            </Link>
          )}

          {/* Sign In or Dashboard CTA */}
          {dashboard ? (
            <Link
              href={dashboard}
              className={HEADER_OUTLINE}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className={HEADER_GHOST}
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle & Top Theme Toggle */}
        <div className="flex items-center gap-2 min-[1100px]:hidden">
          <button
            onClick={openDrawer} aria-haspopup="dialog"
            className="motion-press grid size-11 place-items-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 pointer-events-auto"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

    </header>
    {drawer}
    </>
  );
}

function useMenuDialog(close: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    const previous = document.body.style.overflow;
    const onResize = () => {
      if (!dialog.parentElement?.getClientRects().length) close();
      else if (window.innerWidth >= 1100 && !window.matchMedia('(display-mode: standalone)').matches) close();
    };
    if (dialog.showModal) dialog.showModal();
    else dialog.open = true;
    dialog.querySelector('button')?.focus();
    document.body.style.overflow = 'hidden';
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = previous;
      dialog.close?.();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [close]);
  return ref;
}

function DrawerPanel({ onClose, onNavigate, onPostJob, onBecomeWorker, dashboard, pathname }: {
  pathname: string | null;
  dashboard: string | null;
  onClose: () => void;
  onNavigate: (href: string) => void;
  onPostJob: () => void;
  onBecomeWorker?: (() => void) | undefined;
}) {
  const ref = useMenuDialog(onClose);
  return (
    <dialog ref={ref} aria-label="Navigation Menu" onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      className="bbj-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/55">
      <div className="ml-auto flex h-full w-[340px] max-w-[90vw] flex-col overflow-y-auto overscroll-contain border-l border-[var(--lead)] bg-[var(--card-bg)] pt-[env(safe-area-inset-top)] text-[var(--text-main)] shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 h-20 shrink-0 border-b border-[var(--lead)]">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo-icon.png"
              alt="BukieBrainJobs"
              width={36}
              height={36}
              className="object-contain h-9 w-9 rounded-xl"
              priority
            />
            <span className="font-display font-extrabold text-base tracking-tight text-[var(--text-main)]">
              Bukie<span className="text-[var(--brand-green)]">BrainJobs</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 hover:text-[var(--text-main)] hover:bg-[var(--tag-bg)]"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Link zone */}
        <nav className="flex flex-col gap-1 px-4 py-5">
          {dashboard && (
            <button
              onClick={() => onNavigate(dashboard)}
              className="motion-press flex items-center gap-3.5 w-full text-left px-4 py-3.5 rounded-xl text-sm font-bold text-[var(--text-main)] bg-[var(--tag-bg)] hover:bg-[var(--card-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 mb-1"
            >
              <LayoutDashboard className="w-[18px] h-[18px] text-[var(--brand-green)]" />
              {dashboard === '/dashboard' ? 'Customer Dashboard' : 'BrainWorker Dashboard'}
            </button>
          )}
          {DRAWER_LINKS.filter(({ href }) => !dashboard || href !== '/login').map(({ href, label, icon: Icon }) => {
            const current = isCurrent(pathname, href);
            return (
              <button
                key={label}
                onClick={() => onNavigate(href)}
                aria-current={current ? 'page' : undefined}
                className={`motion-press flex items-center gap-3.5 w-full text-left px-4 py-3.5 rounded-xl text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 hover:bg-[var(--tag-bg)] hover:text-[var(--text-main)] active:bg-[var(--card-hover)] ${current ? 'font-semibold text-[var(--text-main)] bg-[var(--tag-bg)] shadow-[inset_2px_0_0_var(--amber)]' : 'font-medium text-[var(--text-muted)]'}`}
              >
                <Icon className="w-[18px] h-[18px] text-[var(--brand-green)]" />
                {label}
              </button>
            );
          })}
        </nav>
        <div className="mx-4 mb-5 flex items-center justify-between border-t border-[var(--lead)] px-3 pt-4">
          <span className="text-sm font-semibold text-[var(--text-main)]">Dark mode</span>
          <ThemeToggle idPrefix="drawer-theme" />
        </div>

        {/* Action zone */}
        <div className="mt-auto px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 space-y-2.5 border-t border-[var(--lead)]">
          <button
            onClick={() => { onClose(); onPostJob?.(); }}
            className="outlier-pill-button w-full py-3.5 px-4 text-sm font-bold text-center text-[#001A41] bg-[var(--amber)] hover:bg-[var(--amber-hover)] active:bg-[var(--amber-hover)] rounded-full flex items-center justify-center gap-2 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
          >
            <Briefcase className="w-4 h-4" />
            Post a Job
          </button>
          {onBecomeWorker ? (
            <button
              onClick={() => { onClose(); onBecomeWorker(); }}
              className="outlier-pill-button w-full py-3.5 px-4 text-sm font-semibold text-center text-[var(--text-main)] bg-[var(--tag-bg)] hover:bg-[var(--card-hover)] active:bg-[var(--card-hover)] border border-[var(--lead)] rounded-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
            >
              Become a BrainWorker
            </button>
          ) : (
            <Link
              href="/brainworker/register"
              onClick={onClose}
              className="outlier-pill-button w-full py-3.5 px-4 text-sm font-semibold text-center text-[var(--text-main)] bg-[var(--tag-bg)] hover:bg-[var(--card-hover)] active:bg-[var(--card-hover)] border border-[var(--lead)] rounded-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
            >
              Become a BrainWorker
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
