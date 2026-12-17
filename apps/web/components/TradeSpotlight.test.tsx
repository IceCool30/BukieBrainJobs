import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TradeSpotlight } from './TradeSpotlight';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('TradeSpotlight photo cycling', () => {
  it('shows the solar technician and electrical service on initial load', () => {
    render(<TradeSpotlight city="Lagos" />);

    expect(screen.getByAltText(/rooftop solar/i)).toHaveAttribute('src', '/images/spark.webp');
    expect(screen.queryByAltText(/carpenter planing/i)).toBeNull();
    expect(screen.getByRole('link', { name: /Electrical & solar/i })).toHaveAttribute(
      'href',
      '/services/electrical?city=Lagos',
    );
  });

  it('does not advance without user interaction', () => {
    vi.useFakeTimers();
    render(<TradeSpotlight city="Lagos" />);
    vi.advanceTimersByTime(60_000);

    expect(screen.getByAltText(/rooftop solar/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Electrical & solar/i })).toBeInTheDocument();
  });

  it('starts with solar again after the homepage remounts', () => {
    const { unmount } = render(<TradeSpotlight city="Lagos" />);
    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    expect(screen.getByRole('link', { name: /Carpentry/i })).toBeInTheDocument();
    unmount();
    render(<TradeSpotlight city="Lagos" />);

    expect(screen.getByAltText(/rooftop solar/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Electrical & solar/i })).toBeInTheDocument();
  });

  it('cycles through every service and returns to solar', () => {
    render(<TradeSpotlight city="Lagos" />);
    const next = screen.getByRole('button', { name: 'Next service' });
    fireEvent.click(next);
    expect(screen.getByRole('link', { name: /Carpentry/i })).toBeInTheDocument();
    fireEvent.click(next);
    expect(screen.getByRole('link', { name: /AC repair/i })).toBeInTheDocument();
    fireEvent.click(next);
    expect(screen.getByRole('link', { name: /Electrical & solar/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Previous service' }));
    expect(screen.getByRole('link', { name: /AC repair/i })).toBeInTheDocument();
  });

  it('keeps the visible photo while the latest requested photo loads', () => {
    render(<TradeSpotlight city="Lagos" />);
    const initialPhoto = screen.getByAltText(/rooftop solar/i);
    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    const stalePhoto = screen.getByAltText(/carpenter planing/i);

    expect(initialPhoto).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Carpentry/i })).toHaveAttribute(
      'href', '/services/carpentry?city=Lagos',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    fireEvent.load(stalePhoto);
    expect(initialPhoto).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /AC repair/i })).toHaveAttribute(
      'href', '/services/ac?city=Lagos',
    );
    const latestPhoto = screen.getByAltText(/air conditioner/i);
    fireEvent.load(latestPhoto);
    fireEvent.transitionEnd(latestPhoto, { propertyName: 'opacity' });

    expect(screen.getByAltText(/air conditioner/i)).toBeInTheDocument();
    expect(screen.queryByAltText(/rooftop solar/i)).toBeNull();
  });

  it('shows the requested photo immediately with reduced motion', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
    render(<TradeSpotlight city="Lagos" />);
    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    fireEvent.load(screen.getByAltText(/carpenter planing/i));

    expect(screen.getByAltText(/carpenter planing/i)).toBeInTheDocument();
    expect(screen.queryByAltText(/rooftop solar/i)).toBeNull();
    expect(screen.getByRole('link', { name: /Carpentry/i })).toBeInTheDocument();
  });
});
