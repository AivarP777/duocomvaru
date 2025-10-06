'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Orbitron, Inter } from 'next/font/google';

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

  return (
    <footer className={`${orbitron.variable} ${inter.variable} relative w-full bg-black`}>

      {/* ✅ Taustapilt */}
      <div className="absolute inset-0 -z-10 overflow-visible">

  <Image
    src="/backgrounds/eclipse.jpg"
    alt=""
    fill
    priority={false}
    sizes="100vw"
    className="object-cover object-[50%_35%] opacity-60 scale-[] rotate-[-0deg] transition-transform duration-[100ms]"
  />
</div>


      {/* overlay'd kontrasti jaoks (jäta alles / kohanda) */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(60%_80%_at_50%_0%,rgba(167,107,242,0.15)_0%,rgba(0,0,0,0)_70%)]" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/10 to-black" />

      {/* ülemine joon (Figma Line 23 vibe) */}
      <div className="h-px w-full bg-gradient-to-r from-black via-[#616161] to-black" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8 py-12 md:py-15">
        {/* Pealkiri + e-maili rida */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-6 md:gap-10 mb-25">
          <h2
            className="font-[500] leading-tight 
                       text-3xl sm:text-4xl md:text-5xl 
                       bg-[linear-gradient(92.46deg,#717186_-14.53%,#FEFEFE_45.84%,#887AB4_117.34%)]
                       bg-clip-text text-transparent select-none"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            Stay Connected &<br className="hidden sm:block" />
            <span className="align-baseline">get us know your idea!</span>
          </h2>

          <form
            className="w-full md:w-[380px] justify-self-start md:justify-self-end"
            onSubmit={(e) => {
              e.preventDefault();
              // submit loogika
            }}
          >
            <label className="block">
              <div
                className="rounded-[24px] p-[2px] 
                           bg-[linear-gradient(92.41deg,#717186_0%,#FEFEFE_45.6%,#887AB4_99.61%)]"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter Your Email"
                  className="w-full h-[50px] rounded-[22px] px-5 
                             bg-black/70 text-white/90 placeholder:text-[#D2D0D0] 
                             outline-none"
                  style={{ fontFamily: 'var(--font-inter)' }}
                />
              </div>
            </label>

            <button
              type="submit"
              className="mt-3 w-full h-[50px] rounded-[22px] 
                         bg-[#E2DEDE] text-[#2C2C2C] 
                         font-[500]"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              Send!
            </button>
          </form>
        </div>

        <nav
          className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-12 
                     text-[20px] leading-[25px] font-[500]
                     bg-clip-text text-transparent
                     bg-[linear-gradient(92.41deg,#717186_0%,#FEFEFE_45.6%,#887AB4_99.61%)]"
          style={{ fontFamily: 'var(--font-orbitron)' }}
          aria-label="Footer"
        >
          <Link href="/">Home</Link>
          <Link href="/websites">Services</Link>
          <Link href="/clients">Portfolio</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div
          className="mt-8 flex items-center justify-center gap-8 text-[15px] leading-[18px] font-[500] text-[#717186]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of use</Link>
          <Link href="/cookies">Cookies</Link>
        </div>

        <div
          className="mt-6 text-center text-[15px] leading-[18px] font-[500] text-[#717186]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          All rights reserved {year} copyright
        </div>
      </div>
    </footer>
  );
}
