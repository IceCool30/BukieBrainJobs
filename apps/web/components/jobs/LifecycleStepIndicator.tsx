'use client';

import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { JobStatus } from '@bukiebrainjobs/types';
import { AnimatedCheck } from '../ui/AnimatedIcons';

interface LifecycleStepIndicatorProps {
  jobStatus: JobStatus;
  isDeclined?: boolean;
}

interface StepDef {
  key: string;
  label: string;
  sublabel?: string;
}

const LIFECYCLE_STEPS: StepDef[] = [
  { key: 'request', label: 'Request Recorded', sublabel: 'Intake submitted' },
  { key: 'response', label: 'Worker Response', sublabel: 'Awaiting answer' },
  { key: 'confirmed', label: 'Booking Confirmed', sublabel: 'Commitment locked' },
  { key: 'delivery', label: 'Service Delivery', sublabel: 'Active work' },
  { key: 'completion', label: 'Completed', sublabel: 'Finished and closed' },
];

export function LifecycleStepIndicator({ jobStatus, isDeclined = false }: LifecycleStepIndicatorProps) {
  // Determine current step index (0-indexed)
  let currentStepIndex = 0;
  let isTerminalNegative = false;

  switch (jobStatus) {
    case 'OPEN':
      currentStepIndex = 0;
      break;
    case 'PENDING_ACCEPTANCE':
      currentStepIndex = 1;
      break;
    case 'CONFIRMED':
      currentStepIndex = 2;
      break;
    case 'IN_PROGRESS':
    case 'PENDING_COMPLETION':
    case 'DISPUTED':
    case 'RESOLVED':
      currentStepIndex = 3;
      break;
    case 'COMPLETED':
    case 'PAID':
      currentStepIndex = 4;
      break;
    case 'CANCELLED':
    case 'EXPIRED':
      isTerminalNegative = true;
      currentStepIndex = 1;
      break;
    default:
      currentStepIndex = 0;
  }

  return (
    <div className="w-full" role="region" aria-label="Booking lifecycle progression">
      {/* Desktop Horizontal Layout */}
      <nav aria-label="Progress steps" className="hidden sm:block">
        <ol className="flex items-center justify-between w-full relative">
          {LIFECYCLE_STEPS.map((step, idx) => {
            const isCompleted = !isTerminalNegative && idx < currentStepIndex;
            const isCurrent = !isTerminalNegative && idx === currentStepIndex;

            return (
              <li
                key={step.key}
                className="flex-1 relative flex flex-col items-center group"
                aria-current={isCurrent ? 'step' : undefined}
              >
                {/* Connecting connector line */}
                {idx < LIFECYCLE_STEPS.length - 1 && (
                  <div
                    className={`absolute top-4 left-1/2 w-full h-0.5 -z-0 transition-colors duration-300 ${
                      isCompleted ? 'bg-[var(--brand-green)]' : 'bg-[var(--lead)]'
                    }`}
                    aria-hidden="true"
                  />
                )}

                {/* Node Circle */}
                <div
                  className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-[transform,background-color,box-shadow] ${
                    isTerminalNegative && idx === currentStepIndex
                      ? 'bg-[var(--tag-bg)] text-[var(--text-muted)] ring-4 ring-[var(--lead)]'
                      : isDeclined && idx === 1
                      ? 'bg-[var(--amber-dim)] text-[var(--amber)] ring-4 ring-amber-500/10'
                      : isCompleted
                      ? 'bg-[var(--brand-green)] text-white'
                      : isCurrent
                      ? 'bg-[var(--amber)] text-[var(--brand-navy)] font-bold ring-4 ring-[var(--amber)]/20 scale-105'
                      : 'bg-[var(--card-bg)] border-2 border-[var(--lead)] text-[var(--text-muted)]'
                  }`}
                >
                  {isTerminalNegative && idx === currentStepIndex ? (
                    <X className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                  ) : isDeclined && idx === 1 ? (
                    <AlertCircle className="w-4 h-4 text-[var(--amber)]" aria-hidden="true" />
                  ) : isCompleted ? (
                    <AnimatedCheck className="w-4 h-4 text-white" aria-hidden="true" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>

                {/* Step Labels */}
                <div className="mt-2 text-center">
                  <span
                    className={`block text-xs font-semibold ${
                      isCurrent
                        ? 'text-[var(--text-main)]'
                        : isCompleted
                        ? 'text-[var(--brand-green)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {step.label}
                  </span>
                  <span className="block text-[11px] text-[var(--text-muted)] mt-0.5">
                    {isDeclined && idx === 1 ? 'Declined' : step.sublabel}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Mobile Compact Vertical Layout */}
      <div className="sm:hidden space-y-2" aria-label="Progress steps (mobile)">
        {LIFECYCLE_STEPS.map((step, idx) => {
          const isCompleted = !isTerminalNegative && idx < currentStepIndex;
          const isCurrent = !isTerminalNegative && idx === currentStepIndex;

          return (
            <div
              key={step.key}
              className={`flex items-center gap-3 p-2 rounded-lg transition ${
                isCurrent ? 'bg-[var(--amber)]/10 border border-[var(--amber)]/20' : 'bg-transparent'
              }`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <div
                className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold shrink-0 ${
                  isTerminalNegative && idx === currentStepIndex
                    ? 'bg-[var(--tag-bg)] text-[var(--text-muted)]'
                    : isDeclined && idx === 1
                    ? 'bg-[var(--amber-dim)] text-[var(--amber)]'
                    : isCompleted
                    ? 'bg-[var(--brand-green)] text-white'
                    : isCurrent
                    ? 'bg-[var(--amber)] text-[var(--brand-navy)] font-bold ring-2 ring-[var(--amber)]/20'
                    : 'bg-[var(--card-bg)] border border-[var(--lead)] text-[var(--text-muted)]'
                }`}
              >
                {isCompleted ? (
                  <AnimatedCheck className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>
              <div className="flex-1 flex items-center justify-between text-xs">
                <span
                  className={`font-semibold ${
                    isCurrent
                      ? 'text-[var(--text-main)]'
                      : isCompleted
                      ? 'text-[var(--brand-green)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {step.label}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {isDeclined && idx === 1
                    ? 'Declined'
                    : isCompleted
                    ? 'Done'
                    : isCurrent
                    ? 'Current'
                    : 'Pending'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
