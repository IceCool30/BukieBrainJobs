'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { AnimatedShieldCheck } from '../ui/AnimatedIcons';
import type { BrainWorkerReputationSummary } from '../../lib/review/types';

export interface PublicReviewSummaryProps {
  summary: BrainWorkerReputationSummary;
}

export function PublicReviewSummary({ summary }: PublicReviewSummaryProps) {
  const { averageRating, totalReviews, criteriaAverages, ratingDistribution } = summary;

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5 text-[var(--amber)]" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= Math.round(rating)
                ? 'fill-[var(--amber)] text-[var(--amber)]'
                : 'text-[var(--lead)] stroke-1'
            }`}
          />
        ))}
      </div>
    );
  };

  const getPercent = (count: number) => {
    if (totalReviews === 0) return 0;
    return Math.round((count / totalReviews) * 100);
  };

  return (
    <div className="rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] p-6 sm:p-8 shadow-xs space-y-6">
      <div>
        <h3 className="font-display text-2xl font-bold text-[var(--text-main)]">
          BrainWorker Reputation
        </h3>
        <p className="text-xs text-[var(--text-muted)] mt-1">
          Verified feedback from completed BukieBrainJobs bookings
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-[180px_1fr] items-start">
        {/* Overall Score Box */}
        <div className="flex flex-col items-center justify-center p-6 rounded-lg bg-[var(--tag-bg)] border border-[var(--lead)] text-center space-y-2">
          <span className="font-display text-5xl font-extrabold text-[var(--text-main)]">
            {averageRating.toFixed(1)}
          </span>
          {renderStars(averageRating)}
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
          </div>
          <div className="pt-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--brand-green-dim)] text-[var(--brand-green)] border border-[var(--brand-green-border)] text-[11px] font-semibold">
              <AnimatedShieldCheck className="w-3 h-3" />
              <span>Verified bookings only</span>
            </span>
          </div>
        </div>

        {/* Breakdown by Criteria */}
        <div className="space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Rating Breakdown
          </h4>
          <div className="space-y-2.5">
            {[
              { label: 'Punctuality', value: criteriaAverages.punctuality },
              { label: 'Work quality', value: criteriaAverages.quality },
              { label: 'Communication', value: criteriaAverages.communication },
              { label: 'Overall', value: criteriaAverages.overall },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center gap-3 text-xs">
                <span className="w-28 font-medium text-[var(--text-muted)] shrink-0">{label}</span>
                <span className="w-7 font-mono font-bold text-[var(--text-main)] text-right shrink-0">
                  {value.toFixed(1)}
                </span>
                <div className="flex-1 h-2 rounded-md bg-[var(--tag-bg)] border border-[var(--lead)] overflow-hidden">
                  <div
                    className="h-full rounded-md bg-[var(--brand-green)] transition-[width]"
                    style={{ width: `${Math.min(100, Math.max(0, (value / 5) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="pt-4 border-t border-[var(--lead)] space-y-2.5">
        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Rating Distribution
        </h4>
        <div className="space-y-1.5">
          {([5, 4, 3, 2, 1] as const).map((star) => {
            const count = ratingDistribution[star] ?? 0;
            const pct = getPercent(count);
            return (
              <div key={star} className="flex items-center gap-3 text-xs">
                <span className="w-16 font-medium text-[var(--text-muted)] shrink-0 flex items-center gap-1">
                  {star} {star === 1 ? 'star' : 'stars'}
                </span>
                <div className="flex-1 h-2 rounded-md bg-[var(--tag-bg)] border border-[var(--lead)] overflow-hidden">
                  <div
                    className="h-full rounded-md bg-[var(--amber)] transition-[width]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-10 font-mono text-right font-medium text-[var(--text-muted)] shrink-0">
                  ({count})
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
