'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {routing} from '@/i18n/routing';
import type {Locale} from '@/i18n/routing';
import {useTranslations} from 'next-intl';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const activeLocale = useLocale() as Locale;
  const t = useTranslations('LocaleSwitcher');

  const handleChange = (nextLocale: Locale) => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <select
      value={activeLocale}
      onChange={(e) => handleChange(e.target.value as Locale)}
      className="border rounded px-2 py-1 bg-white dark:bg-zinc-900"
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc}>
          {t(loc)}
        </option>
      ))}
    </select>
  );
}
