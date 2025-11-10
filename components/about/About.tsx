'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

type TabKey = 'duocom' | 'developer' | 'uiux';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'duocom', label: 'Company' },
  { key: 'developer', label: 'Developer' },
  { key: 'uiux', label: 'Designer' },
];

const CONTENT: Record<
  TabKey,
  { name: string; role: string; text: string; image?: string; portfolio?: string }
> = {
  duocom: {
    name: 'DuoCom',
    role: 'Software Company',
    text:
      'Duocom is a two-person studio where designer and developer work side-by-side. We plan, design, and build fast, clean websites — from landing pages and portfolios to full e-commerce and custom solutions. Our focus is on clear structure, sensible tech stacks, and results you can measure, not just pretty mock-ups.',
    portfolio: '/clients',
    image: '/backgrounds/duocomabout.png',
  },
  developer: {
    name: 'Erik Ernits',
    role: 'Full Stack',
    text:
      'I turn product ideas into reliable, fast web apps. Strong focus on DX, performance budgets and thoughtful abstractions. ' +
      'Typescript, React/Next, testing-first mindset.',
    portfolio: '/clients',
    image: '/backgrounds/developerabout.jpg',
  },
  uiux: {
    name: 'Aivar Ploom',
    role: 'UI/UX & Frontend',
    text:
      'From wireframes to polished UI: research, information architecture, and high-fidelity components that convert. ' +
      'I optimise for readability, hierarchy and micro-interactions.',
    portfolio: '/clients',
    image: '/backgrounds/designerabout.jpg',
  },
};

export default function About() {
  const [active, setActive] = React.useState<TabKey>('duocom');
  const data = CONTENT[active];

  // Mobiilis väiksem scale/teine fookus, desktopil identne senisega (lg: prefiksid)
  const imageClass =
    `rounded-2xl object-cover transition-transform duration-500 will-change-transform
     ${active === 'developer'
        ? 'scale-[1.10] object-[25%_50%] lg:scale-[1.25] lg:object-[20%_50%]'
        : active === 'duocom'
        ? 'scale-[1.02] object-[50%_45%] lg:scale-[1.10] lg:object-[50%_40%]'
        : 'scale-100 object-[50%_70%] lg:scale-100 lg:object-[50%_90%]'
     }`;

  return (
    <section className="py-10 md:py-10">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        {/* Pealkiri – gradient tekst */}
        <h1
          className="text-center text-4xl md:text-5xl font-medium leading-tight tracking-wide
                     bg-[linear-gradient(90.73deg,#717186_26.17%,#FEFEFE_47.92%,#887AB4_73.68%)]
                     bg-clip-text text-transparent select-none"
        >
          About Us
        </h1>

        {/* Tabs + jooned */}
        <div className="mt-6 md:mt-8">
          <div className="h-px w-full bg-gradient-to-r from-black via-[#616161] to-black" />
          <div className="flex items-center justify-center gap-6 md:gap-12 py-3">
            {TABS.map((t) => {
              const isActive = t.key === active;
              return (
                <button
                  key={t.key}
                  onClick={() => setActive(t.key)}
                  className={[
                    'px-2 py-2 text-sm md:text-base font-medium transition-colors',
                    isActive ? 'text-[#A76BF2]' : 'text-white',
                  ].join(' ')}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <div className="h-px w-full bg-gradient-to-r from-black via-[#616161] to-black" />
        </div>

        {/* Sisu – 2 veergu */}
        <div className="mt-10 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start lg:items-center">
          {/* Vasak: pildiraam (mobiilis madalam kaader) */}
          <div className="w-full max-w-full lg:max-w-[420px] justify-self-center lg:justify-self-start">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              <div className="relative h-72 sm:h-80 md:h-[420px] lg:h-[520px] rounded-2xl overflow-hidden">
                {data.image ? (
                  <Image
                    src={data.image}
                    alt={data.name}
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

          {/* Parem: nimi, alanimi, tekst, nupud */}
          <div className="lg:pl-4 lg:self-center">
            <h2 className="text-2xl md:text-4xl font-medium text-white">{data.name}</h2>
            <p className="mt-1 text-sm md:text-[13px] font-medium text-[#A4A4A4]">{data.role}</p>

            <p className="mt-5 md:mt-6 text-base md:text-lg leading-7 text-[#A4A4A4] max-w-[640px]">
              {data.text}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {/* Lets Talk — õõnes, gradient-stroke */}
              <Link
  href="/contact"
  aria-label="Go to contact page"
  className="
    relative flex items-center justify-center w-[170px] h-12 md:h-[52px]
    rounded-full overflow-hidden group
    transition-all duration-300 ease-out
    hover:scale-[1.04] hover:shadow-[0_0_18px_rgba(167,107,242,0.35)]
  "
>
  {/* ✨ Border gradient (liikuv) */}
  <span
    className="
      absolute inset-0 rounded-full p-[2px]
      bg-[linear-gradient(90deg,#C22B89_0%,#498DAA_50%,#A76BF2_100%)]
      bg-[length:200%_200%]
      animate-gradient-flow
      opacity-90
    "
  >
    {/* Sisu – must default, hoveril värviline + liikuv */}
    <span
      className="
        block w-full h-full rounded-full bg-black
        transition-all duration-500 ease-out
        group-hover:bg-[linear-gradient(90deg,#C22B89_0%,#498DAA_50%,#A76BF2_100%)]
        group-hover:bg-[length:220%_220%]
        group-hover:animate-gradient-flow
      "
    ></span>
  </span>

  {/* Tekst */}
  <span
    className="
      relative z-10 text-white font-medium text-[15px] tracking-wide
      transition-all duration-300 ease-out
      group-hover:drop-shadow-[0_0_6px_rgba(167,107,242,0.7)]
    "
  >
      Let&apos;s Talk
  </span>
</Link>
              {/* Portfolio — valge outline */}
              <Link
                href={data.portfolio ?? '#'}
                className="inline-flex items-center justify-center w-[150px] h-12 md:h-[50px] px-6 rounded-[40px]
                           border border-white text-white hover:bg-white/10 transition
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
