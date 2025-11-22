'use client';

import {useState, useEffect, useRef} from 'react';
import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const activeLocale = useLocale() as Locale;

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const locales = ['et', 'en', 'ru'] as Locale[];

  const switchTo = (nextLocale: Locale) => {
    router.replace(pathname, { locale: nextLocale });
    setOpen(false); // peale valikut pane kinni
  };

  // Klikk väljaspool sulgeb
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      {/* Väike tagasihoidlik kapsel – ainult aktiivne keel */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`
          inline-flex items-center gap-1
          px-3 py-1 rounded-full text-sm
          border border-zinc-700/70
          bg-zinc-900/70 text-zinc-200
          backdrop-blur-sm
          transition-all duration-200
          hover:border-[#B89EFF]/70 hover:text-white
          ${open ? 'opacity-0 pointer-events-none translate-y-[-4px]' : 'opacity-100 translate-y-0'}
        `}
      >
        {activeLocale.toUpperCase()}
        <span
          className={`
            inline-block text-[10px] leading-none
            transition-transform duration-200
            ${open ? 'rotate-180' : 'rotate-0'}
          `}
        >
          ▾
        </span>
      </button>

      {/* Avanev kapsel – slaidib välja */}
      <div
        className={`
          absolute right-0 top-0
          origin-right
          transition-all duration-200
          ${open
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'}
        `}
      >
        <div
          className="
            flex items-center gap-1
            bg-zinc-900/80 backdrop-blur-md
            border border-zinc-700/70
            rounded-full px-2 py-1
            shadow-[0_0_18px_rgba(0,0,0,0.6)]
          "
        >
          {locales.map((loc) => {
            const isActive = activeLocale === loc;

            return (
              <button
                key={loc}
                type="button"
                onClick={() => switchTo(loc)}
                className={`
                  px-3 py-1 text-sm rounded-full transition
                  ${
                    isActive
                      ? 'bg-zinc-800 text-white font-medium'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/70'
                  }
                `}
              >
                {loc.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
