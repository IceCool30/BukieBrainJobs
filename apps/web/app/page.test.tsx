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
  sessionStorage.removeItem('bbj_home_city');
  vi.unstubAllGlobals();
});

describe('CustomerHomepage', () => {
  it('exports the marketplace metadata from the server entry', () => {
    expect(metadata.title).toBe('BukieBrainJobs | Find trusted local BrainWorkers');
    expect(metadata.description).toBe(
      'Explore local service categories, prepare booking details, and find flexible work with BukieBrainJobs.',
    );
  });

  it('shares one set of profile, booking and FAQ anchors across layouts', () => {
    const { container } = render(<CustomerHomepage />);
    for (const id of ['workers', 'how-it-works', 'faq']) {
      expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
    }
    expect(screen.getByRole('heading', { name: /before you book/i })).toBeVisible();
    expect(screen.getByRole('heading', { name: /^faq$/i })).toBeVisible();
  });

  it('uses the desktop city for the service gallery and worker profiles', () => {
    render(<CustomerHomepage />);
    const desktop = within(screen.getByTestId('homepage-desktop-tree'));
    fireEvent.click(desktop.getByRole('button', { name: /lagos/i }));
    fireEvent.click(desktop.getByRole('option', { name: /abuja/i }));
    fireEvent.click(desktop.getByRole('button', { name: /generator servicing & repair/i }));
    const params = new URL(String(push.mock.calls[0]?.[0]), 'https://localhost').searchParams;
    expect(params.get('city')).toBe('Abuja (FCT)');
    expect(screen.getByRole('link', { name: /emeka nwosu/i })).toHaveAttribute(
      'href', '/brainworkers/bw-1?city=Abuja%20(FCT)',
    );
  });

  it('restores an active city when returning from a profile in this tab', () => {
    const page = render(<CustomerHomepage />);
    const home = within(screen.getByTestId('homepage-mobile-tree'));
    fireEvent.click(home.getByRole('button', { name: /lagos/i }));
    fireEvent.click(home.getByRole('option', { name: /abuja/i }));
    page.unmount();
    render(<CustomerHomepage />);
    expect(screen.getAllByRole('button', { name: /choose city: abuja/i })).toHaveLength(2);
  });

  it('ignores a saved city that is not active', () => {
    sessionStorage.setItem('bbj_home_city', 'unknown');
    render(<CustomerHomepage />);
    expect(screen.getAllByRole('button', { name: /choose city: lagos/i })).toHaveLength(2);
  });

  it('keeps the selected city in the lower service link', () => {
    render(<CustomerHomepage />);
    const home = within(screen.getByTestId('homepage-mobile-tree'));
    fireEvent.click(home.getByRole('button', { name: /lagos/i }));
    fireEvent.click(home.getByRole('option', { name: /abuja/i }));
    expect(screen.getByRole('link', { name: 'Find a service' })).toHaveAttribute(
      'href', '/services?city=Abuja%20(FCT)',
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
    fireEvent.click(mobileTree.getAllByRole('button', { name: /generator servicing & repair/i })[0]!);

    const url = String(push.mock.calls[0]?.[0] ?? '');
    const params = new URLSearchParams(url.split('?')[1]);
    expect(url).toMatch(/^\/services\?/);
    expect(params.get('city')).toBe('Abuja (FCT)');
    expect(params.get('category')).toBe('generator');
  });
});
