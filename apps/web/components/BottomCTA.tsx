'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedShieldCheck, AnimatedTick, useReplayOnView } from './ui/AnimatedIcons';

export default function BottomCTA() {
  const { ref, viewCycle } = useReplayOnView<HTMLElement>();

  return (
    <section ref={ref} className="py-14 sm:py-24 px-3 sm:px-6 lg:px-8 bg-[var(--bg)] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto rounded-[24px] sm:rounded-[36px] md:rounded-[48px] bg-gradient-to-br from-[#161B24] via-[#11161F] to-[#0B0E13] border border-white/10 p-8 sm:p-12 md:p-20 flex flex-col items-center text-center justify-center gap-6 sm:gap-8 shadow-2xl relative overflow-hidden">
        
        {/* Outlier Ambient Horizon Glow */}
        <div 
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none opacity-20 blur-3xl rounded-full"
          style={{ background: 'radial-gradient(circle, #F7803C 0%, #2FE896 60%, transparent 100%)' }}
          aria-hidden="true"
        />


        {/* Headline */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-[-0.035em] leading-[1.1] max-w-2xl relative z-10">
          Ready to book a trusted professional for your job?
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-xl relative z-10 leading-relaxed">
          Choose a BrainWorker directly or post a job to receive quotes in your area. Your payment is held securely under BukieGuarantee until you inspect and approve the completed work.
        </p>

        {/* Guarantees checklist */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-300 font-medium relative z-10 pt-2">
          <span className="flex items-center gap-1.5">
            <AnimatedTick key={`cta-tick-1-${viewCycle}`} delayMs={0} className="w-4 h-4 text-[#2FE896]" />
            NIN and BVN verified
          </span>
          <span className="flex items-center gap-1.5">
            <AnimatedShieldCheck key={`cta-shield-${viewCycle}`} delayMs={90} className="w-4 h-4 text-[#2FE896]" />
            Payment held securely
          </span>
          <span className="flex items-center gap-1.5">
            <AnimatedTick key={`cta-tick-2-${viewCycle}`} delayMs={180} className="w-4 h-4 text-[#2FE896]" />
            Direct dispute support
          </span>
        </div>

        {/* Dual Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto relative z-10 pt-4">
          <Link
            href="/services"
            className="outlier-pill-button group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--amber)] hover:bg-[var(--amber-hover)] text-[var(--brand-navy)] font-bold text-sm shadow-xl transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-ui-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
          >
            <span>Book a BrainWorker</span>
            <ArrowRight className="w-4 h-4 text-[var(--brand-navy)] transition-transform duration-150 ease-[var(--ease-ui-out)] group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/brainworker/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition-colors duration-200 ease-[var(--ease-ui-out)] hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2"
          >
            <span>Become a BrainWorker</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
