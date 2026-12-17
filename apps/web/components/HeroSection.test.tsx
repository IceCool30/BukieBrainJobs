import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import HeroSection from './HeroSection';

describe('HeroSection desktop hero component', () => {
  it('renders the owner-approved headline with BukieBrainJobs branding', () => {
    render(<HeroSection />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(
      'Book a skilled local or remote worker in minutes or find flexible work that pays what you are worth only on BukieBrainJobs.'
    );
    expect(heading).not.toHaveTextContent('Hire elite Nigerian artisans');
    expect(heading).not.toHaveTextContent('total escrow protection');

    const brandSpan = screen.getByText('BukieBrainJobs.');
    expect(brandSpan).toHaveTextContent('BukieBrainJobs.');
    expect(brandSpan).toBeVisible();
  });

  it('changes the photograph and destination together, wrapping in both directions', () => {
    render(<HeroSection />);
    const next = screen.getByRole('button', { name: 'Next service' });
    const previous = screen.getByRole('button', { name: 'Previous service' });
    const link = () => screen.getByRole('link', { name: /Electrical & solar/ });
    expect(link()).toHaveAttribute('href', '/services/electrical?city=Lagos');
    expect(screen.getByAltText(/rooftop solar/i)).toHaveAttribute('src', '/images/spark.webp');
    fireEvent.click(previous);
    expect(screen.getByRole('link', { name: /AC repair/ })).toHaveAttribute('href', '/services/ac?city=Lagos');
    expect(screen.getByAltText(/air conditioner/i)).toHaveAttribute('src', '/images/chill.webp');
    fireEvent.click(next);
    expect(link()).toBeVisible();
  });

  it('takes the selected city into the featured service', () => {
    render(<HeroSection />);
    fireEvent.click(screen.getByRole('button', { name: /Lagos/ }));
    fireEvent.click(screen.getByRole('option', { name: /Abuja/ }));
    const link = screen.getByRole('link', { name: /Electrical & solar/ });
    expect(link).toHaveAttribute('href', '/services/electrical?city=Abuja%20(FCT)');
  });

  it('dismisses suggestions without erasing the search', () => {
    render(<HeroSection />);
    const field = screen.getByLabelText('Search for a service');
    fireEvent.change(field, { target: { value: 'Plumbing' } });
    fireEvent.keyDown(field, { key: 'Escape' });
    expect(field).toHaveValue('Plumbing');
    expect(screen.queryByLabelText('Service suggestions')).toBeNull();
  });
});
