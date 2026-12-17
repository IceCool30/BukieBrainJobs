'use client';

import React from 'react';
import Image from 'next/image';

export default function PartnerBar() {
  return (
    <section
      aria-label="Payment and identity partners"
      className="w-full border-y border-[var(--lead)] bg-[var(--card-bg)] py-5 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-center text-sm font-medium text-[var(--text-muted)]">
          Payments secured by Paystack and Flutterwave, identity checks by Dojah
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4">
          <Image
            src="/images/partners/paystack-official.svg"
            alt="Paystack"
            width={100}
            height={20}
            className="h-5 w-auto partner-logo opacity-100 hover:opacity-100 transition-opacity"
          />
          <Image
            src="/images/partners/flutterwave-official.svg"
            alt="Flutterwave"
            width={110}
            height={20}
            className="h-5 w-auto partner-logo opacity-100 hover:opacity-100 transition-opacity"
          />
          <Image
            src="/images/partners/dojah-official.svg"
            alt="Dojah"
            width={55}
            height={20}
            className="h-5 w-auto partner-logo opacity-100 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </section>
  );
}
