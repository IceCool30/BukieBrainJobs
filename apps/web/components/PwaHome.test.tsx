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
    fireEvent.click(screen.getAllByRole('button', { name: /generator servicing & repair/i })[0]!);

    expect(onSelectCategory).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'generator' }),
      'Abuja (FCT)',
    );
  });

  it('shows a visible focus ring on service cards', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const serviceCard = screen.getAllByRole('button', { name: /generator servicing & repair/i })[0]!;
    expect(serviceCard.className).toContain('focus-visible:ring-2');
    expect(serviceCard.className).toContain('focus-visible:ring-[var(--amber)]');
  });

  it('uses Outlier coral for the navy-text search action', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);

    const searchButton = screen.getByRole('button', { name: /^search$/i });
    expect(searchButton.className).toContain('bg-[var(--outlier-coral)]');
    expect(searchButton.className).toContain('text-[#001A41]');
    expect(searchButton.className).toContain('hover:bg-[var(--outlier-coral-hover)]');
  });

  it('shows the service behind the photo without interrupting the search', () => {
    render(<PwaHome onOpenDrawer={vi.fn()} />);
    const field = screen.getByLabelText('Search for a service');
    expect(screen.getByAltText(/rooftop solar/i)).toHaveAttribute('src', '/images/spark.webp');
    expect(screen.getByRole('link', { name: /Electrical & solar/ })).toHaveAttribute('href', '/services/electrical?city=Lagos');
    fireEvent.change(field, { target: { value: 'Cleaning' } });
    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    expect(screen.getByRole('link', { name: /Carpentry/ })).toHaveAttribute('href', '/services/carpentry?city=Lagos');
    expect(field).toHaveValue('Cleaning');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Book a skilled local or remote worker');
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
