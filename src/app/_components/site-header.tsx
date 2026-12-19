'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { useEffect, useRef, useState } from 'react';

type SiteHeaderProps = { page: 'home' | 'jcenter' | 'about' | 'contact' };

type Theme = 'light' | 'dark';
const THEMES = ['light', 'dark'] as const;
const THEME_STORAGE_KEY = 'jguard-theme';

function readStored<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const value = window.localStorage.getItem(key);
    return value !== null && (allowed as readonly string[]).includes(value) ? (value as T) : null;
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the toggle still works for this visit.
  }
}

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

// Must match the hamburger breakpoint in globals.css (max-width: 849.98px).
const DESKTOP_NAV_QUERY = '(min-width: 850px)';

export function SiteHeader({ page }: SiteHeaderProps) {
  // SSR and the first client render always use these defaults, so the HTML matches.
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const t = useTranslations('Header');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: Escape, a tap outside the header or widening to desktop closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close();
    };
    const desktop = window.matchMedia(DESKTOP_NAV_QUERY);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    desktop.addEventListener('change', close);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      desktop.removeEventListener('change', close);
    };
  }, [menuOpen]);

  useEffect(() => {
    const initialTheme = readStored(THEME_STORAGE_KEY, THEMES) ?? (darkQuery().matches ? 'dark' : 'light');
    setTheme(initialTheme);
    applyTheme(initialTheme);
    setMounted(true);

    // Follow the OS theme while the user has not picked one explicitly.
    const media = darkQuery();
    const onSystemThemeChange = (event: MediaQueryListEvent) => {
      if (readStored(THEME_STORAGE_KEY, THEMES)) return;
      const next: Theme = event.matches ? 'dark' : 'light';
      setTheme(next);
      applyTheme(next);
    };
    // Keep other open tabs in sync.
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
        setTheme(event.newValue);
        applyTheme(event.newValue);
      }
    };

    media.addEventListener('change', onSystemThemeChange);
    window.addEventListener('storage', onStorage);
    return () => {
      media.removeEventListener('change', onSystemThemeChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
    writeStored(THEME_STORAGE_KEY, next);
  };

  const links = [
    { label: t('home'), href: '/', active: page === 'home' },
    { label: 'JCENTER', href: '/jcenter', active: page === 'jcenter' },
    { label: t('about'), href: '/about', active: page === 'about' },
    { label: t('contact'), href: '/contact', active: page === 'contact' },
  ];

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header-inner">
        <Link href="/" prefetch={page !== 'home'} className="site-brand">
          <img src="/assets/c2ca6c203f732197.png" alt={t('logo')} width="40" height="40" />
          <strong>JGUARD</strong>
        </Link>
        <nav id="site-nav" className="site-nav" aria-label={t('nav')} data-open={menuOpen ? '' : undefined}>
          {links.map(({ label, href, active }) => (
            <Link
              key={href}
              href={href}
              prefetch={href === '/' ? !active : undefined}
              aria-current={active ? 'page' : undefined}
              className={active ? 'active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="site-header-controls whitespace-nowrap shrink-0" role="group" aria-label={t('controls')}>
          <button
            type="button"
            className="site-header-toggle site-header-toggle--theme whitespace-nowrap shrink-0"
            onClick={toggleTheme}
            disabled={!mounted}
            aria-label={theme === 'dark' ? t('toLight') : t('toDark')}
            title={mounted ? (theme === 'dark' ? t('toLight') : t('toDark')) : undefined}
          >
            {/* Fixed-size empty placeholder until mounted, so SSR and first client render match. */}
            {mounted ? theme === 'dark' ? <SunIcon /> : <MoonIcon /> : <span aria-hidden="true" style={{ width: 16, height: 16 }} />}
          </button>
          <LocaleSwitcher />
          <button
            ref={menuButtonRef}
            type="button"
            className="site-header-toggle site-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? t('menuClose') : t('menuOpen')}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
    </header>
  );
}
