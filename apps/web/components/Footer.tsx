import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PhoneCall, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bbj-footer bg-[var(--strip-bg)] text-[var(--strip-text)] border-t border-white/10 dark:border-[var(--lead)] pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-14 text-sm transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1fr_1.15fr] gap-x-5 gap-y-7 pb-9 border-b border-white/10 dark:border-[var(--lead)]">
          {/* Brand Overview Column */}
          <div className="min-[380px]:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--strip-bg)]"
              aria-label="BukieBrainJobs home"
            >
              <Image
                src="/images/wordmark-banner-2280.png"
                alt="BukieBrainJobs"
                width={150}
                height={45}
                sizes="150px"
                className="h-auto w-[150px] rounded-xl object-contain"
              />
            </Link>
          </div>

          {/* Column 1: Our Services */}
          <div>
            <h3 className="font-display font-semibold text-white dark:text-[var(--text-main)] text-lg mb-2">Explore services</h3>
            <ul className="text-sm text-[var(--strip-text)]">
              <li><Link href="/services/generator" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Generator services</Link></li>
              <li><Link href="/services/ac" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Air-conditioning services</Link></li>
              <li><Link href="/services/plumbing" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Plumbing services</Link></li>
              <li><Link href="/services/electrical" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Electrical and solar services</Link></li>
              <li><Link href="/services/tv-mounting" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">TV and satellite services</Link></li>
              <li><Link href="/services/moving" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Moving and relocation</Link></li>
            </ul>
          </div>

          {/* Column 2: Trust and Safety */}
          <div>
            <h3 className="font-display font-semibold text-white dark:text-[var(--text-main)] text-lg mb-2">Helpful links</h3>
            <ul className="text-sm text-[var(--strip-text)]">
              <li><Link href="/#how-it-works" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">How booking works</Link></li>
              <li><Link href="/guarantee" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">BukieGuarantee</Link></li>
              <li><Link href="/brainworker/register" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Become a BrainWorker</Link></li>
              <li><Link href="/#faq" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">FAQ</Link></li>
            </ul>
          </div>

          <div className="min-[380px]:col-span-2 lg:col-span-1">
            <h3 className="font-display font-semibold text-white dark:text-[var(--text-main)] text-lg mb-2">Support</h3>
            <ul className="text-sm text-[var(--strip-text)]">
              <li><a href="mailto:support@bukiebrainjobs.ng" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Contact support</a></li>
              <li className="flex items-center gap-1.5 pt-1 text-[var(--strip-text)]">
                <PhoneCall className="w-3.5 h-3.5 text-[var(--brand-green)]" />
                +234 800-BUKIE-JOBS
              </li>
              <li className="flex items-center gap-1.5 pt-3 text-[var(--strip-text)] break-all">
                <Mail className="w-3.5 h-3.5 text-[var(--brand-green)]" />
                support@bukiebrainjobs.ng
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright and Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-[var(--strip-text)] gap-4">
          <div>
            &copy; 2026 BukieBrainJobs Platform Limited. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white dark:hover:text-[var(--text-main)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
