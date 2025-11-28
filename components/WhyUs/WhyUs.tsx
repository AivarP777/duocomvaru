'use client';

import Image from 'next/image';
import React from 'react';
import { useTranslations } from 'next-intl';

export default function WhyUs() {
  const t = useTranslations('WhyUs');

  return (
    <section className="flex flex-col items-center justify-start bg-black text-white px-6 py-0 mt-0">
      {/* Pealkiri */}
      <div className="mb-12 lg:mb-16 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
          {t('title')}
        </h2>
      </div>

      {/* Kogu plokk */}
      <div className="flex w-full max-w-7xl flex-col gap-4 lg:gap-5">
        {/* Rida 1 */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 w-full">
          <Card className="lg:w-[728px] lg:h-[310px]">
            <CardImage
              src="/backgrounds/whyus.png"
              alt={t('card1ImageAlt')}
            />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              {t('card1Title')}
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              {t('card1Body')}
            </p>
          </Card>

          <Card className="lg:w-[515px] lg:h-[310px]">
            <CardImage
              src="/backgrounds/nextjs.png"
              alt={t('card2ImageAlt')}
            />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              {t('card2Title')}
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              {t('card2Body')}
            </p>
          </Card>
        </div>

        {/* Rida 2 */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 w-full">
          <Card className="lg:w-[515px] lg:h-[310px]">
            <CardImage
              src="/backgrounds/design31.jpg"
              alt={t('card3ImageAlt')}
            />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              {t('card3Title')}
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              {t('card3Body')}
            </p>
          </Card>

          <Card className="lg:w-[728px] lg:h-[310px]">
            <CardImage
              src="/backgrounds/design4.jpg"
              alt={t('card4ImageAlt')}
            />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              {t('card4Title')}
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              {t('card4Body')}
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ---------- Abikomponendid ilma animatsioonideta ---------- */

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <article
      className={`${className} w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900`}
    >
      <div className="flex flex-col justify-between h-full w-full p-4 lg:p-5 pb-6 lg:pb-7">
        {children}
      </div>
    </article>
  );
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full h-[150px] sm:h-[170px] lg:h-[192px] overflow-hidden rounded-md mb-5 lg:mb-6">
      <div className="absolute inset-0">
        <Image src={src} alt={alt} fill className="object-cover" priority />
      </div>
    </div>
  );
}
