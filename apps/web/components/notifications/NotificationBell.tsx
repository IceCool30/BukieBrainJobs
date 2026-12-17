// apps/web/components/notifications/NotificationBell.tsx
// Phase 6 GREEN: Navigation Header Bell & Unread Badge Implementation
// Authoritative References:
// - docs/specs/WEB-018-test-first-implementation-plan.md (Suite 8: INT-003, INT-004)
// - docs/specs/WEB-018-ux-design-specification.md (Section 4)
// - docs/specs/WEB-018-architecture-contract.md (Section 2 & 3)

'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Bell } from 'lucide-react';
import type { INotificationRepository } from '../../lib/notifications/types';
import { getNotificationRepository } from '../../lib/notifications/repository';
import { getMockAuthenticatedUser } from '../../lib/auth/storage';

export interface NotificationBellProps {
  customerId?: string | undefined;
  repository?: INotificationRepository | undefined;
  onClick?: (() => void) | undefined;
  className?: string | undefined;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  customerId,
  repository,
  onClick,
  className,
}) => {
  const router = useRouter();
  const repo = useMemo(() => repository ?? getNotificationRepository(), [repository]);

  const resolvedCustomerId = useMemo(() => {
    if (customerId && customerId.trim().length > 0) {
      return customerId.trim();
    }
    return getMockAuthenticatedUser()?.id ?? '';
  }, [customerId]);

  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [countUnavailable, setCountUnavailable] = useState(false);

  const fetchCount = useCallback(async () => {
    if (!resolvedCustomerId) {
      setUnreadCount(0);
      setCountUnavailable(false);
      return;
    }
    try {
      const count = await repo.getUnreadCount(resolvedCustomerId);
      setUnreadCount(count);
      setCountUnavailable(false);
    } catch {
      // Keep the last known count and tell the user the refresh failed.
      setCountUnavailable(true);
    }
  }, [resolvedCustomerId, repo]);

  useEffect(() => {
    void fetchCount();

    if (resolvedCustomerId && typeof repo.subscribe === 'function') {
      const unsubscribe = repo.subscribe(resolvedCustomerId, () => {
        void fetchCount();
      });
      return () => {
        unsubscribe();
      };
    }
  }, [fetchCount, resolvedCustomerId, repo]);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push('/notifications');
    }
  };

  const badgeText = unreadCount > 99 ? '99+' : unreadCount.toString();
  const countLabel =
    unreadCount > 0 ? `${badgeText} unread notifications` : 'Notifications';
  const accessibilityLabel = countUnavailable
    ? unreadCount > 0
      ? `${countLabel}. Unread count could not be refreshed.`
      : 'Notifications. Unread count unavailable.'
    : countLabel;

  return (
    <button
      type="button"
      data-testid="notification-bell"
      onClick={handleClick}
      aria-label={accessibilityLabel}
      title={countUnavailable ? 'Unread count unavailable' : undefined}
      className={
        className ??
        'relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--card-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2 cursor-pointer'
      }
    >
      <Bell className="w-5 h-5" aria-hidden="true" />

      {unreadCount > 0 && (
        <span
          data-testid="notification-bell-badge"
          aria-label={`${badgeText} unread notifications`}
          className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold leading-none text-[var(--brand-navy)] bg-[var(--amber)] rounded-full ring-2 ring-[var(--card-bg)]"
        >
          {badgeText}
        </span>
      )}
    </button>
  );
};
