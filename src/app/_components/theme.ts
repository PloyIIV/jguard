export type Theme = 'light' | 'dark';
export const THEME_STORAGE_KEY = 'jguard-theme';

export const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

// Retain an explicit choice for this document even when storage is blocked.
let unsavedTheme: Theme | null = null;

export function readThemePreference(): Theme | null {
  if (unsavedTheme !== null) return unsavedTheme;
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function resolveTheme(): Theme {
  return readThemePreference() ?? (darkQuery().matches ? 'dark' : 'light');
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function saveThemePreference(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    unsavedTheme = null;
  } catch {
    // Keep the choice in memory for client-side navigations.
    unsavedTheme = theme;
  }
}
