import { describe, expect, it } from 'vitest';
import { THEME_STORAGE_KEY, isTradesTheme, readStoredTheme, resolveTheme, THEME_BAR_COLOR } from './theme';

describe('theme engine', () => {
  it('defaults to dark when nothing is saved', () => {
    expect(resolveTheme(null)).toBe('dark');
    expect(resolveTheme(undefined)).toBe('dark');
    expect(resolveTheme('something-else')).toBe('dark');
  });
  it('uses light only when the visitor chose it', () => {
    expect(resolveTheme('light')).toBe('light');
    expect(resolveTheme('dark')).toBe('dark');
  });
  it('recognises valid theme values', () => {
    expect(isTradesTheme('light')).toBe(true);
    expect(isTradesTheme('dark')).toBe(true);
    expect(isTradesTheme('system')).toBe(false);
  });
  it('reads the saved value and survives blocked storage', () => {
    expect(readStoredTheme({ getItem: (k: string) => (k === THEME_STORAGE_KEY ? 'light' : null) })).toBe('light');
    expect(readStoredTheme({ getItem: () => { throw new Error('blocked'); } })).toBeNull();
  });
  it('THEME_BAR_COLOR exports correct colours', () => {
    expect(THEME_BAR_COLOR).toEqual({ dark: '#07090D', light: '#001A41' });
  });
});
