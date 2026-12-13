'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface AnimatedIconProps extends React.SVGProps<SVGSVGElement> {
  /** Optional stagger delay in milliseconds for checklist rows. */
  delayMs?: number | undefined;
}

const DEFAULT_SVG_PROPS = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function getDelayStyle(
  delayMs: number | undefined,
  style: React.CSSProperties | undefined,
): React.CSSProperties | undefined {
  if (!delayMs) return style;
  return { ...style, animationDelay: `${delayMs}ms` };
}

/**
 * Animated circle-check tick matching Lucide CircleCheck geometry.
 * Replays cleanly when remounted (e.g. step switch) and honours reduced motion in CSS.
 */
export function AnimatedTick({
  className = '',
  delayMs,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: AnimatedIconProps) {
  const circleStyle = getDelayStyle(delayMs, style);
  const pathStyle = delayMs
    ? { animationDelay: `${delayMs + 80}ms` }
    : undefined;

  return (
    <svg
      {...DEFAULT_SVG_PROPS}
      aria-hidden={ariaHidden}
      className={className}
      style={style}
      {...rest}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        className="bbj-tick-circle"
        style={circleStyle}
      />
      <path
        d="m9 12 2 2 4-4"
        className="bbj-tick-path"
        style={pathStyle}
      />
    </svg>
  );
}

/** Animated single checkmark tick matching Lucide Check geometry. */
export function AnimatedCheck({
  className = '',
  delayMs,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: AnimatedIconProps) {
  return (
    <svg
      {...DEFAULT_SVG_PROPS}
      aria-hidden={ariaHidden}
      className={className}
      style={style}
      {...rest}
    >
      <path
        d="M20 6 9 17l-5-5"
        className="bbj-tick-path"
        style={getDelayStyle(delayMs, undefined)}
      />
    </svg>
  );
}

/** Animated double checkmark tick matching Lucide CheckCheck geometry. */
export function AnimatedCheckDouble({
  className = '',
  delayMs = 0,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: AnimatedIconProps) {
  return (
    <svg
      {...DEFAULT_SVG_PROPS}
      aria-hidden={ariaHidden}
      className={className}
      style={style}
      {...rest}
    >
      <path
        d="M18 6 7 17l-5-5"
        className="bbj-tick-path"
        style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
      />
      <path
        d="m22 10-7.5 7.5L13 16"
        className="bbj-tick-path-delay"
        style={delayMs ? { animationDelay: `${delayMs + 140}ms` } : undefined}
      />
    </svg>
  );
}

/** Animated shield-check icon matching Lucide ShieldCheck geometry. */
export function AnimatedShieldCheck({
  className = '',
  delayMs,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: AnimatedIconProps) {
  return (
    <svg
      {...DEFAULT_SVG_PROPS}
      aria-hidden={ariaHidden}
      className={`bbj-icon-settle ${className}`.trim()}
      style={getDelayStyle(delayMs, style)}
      {...rest}
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path
        d="m9 12 2 2 4-4"
        className="bbj-tick-path"
        style={delayMs ? { animationDelay: `${delayMs + 80}ms` } : undefined}
      />
    </svg>
  );
}

/** Animated badge-check seal matching Lucide BadgeCheck geometry. */
export function AnimatedBadgeCheck({
  className = '',
  delayMs,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: AnimatedIconProps) {
  return (
    <svg
      {...DEFAULT_SVG_PROPS}
      aria-hidden={ariaHidden}
      className={`bbj-icon-settle ${className}`.trim()}
      style={getDelayStyle(delayMs, style)}
      {...rest}
    >
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path
        d="m9 12 2 2 4-4"
        className="bbj-tick-path"
        style={delayMs ? { animationDelay: `${delayMs + 80}ms` } : undefined}
      />
    </svg>
  );
}

/** Animated user verification icon matching Lucide UserCheck geometry. */
export function AnimatedUserCheck({
  className = '',
  delayMs,
  style,
  'aria-hidden': ariaHidden = true,
  ...rest
}: AnimatedIconProps) {
  return (
    <svg
      {...DEFAULT_SVG_PROPS}
      aria-hidden={ariaHidden}
      className={`bbj-icon-settle ${className}`.trim()}
      style={getDelayStyle(delayMs, style)}
      {...rest}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path
        d="m16 11 2 2 4-4"
        className="bbj-tick-path"
        style={delayMs ? { animationDelay: `${delayMs + 80}ms` } : undefined}
      />
    </svg>
  );
}

/**
 * Returns an incrementing replay key once the attached element enters the
 * viewport so below-the-fold tick and trust icon animations play on scroll.
 */
export function useReplayOnView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [viewCycle, setViewCycle] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let triggered = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (triggered || !entries[0]?.isIntersecting) return;
        triggered = true;
        setViewCycle((count) => count + 1);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, viewCycle };
}
