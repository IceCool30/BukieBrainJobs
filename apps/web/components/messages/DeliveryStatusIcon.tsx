'use client';

import React from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import type { ClientMessageStatus } from '../../lib/messaging/types';
import { AnimatedCheck, AnimatedCheckDouble, AnimatedTick } from '../ui/AnimatedIcons';

export interface DeliveryStatusIconProps {
  status: ClientMessageStatus;
  className?: string | undefined;
}

const COLOR_CLASSES = {
  sending: 'text-[var(--amber)]',
  sent: 'text-[var(--text-muted)]',
  delivered: 'text-[var(--text-muted)]',
  read: 'text-[var(--brand-green)]',
  failed: 'text-[var(--danger)]',
} as const;

const TITLES = {
  sending: 'Sending',
  sent: 'Sent',
  delivered: 'Delivered',
  read: 'Read',
  failed: 'Alert: Failed to send',
} as const;

export function DeliveryStatusIcon({
  status,
  className = '',
}: DeliveryStatusIconProps) {
  const colorClass = COLOR_CLASSES[status];
  const title = TITLES[status];

  const renderIcon = () => {
    switch (status) {
      case 'sending':
        return <Clock className="w-3.5 h-3.5 bbj-clock-pulse" />;
      case 'sent':
        return <AnimatedCheck className="w-3.5 h-3.5" />;
      case 'delivered':
        return <AnimatedCheckDouble className="w-3.5 h-3.5" />;
      case 'read':
        return <AnimatedTick className="w-3.5 h-3.5" />;
      case 'failed':
        return <AlertCircle className="w-3.5 h-3.5 bbj-icon-settle" />;
    }
  };

  return (
    <span role="img" aria-label={title.toLowerCase()} className={`inline-flex items-center justify-center ${colorClass} ${className}`} title={title}>
      {renderIcon()}
    </span>
  );
}
