import Image from 'next/image';
import Link from 'next/link';
import { CalendarCheck, Clock, Inbox, LayoutDashboard, LogOut, UserRound, Wallet, Wrench } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';
import { AnimatedShieldCheck } from '../ui/AnimatedIcons';
import type { AuthUser } from '../../lib/auth/types';
import styles from './brainworker.module.css';

const SECTIONS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'leads', label: 'Leads', icon: Inbox },
  { key: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { key: 'services', label: 'Services', icon: Wrench },
  { key: 'availability', label: 'Availability', icon: Clock },
  { key: 'profile', label: 'Profile', icon: UserRound },
  { key: 'wallet', label: 'Wallet', icon: Wallet },
] as const;

export type BrainWorkerSection = (typeof SECTIONS)[number]['key'];

interface BrainWorkerHeaderProps {
  active: BrainWorkerSection;
  user: AuthUser | null;
  onSignOut: () => void;
}

export function BrainWorkerHeader({ active, user, onSignOut }: BrainWorkerHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/brainworker/dashboard" className={styles.brand}>
            <Image src="/images/logo-icon.png" alt="BukieBrainJobs" width={36} height={36} className={styles.brandMark} />
            <span className={styles.brandName}>BrainWorker workspace</span>
          </Link>
          <span className="inline-flex items-center gap-1 border-b border-[var(--brand-green-border)] pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--brand-green)]">
            <AnimatedShieldCheck className="h-3 w-3" aria-hidden="true" />
            Verified Provider
          </span>
        </div>
        <div className={styles.headerMeta}>
          <ThemeToggle idPrefix={`worker-${active}-theme`} />
          {user && (
            <>
              <div className={styles.userMeta}>
                <div className={styles.userName}>{user.name}</div>
                <div className={styles.userContact}>{user.email || user.phone}</div>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sign out"
                className={styles.signOut}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </>
          )}
        </div>
      </div>
      <nav aria-label="BrainWorker workspace" className={styles.nav}>
        <ul className={styles.navList}>
          {SECTIONS.map(({ key, label, icon: Icon }) => {
            const current = key === active;
            return (
              <li key={key} className="shrink-0">
                <Link
                  href={`/brainworker/${key}`}
                  aria-current={current ? 'page' : undefined}
                  className={`${styles.navLink} ${current ? styles.navLinkActive : ''}`}
                >
                  <Icon className={`h-4 w-4 ${current ? styles.navIconActive : ''}`} aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
