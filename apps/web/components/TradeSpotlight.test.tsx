import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TradeSpotlight } from './TradeSpotlight';

describe('TradeSpotlight photo cycling', () => {
  it('keeps the visible photo while the latest requested photo loads', () => {
    render(<TradeSpotlight city="Lagos" />);

    const initialPhoto = screen.getByAltText(/carpenter planing/i);
    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    const stalePhoto = screen.getByAltText(/rooftop solar/i);

    expect(initialPhoto).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Electrical & solar/i })).toHaveAttribute(
      'href',
      '/services/electrical?city=Lagos',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next service' }));
    fireEvent.load(stalePhoto);

    expect(initialPhoto).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /AC repair/i })).toHaveAttribute(
      'href',
      '/services/ac?city=Lagos',
    );

    const latestPhoto = screen.getByAltText(/air conditioner/i);
    fireEvent.load(latestPhoto);
    fireEvent.transitionEnd(latestPhoto, { propertyName: 'opacity' });

    expect(screen.getByAltText(/air conditioner/i)).toBeInTheDocument();
    expect(screen.queryByAltText(/carpenter planing/i)).toBeNull();
  });
});
