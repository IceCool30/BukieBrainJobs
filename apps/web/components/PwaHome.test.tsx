import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import PwaHome from './PwaHome';

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    disconnect() {}
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('PwaHome', () => {
  it('preserves the selected city when a service card is chosen', () => {
    const onSelectCategory = vi.fn();
    render(<PwaHome onOpenDrawer={vi.fn()} onSelectCategory={onSelectCategory} />);

    fireEvent.click(screen.getByRole('button', { name: /lagos/i }));
    fireEvent.click(screen.getByRole('option', { name: /abuja/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /generator servicing & repair/i })[1]!);

    expect(onSelectCategory).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'generator' }),
      'Abuja (FCT)',
    );
  });

  it('shows a visible focus ring on service cards', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const serviceCard = screen.getAllByRole('button', { name: /generator servicing & repair/i })[1]!;
    expect(serviceCard.className).toContain('focus-visible:ring-2');
    expect(serviceCard.className).toContain('focus-visible:ring-[var(--amber)]');
  });

  it('renders explainer sections Before you book and FAQ on mobile homepage', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    expect(screen.getByRole('heading', { name: /before you book/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^faq$/i })).toBeInTheDocument();
  });

  it('uses Outlier coral for the navy-text search action', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const searchButton = screen.getByRole('button', { name: /^search$/i });
    expect(searchButton.className).toContain('bg-[var(--outlier-coral)]');
    expect(searchButton.className).toContain('text-[#001A41]');
    expect(searchButton.className).toContain('hover:bg-[var(--outlier-coral-hover)]');
  });

  it('renders subtitle text below search bar in high-contrast light text over hero backdrop', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const subtitle = screen.getByText(/Find a BrainWorker for the job, or offer your skills/i);
    expect(subtitle.className).toContain('text-slate-100');
    expect(subtitle.className).not.toContain('text-[var(--text-main)]');
  });

  it('keeps compact typography scale on the mobile hero headline, subtitle, and section header', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.className).toContain('text-lg');
    expect(heading.className).not.toContain('text-2xl');

    const subtitle = screen.getByText(/Find a BrainWorker for the job, or offer your skills/i);
    expect(subtitle.className).toContain('text-xs');
    expect(subtitle.className).toContain('font-medium');
    expect(subtitle.className).not.toContain('text-sm');
    expect(subtitle.className).not.toContain('font-bold');

    const sectionHeading = screen.getByRole('heading', { level: 2, name: /browse services/i });
    expect(sectionHeading.className).toContain('text-base');
    expect(sectionHeading.className).not.toContain('text-2xl');
  });

  it('renders an enlarged standalone mobile logo without an adjacent wordmark span', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const brandLogos = screen.getAllByAltText('BukieBrainJobs');
    const logoIcon = brandLogos.find((img) => img.getAttribute('src')?.includes('logo-icon.png'));
    expect(logoIcon).toBeDefined();
    expect(logoIcon?.className).toContain('h-11');
    expect(logoIcon?.className).toContain('w-11');
    expect(logoIcon?.parentElement?.querySelector('span')).toBeNull();
  });

  it('maintains obsidian dark theme fill across themes for the mobile hero section', () => {
    const { container } = render(<PwaHome onOpenDrawer={vi.fn()} />);

    const heroSection = container.querySelector('section');
    expect(heroSection).toBeInTheDocument();
    expect(heroSection?.className).toContain('bg-[#0B0E13]');
  });
});
