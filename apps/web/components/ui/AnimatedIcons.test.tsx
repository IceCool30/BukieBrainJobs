import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  AnimatedBadgeCheck,
  AnimatedCheck,
  AnimatedCheckDouble,
  AnimatedShieldCheck,
  AnimatedTick,
  AnimatedUserCheck,
} from './AnimatedIcons';
import HowItWorks from '../HowItWorks';
import { DeliveryStatusIcon } from '../messages/DeliveryStatusIcon';

describe('AnimatedIcons', () => {
  it('renders AnimatedTick with circle pop and checkmark stroke-draw classes', () => {
    const { container } = render(<AnimatedTick className="w-5 h-5 text-[#2FE896]" delayMs={90} />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');

    const circle = container.querySelector('circle.bbj-tick-circle');
    const path = container.querySelector('path.bbj-tick-path');
    expect(circle).toBeInTheDocument();
    expect(path).toBeInTheDocument();
    expect(circle?.getAttribute('style')).toContain('90ms');
    expect(path?.getAttribute('style')).toContain('170ms');
  });

  it('renders AnimatedCheck and AnimatedCheckDouble with staggered stroke-draw classes', () => {
    const single = render(<AnimatedCheck className="w-3.5 h-3.5" />);
    expect(single.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();

    const dbl = render(<AnimatedCheckDouble className="w-3.5 h-3.5" />);
    expect(dbl.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();
    expect(dbl.container.querySelector('path.bbj-tick-path-delay')).toBeInTheDocument();
  });

  it('renders animated shield, badge, and user trust icons with draw and settle classes', () => {
    const shield = render(<AnimatedShieldCheck className="w-4 h-4" />);
    expect(shield.container.querySelector('svg.bbj-icon-settle')).toBeInTheDocument();
    expect(shield.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();

    const badge = render(<AnimatedBadgeCheck className="w-4 h-4" />);
    expect(badge.container.querySelector('svg.bbj-icon-settle')).toBeInTheDocument();
    expect(badge.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();

    const user = render(<AnimatedUserCheck className="w-4 h-4" />);
    expect(user.container.querySelector('svg.bbj-icon-settle')).toBeInTheDocument();
    expect(user.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();
  });

  it('renders staggered animated ticks and shield icons in HowItWorks without fake live pulses', () => {
    const { container } = render(<HowItWorks />);

    const tickCircles = container.querySelectorAll('circle.bbj-tick-circle');
    expect(tickCircles.length).toBeGreaterThanOrEqual(3);
    // Static marketing previews no longer fake a live arrival pulse.
    expect(container.querySelector('.bbj-beacon-ring')).not.toBeInTheDocument();
    expect(container.querySelector('.bbj-clock-pulse')).not.toBeInTheDocument();
  });

  it('uses the animated circle tick for read messages and animated checks for sent and delivered', () => {
    const sent = render(<DeliveryStatusIcon status="sent" />);
    expect(screen.getByRole('img', { name: 'sent' })).toBeInTheDocument();
    expect(sent.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();

    const delivered = render(<DeliveryStatusIcon status="delivered" />);
    expect(screen.getByRole('img', { name: 'delivered' })).toBeInTheDocument();
    expect(delivered.container.querySelector('path.bbj-tick-path-delay')).toBeInTheDocument();

    const read = render(<DeliveryStatusIcon status="read" />);
    const readBadge = screen.getByRole('img', { name: 'read' });
    expect(readBadge).toHaveClass('text-[var(--brand-green)]');
    expect(read.container.querySelector('circle.bbj-tick-circle')).toBeInTheDocument();
    expect(read.container.querySelector('path.bbj-tick-path')).toBeInTheDocument();
  });
});
