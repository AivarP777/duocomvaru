// components/WhyUs/WhyUs.tsx
'use client';

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

export default function WhyUs() {
  return (
    <section className="flex flex-col items-center justify-start bg-black text-white px-6 py-0 mt-0">
      {/* Pealkiri – ilmub alles siis, kui jõuab vaatesse (ka telefonis) */}
      <motion.div
        className="mb-12 lg:mb-16 text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.4, margin: '10% 0px -25% 0px' }}
      >
        <h2
          className="
            text-3xl sm:text-4xl lg:text-5xl
            tracking-wider
            bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4]
            bg-clip-text text-transparent
          "
        >
          Why Choose Us?
        </h2>
      </motion.div>

      {/* Kogu plokk */}
      <div className="flex w-full max-w-7xl flex-col gap-4 lg:gap-5">
        {/* Rida 1 */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 w-full">
          <AnimatedCard idx={0} className="lg:w-[728px] lg:h-[310px]">
            <CardImage src="/backgrounds/whyus.png" alt="Why Us Background" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              We also build internal tools
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              Need more than a public site? We create custom intranets to streamline teamwork and organize company processes.
            </p>
          </AnimatedCard>

          <AnimatedCard idx={1} className="lg:w-[515px] lg:h-[310px]">
            <CardImage src="/backgrounds/nextjs.png" alt="Next.js Highlight" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              No WordPress. Just Next.js
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              We build with Next.js, not outdated templates or plugins. Fast, secure, and fully custom — built to last.
            </p>
          </AnimatedCard>
        </div>

        {/* Rida 2 */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 w-full">
          <AnimatedCard idx={2} className="lg:w-[515px] lg:h-[310px]">
            <CardImage src="/backgrounds/design31.jpg" alt="Design-first" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              Design-first. Always.
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              We don’t just make it work — we make it look great. Every pixel is crafted to match your brand and convert visitors.
            </p>
          </AnimatedCard>

          <AnimatedCard idx={3} className="lg:w-[728px] lg:h-[310px]">
            <CardImage src="/backgrounds/design4.jpg" alt="Tailored Solutions" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              Clear Communication & Support
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              We keep it simple and transparent — fast responses, clear roadmaps, and a partner who cares about outcomes.
            </p>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}

/* ---------- Abikomponendid ilma variants'ita ---------- */

function AnimatedCard({
  children,
  className = '',
  idx = 0,
}: {
  children: React.ReactNode;
  className?: string;
  idx?: number;
}) {
  return (
    <motion.article
      // ilmub scrollil (ka telefonis), mitte kohe refreshil
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: idx * 0.12 }}
      viewport={{ once: true, amount: 0.45, margin: '12% 0px -28% 0px' }}
      whileHover={{ y: -6 }}
      className={`${className} w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900`}
    >
      <div className="h-full w-full p-4 lg:p-5">{children}</div>
    </motion.article>
  );
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full h-[150px] sm:h-[170px] lg:h-[192px] overflow-hidden rounded-md mb-3 lg:mb-4">
      <motion.div
        initial={{ scale: 1.04, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.5, margin: '12% 0px -28% 0px' }}
        className="absolute inset-0"
      >
        <Image src={src} alt={alt} fill className="object-cover" priority />
      </motion.div>
    </div>
  );
}
