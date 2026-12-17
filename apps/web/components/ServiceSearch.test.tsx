import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import HeroSection from './HeroSection';
import PwaHome from './PwaHome';

const key = 'bbj_recent_searches';
const press = (target: Element, key: string) => fireEvent.keyDown(target, { key });

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(key);
});

function openSearch(mobile: boolean) {
  const onSearchSubmit = vi.fn();
  const onSelectCategory = vi.fn();
  const props = { onSearchSubmit, onSelectCategory };
  render(mobile ? <PwaHome {...props} onOpenDrawer={vi.fn()} /> : <HeroSection {...props} />);
  const field = screen.getByRole('combobox', { name: 'Search for a service' });
  fireEvent.focus(field);
  return { field, onSearchSubmit, onSelectCategory };
}

describe.each([false, true])('service search, mobile: %s', mobile => {
  it('never invents a visitor’s search history', () => {
    openSearch(mobile);
    expect(screen.queryByText(/recent searches/i)).toBeNull();
    expect(screen.getAllByRole('option').length).toBeGreaterThan(0);
  });

  it('reports unreadable history without logging the stored query', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    localStorage.setItem(key, 'private search');
    openSearch(mobile);
    expect(screen.queryByText(/recent searches/i)).toBeNull();
    expect(warn).toHaveBeenCalledWith('Search history could not be read.');
    expect(JSON.stringify(warn.mock.calls)).not.toContain('private search');
  });

  it('clears real history and ignores invalid saved entries', () => {
    localStorage.setItem(key, JSON.stringify([null, 'My previous search', 42]));
    openSearch(mobile);
    expect(screen.getByText('My previous search')).toBeVisible();
    expect(screen.queryByText('42')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /clear recent searches/i }));
    expect(localStorage.getItem(key)).toBeNull();
    expect(screen.queryByText('My previous search')).toBeNull();
  });

  it('only highlights a visible option and discards the selection on Escape', () => {
    const { field, onSearchSubmit } = openSearch(mobile);
    fireEvent.change(field, { target: { value: 'pipe' } });
    press(field, 'ArrowDown');
    expect(document.getElementById(field.getAttribute('aria-activedescendant')!)).toHaveTextContent('Plumbing');
    press(field, 'Escape');
    expect(field).not.toHaveAttribute('aria-activedescendant');
    expect(field).toHaveValue('pipe');
    fireEvent.submit(field.closest('form')!);
    expect(onSearchSubmit).toHaveBeenCalledWith('pipe', 'Lagos');
  });

  it('does not highlight a nonexistent result', () => {
    const { field } = openSearch(mobile);
    fireEvent.change(field, { target: { value: 'zzz' } });
    press(field, 'ArrowUp');
    press(field, 'ArrowDown');
    expect(field).not.toHaveAttribute('aria-activedescendant');
  });

  it('cancels city selection and returns focus without changing the city', () => {
    openSearch(mobile);
    const city = screen.getByRole('button', { name: /Lagos/ });
    fireEvent.click(city);
    const current = screen.getByRole('option', { name: /Lagos/ });
    expect(current).toHaveFocus();
    press(current, 'ArrowDown');
    const next = screen.getByRole('option', { name: /Abuja/ });
    expect(next).toHaveFocus();
    press(next, 'Escape');
    expect(city).toHaveFocus();
    expect(city).toHaveTextContent('Lagos');
    expect(city).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes suggestions when moving to the city selector', () => {
    const { field } = openSearch(mobile);
    fireEvent.blur(field, { relatedTarget: screen.getByRole('button', { name: /Lagos/ }) });
    expect(field).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps the chosen city and remembers the selected service', () => {
    const { field, onSelectCategory } = openSearch(mobile);
    fireEvent.click(screen.getByRole('button', { name: /Lagos/ }));
    fireEvent.click(screen.getByRole('option', { name: /Abuja/ }));
    fireEvent.change(field, { target: { value: 'borehole' } });
    fireEvent.click(screen.getByRole('option', { name: /Plumbing/ }));
    expect(onSelectCategory).toHaveBeenCalledOnce();
    expect(localStorage.getItem(key)).toContain('Plumbing & Pipe Fitting');
    expect(screen.getByRole('link', { name: /Electrical & solar/ })).toHaveAttribute('href', '/services/electrical?city=Abuja%20(FCT)');
  });

  it('opens the catalogue without a fake query when submitted empty', () => {
    const { field, onSearchSubmit } = openSearch(mobile);
    fireEvent.submit(field.closest('form')!);
    expect(onSearchSubmit).toHaveBeenCalledWith('', 'Lagos');
    expect(localStorage.getItem(key)).toBeNull();
  });

  it('routes an unambiguous alias to a real result on Enter', () => {
    const { field, onSelectCategory } = openSearch(mobile);
    fireEvent.change(field, { target: { value: 'borehole' } });
    fireEvent.submit(field.closest('form')!);
    expect(onSelectCategory.mock.calls[0]?.[0]?.id).toBe('plumbing');
  });
});
