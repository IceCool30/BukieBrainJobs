import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import CustomerHomepage, { metadata } from './page';

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
vi.mock('../components/Navbar', () => ({ default: () => null }));
vi.mock('../components/Footer', () => ({ default: () => null }));

beforeEach(() => {
  push.mockClear();
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    disconnect() {}
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('CustomerHomepage', () => {
  it('exports the marketplace metadata from the server entry', () => {
    expect(metadata.title).toBe('BukieBrainJobs | Find trusted local BrainWorkers');
    expect(metadata.description).toBe(
      'Explore local service categories, prepare booking details, and find flexible work with BukieBrainJobs.',
    );
  });

  it('keeps the selected city in the service-discovery URL after choosing a category', () => {
    render(<CustomerHomepage />);

    // The server entry renders both the desktop marketing tree and the mobile
    // web/PWA tree; responsive visibility is CSS only, so both trees are in the
    // DOM and the discovery flow under test runs through the mobile/PWA tree.
    const mobileTree = within(screen.getByTestId('homepage-mobile-tree'));
    fireEvent.click(mobileTree.getByRole('button', { name: /lagos/i }));
    fireEvent.click(mobileTree.getAllByRole('option', { name: /abuja/i })[0]!);
    fireEvent.click(mobileTree.getAllByRole('button', { name: /generator servicing & repair/i })[1]!);

    const url = String(push.mock.calls[0]?.[0] ?? '');
    const params = new URLSearchParams(url.split('?')[1]);
    expect(url).toMatch(/^\/services\?/);
    expect(params.get('city')).toBe('Abuja (FCT)');
    expect(params.get('category')).toBe('generator');
  });
});
