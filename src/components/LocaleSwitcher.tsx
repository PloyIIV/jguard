'use client';

import {useCallback, useEffect, useTransition} from 'react';
import {hasLocale, useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';

const storageKey = 'jguard-lang';
const labels = {th: 'TH', en: 'ENG'};

export function LocaleSwitcher() {
  const locale = useLocale();
  const nextLocale: Locale = locale === 'th' ? 'en' : 'th';
  const t = useTranslations('Language');
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const switchTo = useCallback((next: Locale) => {
    if (next === locale) return;
    // Read at click time to keep repeated query keys, encoding and the current anchor.
    const href = pathname + window.location.search + window.location.hash;
    startTransition(() => router.replace(href, {locale: next, scroll: false}));
  }, [locale, pathname, router]);

  // Preserve the header's cross-tab sync and notification for existing listeners.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('jguard:languagechange', {detail: {lang: locale}}));
    function sync(event: StorageEvent) {
      if (event.key === storageKey && hasLocale(routing.locales, event.newValue)) {
        switchTo(event.newValue);
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [locale, switchTo]);

  function select(next: Locale) {
    if (next === locale) return;
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // The route still works when storage is blocked.
    }
    switchTo(next);
  }

  return (
    <div
      className="inline-flex shrink-0 items-center rounded-full border border-solid border-white/20 bg-muted p-0.5"
    >
      <button
        type="button"
        aria-label={t('switchTo', {language: t(nextLocale)})}
        disabled={pending}
        onClick={() => select(nextLocale)}
        className="group inline-flex cursor-pointer items-center rounded-full border-0 bg-transparent p-0 font-[inherit] text-xs font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffa20b] disabled:cursor-wait"
      >
        {routing.locales.map((code) => (
          <span
            key={code}
            lang={code}
            className={`inline-flex h-7 items-center rounded-full px-2 ${locale === code ? 'bg-[#ffa20b] text-background' : 'group-hover:bg-white/10'}`}
          >
            {labels[code]}
          </span>
        ))}
      </button>
    </div>
  );
}
