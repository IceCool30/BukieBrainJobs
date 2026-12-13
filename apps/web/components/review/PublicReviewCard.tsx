'use client';

import React from 'react';
import { Star, Flag } from 'lucide-react';
import { AnimatedShieldCheck } from '../ui/AnimatedIcons';
import type { PublicBrainWorkerReview } from '../../lib/review/types';

export interface PublicReviewCardProps {
  review: PublicBrainWorkerReview;
  onReport?: (reviewId: string) => void;
}

export function PublicReviewCard({ review, onReport }: PublicReviewCardProps) {
  const {
    id,
    reviewerDisplayName,
    ratings,
    comment,
    serviceTitle,
    completedDate,
    isVerifiedBooking,
  } = review;

  const renderMiniStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5 text-[var(--amber)]" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${
              star <= rating ? 'fill-[var(--amber)] text-[var(--amber)]' : 'text-[var(--lead)] stroke-1'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="rounded-lg border border-[var(--lead)] bg-[var(--card-bg)] p-5 sm:p-6 shadow-xs space-y-4">
      {/* Header Row: Reviewer Masked Name + Verified Badge + Date */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-sm text-[var(--text-main)]">
              {reviewerDisplayName}
            </span>
            {isVerifiedBooking && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--brand-green-dim)] text-[var(--brand-green)] border border-[var(--brand-green-border)] text-[11px] font-semibold">
                <AnimatedShieldCheck className="w-3 h-3" />
                <span>Verified booking</span>
              </span>
            )}
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Service: {serviceTitle} {completedDate && `• ${completedDate}`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {renderMiniStars(ratings.overall)}
          <span className="text-xs font-mono font-bold text-[var(--text-main)]">{ratings.overall}.0</span>
        </div>
      </div>

      {/* Criteria Micro-Ratings Tags */}
      <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[var(--text-muted)]">
        <span className="px-2 py-0.5 rounded-md bg-[var(--tag-bg)] border border-[var(--lead)]">
          Punctuality: {ratings.punctuality}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-[var(--tag-bg)] border border-[var(--lead)]">
          Quality: {ratings.quality}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-[var(--tag-bg)] border border-[var(--lead)]">
          Communication: {ratings.communication}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-[var(--tag-bg)] border border-[var(--lead)]">
          Overall: {ratings.overall}
        </span>
      </div>

      {/* Written Feedback - Plain Text Node (XSS Safe) */}
      {comment && (
        <p className="text-sm text-[var(--text-main)] leading-relaxed break-words">
          {comment}
        </p>
      )}

      {/* Card Footer: Report Action */}
      <div className="pt-2 border-t border-[var(--lead)] flex items-center justify-end">
        <button
          type="button"
          onClick={() => onReport?.(id)}
          className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--danger)] transition-colors underline-offset-2 hover:underline focus:outline-hidden min-h-[32px] cursor-pointer"
        >
          <Flag className="w-3 h-3" />
          <span>Report this review</span>
        </button>
      </div>
    </div>
  );
}
