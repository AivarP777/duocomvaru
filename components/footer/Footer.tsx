'use client';

import Image from 'next/image';
import { Orbitron, Inter } from 'next/font/google';
<<<<<<< HEAD
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
=======
import { useTranslations } from 'next-intl';
// ⚠️ LOCALE-AWARE LINK
import { Link } from '@/i18n/navigation';
>>>>>>> 33d6b9f85ac70515ae0c04749d44fd5a6aaecdb3

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-orbitron',
});
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
});

export default function Footer() {
  const year = new Date().getFullYear();
  const t = useTranslations('Footer');

  return (
<<<<<<< HEAD
    <footer
      className={`${orbitron.variable} ${inter.variable} relative w-full bg-black`}
    >
=======
    <footer className={`${orbitron.variable} ${inter.variable} relative w-full bg-black`}>
>>>>>>> 33d6b9f85ac70515ae0c04749d44fd5a6aaecdb3
      {/* ✅ Taustapilt */}
      <div className="absolute inset-0 -z-10 overflow-visible">
        <Image
          src="/backgrounds/eclipse.jpg"
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-[50%_35%] opacity-50 md:opacity-60 transition-transform duration-[100ms]"
        />
      </div>

      {/* overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(60%_80%_at_50%_0%,rgba(167,107,242,0.15)_0%,rgba(0,0,0,0)_70%)]" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/10 to-black" />

      {/* ülemine joon */}
      <div className="h-px w-full bg-gradient-to-r from-black via-[#616161] to-black" />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 md:px-8 py-8 md:py-15">
        {/* Pealkiri + e-maili rida */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-6 md:gap-10 mb-10 md:mb-25">
          <h2
            className="font-[500] leading-tight 
                       text-2xl sm:text-3xl md:text-5xl 
                       text-center md:text-left
                       bg-[linear-gradient(92.46deg,#717186_-14.53%,#FEFEFE_45.84%,#887AB4_117.34%)]
                       bg-clip-text text-transparent select-none"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            {t('headlineLine1')}
            <br className="hidden sm:block" />
            <span className="align-baseline">{t('headlineLine2')}</span>
          </h2>

          <form
            method="get"
            action="/contact"
            className="w-full md:w-[380px] justify-self-center md:justify-self-end"
          >
            <label className="block">
              <div
                className="rounded-[20px] md:rounded-[24px] p-[2px] 
<<<<<<< HEAD
                           bg-[linear-gradient(92.41deg,#717186_0%,#FEFEFE_45.6%,#887AB4_99.61%)]"
=======
                 bg-[linear-gradient(92.41deg,#717186_0%,#FEFEFE_45.6%,#887AB4_99.61%)]"
>>>>>>> 33d6b9f85ac70515ae0c04749d44fd5a6aaecdb3
              >
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={t('emailPlaceholder')}
                  className="w-full h-12 md:h-[50px] rounded-[18px] md:rounded-[22px] px-4 md:px-5 
<<<<<<< HEAD
                             bg-black/70 text-white/90 placeholder:text-[#D2D0D0] 
                             outline-none"
=======
                   bg-black/70 text-white/90 placeholder:text-[#D2D0D0] 
                   outline-none"
>>>>>>> 33d6b9f85ac70515ae0c04749d44fd5a6aaecdb3
                  style={{ fontFamily: 'var(--font-inter)' }}
                />
              </div>
            </label>

            <button
              type="submit"
              className="mt-3 w-full h-12 md:h-[50px] rounded-[18px] md:rounded-[22px]
<<<<<<< HEAD
                         bg-[#E2DEDE] text-[#2C2C2C] font-[500]"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              {t('sendCta')}
=======
               bg-[#E2DEDE] text-[#2C2C2C] font-[500]"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              {t('sendButton')}
>>>>>>> 33d6b9f85ac70515ae0c04749d44fd5a6aaecdb3
            </button>
          </form>
        </div>

        {/* ===== Desktop nav ===== */}
        <nav
          className="hidden md:flex mt-10 md:mt-12 flex-wrap items-center justify-center gap-8 md:gap-12 
                     text-[20px] leading-[25px] font-[500]
                     bg-clip-text text-transparent
                     bg-[linear-gradient(92.41deg,#717186_0%,#FEFEFE_45.6%,#887AB4_99.61%)]"
          style={{ fontFamily: 'var(--font-orbitron)' }}
          aria-label={t('footerNavAria')}
        >
          <Link href="/">{t('navHome')}</Link>
          <Link href="/clients">{t('navPortfolio')}</Link>
          <Link href="/about">{t('navAbout')}</Link>
          <Link href="/contact">{t('navContact')}</Link>
        </nav>

        {/* ===== Poliitika lingid: mobiil ===== */}
        <div
          className="md:hidden mt-8 flex flex-col items-center text-center gap-2 text-sm font-[500] text-[#9A98A7]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
<<<<<<< HEAD
          <Link
            href="/privacy"
            className="block px-3 py-1 hover:text-white transition"
          >
            {t('privacy')}
          </Link>
          <Link
            href="/privacy"
            className="block px-3 py-1 hover:text-white transition"
          >
=======
          <Link href="/privacy" className="block px-3 py-1 hover:text-white transition">
            {t('privacy')}
          </Link>
          <Link href="/privacy" className="block px-3 py-1 hover:text-white transition">
>>>>>>> 33d6b9f85ac70515ae0c04749d44fd5a6aaecdb3
            {t('terms')}
          </Link>
        </div>

        {/* ===== Poliitika lingid: desktop ===== */}
        <div
          className="hidden md:flex mt-8 items-center justify-center gap-8 text-[15px] leading-[18px] font-[500] text-[#717186]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          <Link href="/privacy">{t('privacy')}</Link>
          <Link href="/privacy">{t('terms')}</Link>
        </div>

        {/* Copyright */}
        <div
          className="mt-6 text-center text-sm md:text-[15px] leading-[18px] font-[500] text-[#717186]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          {t('copyright', { year })}
        </div>
      </div>
    </footer>
  );
}
