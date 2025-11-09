'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type FaqItem = { q: string; a?: string };

export type FaqSectionProps = {
  id?: string;
  kicker?: string;     // "FAQ"
  title: string;       // "Got any questions? ..."
  subtitle?: string;   // gradient tekst
  items: FaqItem[];
  theme?: {
    headingColor?: string;                 // #FEFEFE
    questionColor?: string;                // #CDCDDD
    lineColor?: string;                    // #505050
    subtitleGradient?: [string,string,string]; // ['#7A7A8A','#BDBDBD','#837C8E']
  };
  className?: string;
  singleOpen?: boolean; // avatud ainult 1 korraga (default true)
};

export default function FaqSection({
  id,
  kicker = 'FAQ',
  title,
  subtitle,
  items,
  className = '',
  singleOpen = true,
  theme,
}: FaqSectionProps) {
  const headingColor  = theme?.headingColor  ?? '#FEFEFE';
  const questionColor = theme?.questionColor ?? '#CDCDDD';
  const lineColor     = theme?.lineColor     ?? '#505050';
  const [g1, g2, g3]  = theme?.subtitleGradient ?? ['#7A7A8A', '#BDBDBD', '#837C8E'];

  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const toggle = (i: number) =>
    setOpenIndex(prev => (singleOpen ? (prev === i ? null : i) : (prev === i ? null : i)));

  return (
    <section id={id} className={`w-full bg-black text-white ${className}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 md:px-8 py-12 sm:py-14 md:py-20">
        <div className="grid items-start gap-8 sm:gap-10 md:gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
          {/* LEFT */}
          <div>
            <p
              className="mb-2 text-[13px] sm:text-[14px] leading-[18px] font-medium"
              style={{ color: '#FEFEFE' }}
            >
              {kicker}
            </p>

            {/* Pealkiri: mobile väiksem, desktopil suur */}
            <h2
              className="
                max-w-[561px]
                text-2xl sm:text-3xl md:text-[40px] lg:text-[48px]
                leading-tight md:leading-[52px] lg:leading-[60px]
                font-[400] tracking-normal not-prose antialiased
              "
              style={{ color: headingColor, fontFamily: 'var(--font-orbitron, Orbitron)' }}
            >
              {title}
            </h2>

            {subtitle && (
              <p
                className="
                  mt-3
                  text-[14px] sm:text-[15px] md:text-[20px]
                  leading-[20px] sm:leading-[22px] md:leading-[24px]
                  max-w-[446px]
                  bg-clip-text text-transparent
                "
                style={{
                  backgroundImage: `linear-gradient(90deg, ${g1} 0%, ${g2} 82.83%, ${g3} 100%)`,
                  fontFamily: 'var(--font-inter, Inter)',
                }}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* RIGHT: Accordion */}
          <ul className="w-full max-w-[560px]">
            {items.map((it, i) => {
              const isOpen = openIndex === i;
              return (
                <li key={i}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}
                    className="
                      group
                      flex w-full items-center justify-between
                      py-3 sm:py-4 md:py-6
                      cursor-pointer select-none
                      rounded-md
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20
                    "
                  >
                    <span
                      className="
                        text-left
                        text-[15px] sm:text-[16px] md:text-[20px]
                        leading-[20px] sm:leading-[22px] md:leading-[26px]
                        font-medium
                      "
                      style={{ color: questionColor, fontFamily: 'var(--font-inter, Inter)' }}
                    >
                      {it.q}
                    </span>

                    <svg
                      viewBox="0 0 20 20"
                      className={`
                        h-4 w-4 sm:h-5 sm:w-5 shrink-0
                        transition-transform duration-200
                        ${isOpen ? 'rotate-90' : ''}
                      `}
                      aria-hidden="true"
                    >
                      <path
                        d="M7 4l6 6-6 6"
                        fill="none"
                        stroke={lineColor}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div
                          className="
                            py-3 sm:py-4
                            text-[14px] sm:text-[15px] md:text-[16px]
                            leading-relaxed
                            text-[#BEBEC8]
                          "
                          style={{ fontFamily: 'var(--font-inter, Inter)' }}
                        >
                          {it.a ??
                            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur in nisl non neque tempus iaculis. Ut vel sapien at lacus dictum finibus. Integer tristique, nibh id tempus volutpat, mauris sem luctus nisi, at fermentum mauris orci in elit.'}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* divider line */}
                  {i !== items.length - 1 && (
                    <div className="h-px" style={{ backgroundColor: lineColor }} />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
