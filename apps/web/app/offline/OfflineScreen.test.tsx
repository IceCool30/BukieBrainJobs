import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import OfflinePage from './page';

describe('PWA Offline Fallback Page', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    // Mock window.location.reload
    Object.defineProperty(window, 'location', {
      writable: true,
      configurable: true,
      value: { ...originalLocation, reload: vi.fn(), replace: vi.fn(), pathname: '/verify' },
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      writable: true,
      configurable: true,
      value: originalLocation,
    });
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('renders official branding, offline illustration, and accessible heading', () => {
    render(<OfflinePage />);

    expect(screen.getByRole('heading', { level: 1, name: /You're Currently Offline/i })).toBeInTheDocument();
    expect(screen.getByText(/reconnect/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry Connection/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /View Cached Dashboard/i })).toBeNull();
    expect(screen.getByRole('link', { name: /Return to Home/i })).toBeInTheDocument();
  });

  it('offers only a cached dashboard document, not a prefetched data response', async () => {
    const match = vi.fn().mockResolvedValue(new Response('', { headers: { 'Content-Type': 'text/html' } }));
    vi.stubGlobal('caches', { match });
    render(<OfflinePage />);
    const link = await screen.findByRole('link', { name: /view cached dashboard/i });
    expect(link).toHaveAttribute('href', '/dashboard?state=offline');
    expect(match).toHaveBeenCalledWith('/dashboard?state=offline');
  });

  it('does not promise access when cache storage is blocked', async () => {
    const match = vi.fn().mockRejectedValue(new Error('Storage unavailable'));
    vi.stubGlobal('caches', { match });
    render(<OfflinePage />);
    await Promise.resolve();
    expect(match).toHaveBeenCalledOnce();
    expect(screen.queryByRole('link', { name: /cached dashboard/i })).toBeNull();
    expect(screen.queryByText(/will not be lost/i)).toBeNull();
  });

  it('leaves a direct visit to the offline page when the connection returns', () => {
    window.location.pathname = '/offline';
    render(<OfflinePage />);
    fireEvent(window, new Event('online'));
    expect(window.location.replace).toHaveBeenCalledWith('/');
  });

  it('triggers window reload when clicking Retry Connection while online', () => {
    // Mock navigator.onLine as true
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);

    render(<OfflinePage />);
    const retryBtn = screen.getByRole('button', { name: /Retry Connection/i });
    fireEvent.click(retryBtn);

    expect(window.location.reload).toHaveBeenCalled();
  });

  it('displays connection checking feedback when retry button is clicked while still offline', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);

    render(<OfflinePage />);
    const retryBtn = screen.getByRole('button', { name: /Retry Connection/i });
    fireEvent.click(retryBtn);

    const statusNotice = await screen.findByRole('status');
    expect(statusNotice).toBeInTheDocument();
    expect(screen.getByText(/Still offline\. Please check your internet or mobile data connection\./i)).toBeInTheDocument();
  });
});
