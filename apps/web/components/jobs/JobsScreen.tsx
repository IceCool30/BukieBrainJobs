'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AlertTriangle,
  RotateCcw,
  Briefcase,
} from 'lucide-react';
import {
  CustomerActivityViewModel,
  ActivityFilterView,
  CustomerActivityItem,
} from '@bukiebrainjobs/types';
import {
  getMockAuthenticatedUser,
  setMockAuthenticatedUser,
  getPreservedJobDraft,
} from '../../lib/auth/storage';
import { AuthUser } from '../../lib/auth/types';
import {
  resolveJobsContext,
  normalizeFilterView,
  getCustomerActivityRepository,
  MockCustomerActivityRepository,
} from '../../lib/jobs';
import { ActivityCard } from './ActivityCard';
import { ActivityDetail } from './ActivityDetail';
import { ActivityFilters } from './ActivityFilters';
import {
  JobsLoadingSkeleton,
  JobsFirstRunEmptyState,
  JobsFilteredEmptyState,
  JobsPartialFailureNotice,
  JobsOfflineBanner,
  JobsNewJobNotice,
} from './JobsEmptyStates';
import {
  JobsSidebar,
  JobsMobileBottomNav,
  JobsNoticeDialog,
} from './JobsNavigation';

export default function JobsScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Auth & customer state
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Filter & selection state
  const [activeFilter, setActiveFilter] = useState<ActivityFilterView>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  // Activities state backed by repository
  const [activitiesList, setActivitiesList] = useState<CustomerActivityItem[]>([]);
  const [isMutating, setIsMutating] = useState(false);
  const [mutationError, setMutationError] = useState<string | null>(null);

  // Recovery overrides
  const [partialFailureCleared, setPartialFailureCleared] = useState(false);

  // Retry handler for partial failure: re-reads scoped repository and clears partial failure flag
  const handleRetryPartialFailure = useCallback(() => {
    if (!currentUser?.id) {
      setPartialFailureCleared(true);
      return;
    }
    const repo = getCustomerActivityRepository();
    if (repo instanceof MockCustomerActivityRepository) {
      setActivitiesList(repo.getSynchronousActivities(currentUser.id));
      setPartialFailureCleared(true);
      setMutationError(null);
      return;
    }
    setMutationError(null);
    repo
      .getActivities(currentUser.id)
      .then((items) => {
        setActivitiesList(items);
        setPartialFailureCleared(true);
      })
      .catch(() => {
        setPartialFailureCleared(false);
        setMutationError('Activity could not be refreshed. Check your connection and try again.');
      });
  }, [currentUser]);

  // Notice dialog for future capability placeholders
  const [activeNoticeDialog, setActiveNoticeDialog] = useState<'messages' | null>(null);

  // Check authentication on mount
  useEffect(() => {
    const user = getMockAuthenticatedUser();
    const repo = getCustomerActivityRepository();
    if (user?.id && repo instanceof MockCustomerActivityRepository) {
      setActivitiesList(repo.getSynchronousActivities(user.id));
    }
    setCurrentUser(user);
    setAuthChecked(true);
  }, []);

  // Sync with repository on user change
  useEffect(() => {
    if (!currentUser?.id) return;
    const repo = getCustomerActivityRepository();
    repo
      .getActivities(currentUser.id)
      .then((items) => {
        setActivitiesList(items);
      })
      .catch(() => {
        setMutationError('Activity could not be refreshed. Check your connection and try again.');
      });
  }, [currentUser]);

  // Sync URL query params on mount & searchParams changes
  useEffect(() => {
    const viewParam = searchParams.get('view');
    setActiveFilter(normalizeFilterView(viewParam));

    const idParam = searchParams.get('id')?.trim();
    if (idParam) {
      setSelectedId(idParam);
      setMobileDetailOpen(true);
    } else {
      setSelectedId(null);
      setMobileDetailOpen(false);
    }
  }, [searchParams]);

  // Mutation Handlers
  const handleCancelActivity = useCallback(
    async (activityId: string, reason: string) => {
      if (!currentUser || !currentUser.id) {
        setMutationError('Authentication required to cancel activity');
        return;
      }
      setIsMutating(true);
      setMutationError(null);
      try {
        const repo = getCustomerActivityRepository();
        const updated = await repo.mutateJobStatus(currentUser.id, activityId, {
          type: 'CANCEL',
          reason,
        });
        setActivitiesList((prev) =>
          prev.map((item) =>
            item.id === updated.id || item.referenceCode === updated.referenceCode
              ? updated
              : item
          )
        );
      } catch (err) {
        setMutationError(err instanceof Error ? err.message : 'Failed to cancel request');
      } finally {
        setIsMutating(false);
      }
    },
    [currentUser]
  );


  // Compute view model
  const viewModel: CustomerActivityViewModel = useMemo(() => {
    const preservedJob = getPreservedJobDraft();
    const vm = resolveJobsContext(searchParams, currentUser, preservedJob, activitiesList);

    // Filter view override if local state changed
    let activities = vm.activities;
    if (activeFilter === 'active') {
      activities = vm.activeActivities;
    } else if (activeFilter === 'upcoming') {
      activities = vm.upcomingActivities;
    } else if (activeFilter === 'past') {
      activities = vm.pastActivities;
    } else {
      activities = vm.allActivities;
    }

    // Apply client-side manual recovery overrides (strictly scoped to customer activitiesList)
    if (partialFailureCleared && vm.hasPartialFailure) {
      const restoredActive = activitiesList.filter(
        (a) =>
          a.status === 'in_progress' ||
          a.status === 'awaiting_progress' ||
          a.status === 'request_received'
      );
      const restoredAll = [...restoredActive, ...vm.upcomingActivities, ...vm.pastActivities];
      return {
        ...vm,
        currentFilter: activeFilter,
        activities: activeFilter === 'active' ? restoredActive : restoredAll,
        allActivities: restoredAll,
        activeActivities: restoredActive,
        totalCount: restoredAll.length,
        hasPartialFailure: false,
        failedSection: undefined,
      };
    }

    return {
      ...vm,
      currentFilter: activeFilter,
      activities,
    };
  }, [searchParams, currentUser, activeFilter, partialFailureCleared, activitiesList]);

  const rawIdParam = searchParams.get('id')?.trim();
  const targetId = rawIdParam || selectedId;

  // Auto-select first activity if none selected and on desktop
  const activeSelectedActivity = useMemo(() => {
    if (targetId) {
      return (
        viewModel.activities.find(
          (a) => a.id === targetId || a.referenceCode === targetId
        ) ||
        viewModel.allActivities.find(
          (a) => a.id === targetId || a.referenceCode === targetId
        )
      );
    }
    return viewModel.activities[0] || viewModel.allActivities[0];
  }, [targetId, viewModel.activities, viewModel.allActivities]);

  // Navigation handlers
  const handleFilterChange = useCallback(
    (newFilter: ActivityFilterView) => {
      setActiveFilter(newFilter);
      const params = new URLSearchParams(searchParams.toString());
      if (newFilter === 'all') {
        params.delete('view');
      } else {
        params.set('view', newFilter);
      }
      const queryString = params.toString();
      router.push(queryString ? `/jobs?${queryString}` : '/jobs');
    },
    [router, searchParams]
  );

  const handleSelectActivity = useCallback(
    (id: string) => {
      setSelectedId(id);
      setMobileDetailOpen(true);
      const params = new URLSearchParams(searchParams.toString());
      params.set('id', id);
      router.push(`/jobs?${params.toString()}`);
    },
    [router, searchParams]
  );

  const handleCloseMobileDetail = useCallback(() => {
    setMobileDetailOpen(false);
    setSelectedId(null);
    const params = new URLSearchParams(searchParams.toString());
    params.delete('id');
    const queryString = params.toString();
    router.push(queryString ? `/jobs?${queryString}` : '/jobs');
  }, [router, searchParams]);

  const handleSignOut = useCallback(() => {
    setMockAuthenticatedUser(null);
    setCurrentUser(null);
    setActivitiesList([]);
    router.push('/login');
  }, [router]);

  // 1. Unauthenticated state check
  if (!authChecked) {
    return <div className="min-h-screen bg-[var(--bg)]" aria-busy="true" />;
  }

  if (authChecked && !currentUser && viewModel.stateMode !== 'auth_failure') {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-6 text-[var(--text-main)] font-sans">
        <div className="max-w-md w-full bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--lead)] shadow-xs text-center">
          <div className="mx-auto w-14 h-14 rounded-lg bg-[var(--tag-bg)] border border-[var(--lead)] text-[var(--amber)] flex items-center justify-center mb-5">
            <Briefcase className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold font-display tracking-trades uppercase text-[var(--text-main)] mb-2">
            Sign in to view your activity
          </h1>
          <p className="text-[var(--text-muted)] text-sm mb-6">
            Please sign in to access your BukieBrainJobs service requests, active bookings, and scheduled work.
          </p>
          <div className="space-y-3">
            <Link
              href="/login?redirect=/jobs"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[var(--amber)] text-[var(--brand-navy)] font-bold hover:bg-[var(--amber-hover)] transition cursor-pointer shadow-xs"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[var(--card-bg)] border border-[var(--lead)] text-[var(--text-main)] font-bold hover:bg-[var(--card-hover)] transition shadow-xs"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. Full failure state
  if (viewModel.stateMode === 'auth_failure') {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-6 text-[var(--text-main)] font-sans">
        <div className="max-w-md w-full bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--danger-border)] shadow-xs text-center text-[var(--text-main)]">
          <div className="mx-auto w-14 h-14 rounded-lg bg-[var(--danger-dim)] border border-[var(--danger-border)] text-[var(--danger)] flex items-center justify-center mb-5">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold font-display text-[var(--text-main)] mb-2">
            We could not load your activity
          </h1>
          <p className="text-[var(--text-muted)] text-sm mb-6">
            There was a connection issue loading your current jobs and bookings. Please refresh or retry.
          </p>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--amber)] text-[var(--brand-navy)] font-bold hover:bg-[var(--amber-hover)] transition cursor-pointer shadow-xs"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retry</span>
            </button>
            <Link
              href="/dashboard"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[var(--card-bg)] border border-[var(--lead)] text-[var(--text-main)] font-bold hover:bg-[var(--card-hover)] transition shadow-xs"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Main Authenticated Surface
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] font-sans pb-24 lg:pb-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:flex lg:gap-10">
        {/* Desktop Authenticated Sidebar */}
        <JobsSidebar
          customer={viewModel.customer}
          onSignOut={handleSignOut}
          onOpenNoticeDialog={setActiveNoticeDialog}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Page Heading */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-[28px] sm:text-[36px] leading-tight font-bold font-display tracking-trades text-[var(--text-main)]">
                Jobs & Bookings
              </h1>
              <p className="text-[var(--text-muted)] text-sm mt-1">
                Keep track of your service requests, bookings, and activity in one place.
              </p>
            </div>
          </div>

          {/* Offline Banner */}
          {viewModel.isOffline && <JobsOfflineBanner />}

          {/* New Job Notification Notice */}
          {viewModel.newJobNotice && (
            <JobsNewJobNotice notice={viewModel.newJobNotice} />
          )}

          {/* Partial Failure Sync Issue Notice */}
          {viewModel.hasPartialFailure && (
            <JobsPartialFailureNotice
              onRetry={handleRetryPartialFailure}
            />
          )}

          {mutationError && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-dim)] p-3 text-xs text-[var(--danger)]"
            >
              {mutationError}
            </div>
          )}

          {/* Activity Filter Bar with Stable Tab Counts */}
          <ActivityFilters
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            counts={{
              all: viewModel.totalCount,
              active: viewModel.activeActivities.length,
              upcoming: viewModel.upcomingActivities.length,
              past: viewModel.pastActivities.length,
            }}
          />

          {/* Loading Skeleton */}
          {viewModel.stateMode === 'loading' && <JobsLoadingSkeleton />}

          {/* First-Run Empty State (only when no explicit deep-link id is requested) */}
          {!targetId &&
            (viewModel.stateMode === 'first_run' || viewModel.totalCount === 0) &&
            viewModel.stateMode !== 'loading' && <JobsFirstRunEmptyState />}

          {/* Filtered Empty State (only when no explicit deep-link id is requested) */}
          {!targetId &&
            viewModel.stateMode !== 'first_run' &&
            viewModel.stateMode !== 'loading' &&
            viewModel.totalCount > 0 &&
            viewModel.activities.length === 0 && (
              <JobsFilteredEmptyState
                filter={activeFilter}
                onResetFilter={() => handleFilterChange('all')}
              />
            )}

          {/* Master-Detail 12-Column Layout */}
          {viewModel.stateMode !== 'loading' &&
            (Boolean(targetId) ||
              (viewModel.stateMode !== 'first_run' && viewModel.totalCount > 0)) && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Master List (5 columns on desktop) - rendered when activities exist */}
                {viewModel.activities.length > 0 && (
                  <div
                    className="lg:col-span-5 space-y-3"
                    role="feed"
                    aria-label="Activity list"
                  >
                    {viewModel.activities.map((activity, index) => (
                      <ActivityCard
                        key={activity.id}
                        activity={activity}
                        isSelected={
                          !targetId
                            ? index === 0
                            : (activity.id === targetId || activity.referenceCode === targetId)
                        }
                        onSelect={() => handleSelectActivity(activity.id)}
                      />
                    ))}
                  </div>
                )}

                {/* Detail Pane (7 columns when master list is present, 12 columns if no master list) */}
                <ActivityDetail
                  className={viewModel.activities.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}
                  activity={activeSelectedActivity}
                  requestedId={targetId}
                  isMobileOpen={mobileDetailOpen || Boolean(rawIdParam)}
                  onCloseMobile={handleCloseMobileDetail}
                  onResetSelected={() => {
                    setSelectedId(null);
                    setMobileDetailOpen(false);
                    const params = new URLSearchParams(searchParams.toString());
                    params.delete('id');
                    const queryString = params.toString();
                    router.push(queryString ? `/jobs?${queryString}` : '/jobs');
                  }}
                  onCancel={handleCancelActivity}
                  isMutating={isMutating}
                  mutationError={mutationError}
                  onClearMutationError={() => setMutationError(null)}
                />
              </div>
            )}
        </main>
      </div>

      {/* Mobile Persistent Bottom Navigation */}
      <JobsMobileBottomNav onOpenNoticeDialog={setActiveNoticeDialog} />

      {/* Capability Notice Dialog */}
      <JobsNoticeDialog
        dialog={activeNoticeDialog}
        onClose={() => setActiveNoticeDialog(null)}
      />
    </div>
  );
}
