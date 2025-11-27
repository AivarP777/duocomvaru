'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

type TabKey = 'duocom' | 'developer' | 'uiux';

const TABS: { key: TabKey }[] = [
  { key: 'duocom' },
  { key: 'developer' },
  { key: 'uiux' },
];

// ainult pildi / portfolio meta, tekstid tulevad i18n-ist
const META: Record<TabKey, { image?: string; portfolio?: string }> = {
  duocom: {
    portfolio: '/clients',
    image: '/backgrounds/duocomabout.png',
  },
  developer: {
    portfolio: '/clients',
    image: '/backgrounds/erik12.png',
  },
  uiux: {
    portfolio: '/clients',
    image: '/backgrounds/aivar12.png',
  },
};

export default function About() {
  const [active, setActive] = React.useState<TabKey>('duocom');
  const t = useTranslations('About');

  const meta = META[active];

  // Pildi fookus: mobiil/tahvel rohkem pea peal, desktop jääb samaks
 const imageClass = `
  rounded-2xl object-cover transition-transform duration-500 will-change-transform
  ${active === 'developer'
    ? 'object-[50%_25%] sm:object-[50%_30%] md:object-[50%_25%] lg:object-[50%_90%]'
    : active === 'duocom'
    ? 'object-[50%_30%] sm:object-[50%_35%] md:object-[50%_40%] lg:object-[50%_40%]'
    : 'object-[50%_25%] sm:object-[50%_30%] md:object-[50%_25%] lg:object-[50%_90%]'
  }
`;


  return (
    <section className="py-10 md:py-10">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        {/* Pealkiri */}
        <h1
          className="text-center text-4xl md:text-5xl font-medium leading-tight tracking-wide
                     bg-[linear-gradient(90.73deg,#717186_26.17%,#FEFEFE_47.92%,#887AB4_73.68%)]
                     bg-clip-text text-transparent select-none"
        >
          {t('title')}
        </h1>

        {/* Tabs + jooned */}
        <div className="mt-6 md:mt-8">
          <div className="h-px w-full bg-gradient-to-r from-black via-[#616161] to-black" />
          <div className="flex items-center justify-center gap-6 md:gap-12 py-3">
            {TABS.map((tab) => {
              const isActive = tab.key === active;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={[
                    'px-2 py-2 text-sm md:text-base font-medium transition-colors cursor-pointer',
                    isActive ? 'text-[#A76BF2]' : 'text-white',
                  ].join(' ')}
                >
                  {t(`tabs.${tab.key}`)}
                </button>
              );
            })}
          </div>
          <div className="h-px w-full bg-gradient-to-r from-black via-[#616161] to-black" />
        </div>

        {/* Sisu – 2 veergu */}
        <div className="mt-10 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start lg:items-center">
          {/* Vasak: pilt */}
          <div className="w-full max-w-full lg:max-w-[420px] justify-self-center lg:justify-self-start">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              {/* kõrgus veidi suurem mobiil/tahvel, et pea sisse mahuks */}
              <div className="relative h-80 sm:h-96 md:h-[720px] lg:h-[520px] rounded-2xl overflow-hidden">
                {meta.image ? (
                  <Image
                    src={meta.image}
                    alt={t(`${active}.name`)}
                    fill
                    priority
                    className={imageClass}
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center text-white/40 text-sm">
                    Image placeholder
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Parem: tekst + nupud */}
          <div className="lg:pl-4 lg:self-center">
            <h2 className="text-2xl md:text-4xl font-medium text-white">
              {t(`${active}.name`)}
            </h2>
            <p className="mt-1 text-sm md:text-[13px] font-medium text-[#A4A4A4]">
              {t(`${active}.role`)}
            </p>

            <p className="mt-5 md:mt-6 text-base md:text-lg leading-7 text-[#A4A4A4] max-w-[640px]">
              {t(`${active}.text`)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {/* CTA – Let’s Talk */}
              <Link
                href="/contact"
                aria-label={t('buttons.talk')}
                className="
                  relative flex items-center justify-center w-[170px] h-12 md:h-[52px]
                  rounded-full overflow-hidden group
                  transition-all duration-300 ease-out
                  hover:scale-[1.04] hover:shadow-[0_0_18px_rgba(167,107,242,0.35)]
                "
              >
                <span
                  className="
                    absolute inset-0 rounded-full p-[2px]
                    bg-[linear-gradient(90deg,#C22B89_0%,#498DAA_50%,#A76BF2_100%)]
                    bg-[length:200%_200%]
                    animate-gradient-flow
                    opacity-90
                  "
                >
                  <span
                    className="
                      block w-full h-full rounded-full bg-black
                      transition-all duration-500 ease-out
                      group-hover:bg-[linear-gradient(90deg,#C22B89_0%,#498DAA_50%,#A76BF2_100%)]
                      group-hover:bg-[length:220%_220%]
                      group-hover:animate-gradient-flow
                    "
                  />
                </span>

                <span
                  className="
                    relative z-10 text-white font-medium text-[15px] tracking-wide
                    transition-all duration-300 ease-out
                    group-hover:drop-shadow-[0_0_6px_rgba(167,107,242,0.7)]
                  "
                >
                  {t('buttons.talk')}
                </span>
              </Link>

              {/* Portfolio */}
              <Link
                href={meta.portfolio ?? '#'}
                className="
                  inline-flex items-center justify-center w-[150px] h-12 md:h-[50px] px-6 rounded-[40px]
                  border border-white text-white hover:bg-white/10 transition
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60
                "
              >
                {t('buttons.portfolio')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
