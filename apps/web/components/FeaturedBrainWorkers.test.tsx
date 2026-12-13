import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import FeaturedBrainWorkers from './FeaturedBrainWorkers';

describe('FeaturedBrainWorkers', () => {
  it('renders the direct Featured BrainWorkers section heading without the removed vetting subheadline', () => {
    render(<FeaturedBrainWorkers />);

    const heading = screen.getByRole('heading', { level: 2, name: 'Featured BrainWorkers' });
    expect(heading).toBeInTheDocument();
    expect(screen.queryByText(/Strictly vetted through NIN\/BVN/i)).not.toBeInTheDocument();
  });
});
