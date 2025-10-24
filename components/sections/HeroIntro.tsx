'use client';

import Link from 'next/link';
import * as React from 'react';

type Props = {
  title: string;
  label?: string;
  dotColorClass?: string;
  body: React.ReactNode;
  ctaHref?: string;
  ctaText?: string;
  className?: string;
};

export default function HeroIntro({
  title,
  label,
  dotColorClass = 'bg-[#A76BF2]',
  body,
  ctaHref,
  ctaText,
  className = '',
}: Props) {
  return (
    <div className={`w-full max-w-[544px] ${className}`}>
      {/* Pealkiri */}
      <h1
        className="
          text-[32px] leading-[38px]
          md:text-[48px] md:leading-[60px]
          font-medium
          bg-[linear-gradient(92.74deg,#717186_-6.62%,#FEFEFE_37.7%,#887AB4_90.18%)]
          bg-clip-text text-transparent
        "
      >
        {title}
      </h1>

      {/* Label */}
      {label && (
        <div className="mt-3 md:mt-4 flex items-center gap-3">
          <span className={`inline-block w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ${dotColorClass}`} />
          <p className="font-[500] text-white text-[16px] md:text-[18px] leading-[22px]">
            {label}
          </p>
        </div>
      )}

      {/* Body tekst */}
      <div
        className="
          mt-4 md:mt-6 font-medium 
          text-[16px] leading-[26px]
          md:text-[18px] md:leading-[30px]
          bg-[linear-gradient(93.16deg,#717186_-2.91%,#F1F1F3_12.83%,#FEFEFE_67.95%,#887AB4_100%)]
          bg-clip-text text-transparent
        "
      >
        {body}
      </div>

      {/* CTA – Kriips eemaldatud */}
      {ctaHref && ctaText && (
        <Link
          href={ctaHref}
          className="
            mt-5 md:mt-6 inline-flex h-[36px] md:h-[40px] items-center
            rounded-[20px] border border-white px-5 
            text-[15px] md:text-[16px] font-medium
            hover:bg-white/10 transition
          "
        >
          {ctaText}
          {/* Kui tahad noolt tagasi panna, lisa siia näiteks → ikoon */}
        </Link>
      )}
    </div>
  );
}
