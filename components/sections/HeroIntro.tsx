'use client';

import Link from 'next/link';
import * as React from 'react';

type Props = {
  title: string;               // "Portfolio" / "Our Clients" jne
  label?: string;              // "Latest Project: Imuripoisid"
  dotColorClass?: string;      // Tailwind värv, nt 'bg-[#A76BF2]'
  body: React.ReactNode;       // gradient-tekst (võib olla <p> koos <br/>-dega)
  ctaHref?: string;            // nupu link
  ctaText?: string;            // nupu tekst, nt "Read more"
  className?: string;          // lisaklassid wrapperile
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
      {/* Pealkiri (gradient) */}
      <h1
        className="
          text-[40px] leading-[48px] md:text-[48px] md:leading-[60px] font-medium
          bg-[linear-gradient(92.74deg,#717186_-6.62%,#FEFEFE_37.7%,#887AB4_90.18%)]
          bg-clip-text text-transparent
        "
      >
        {title}
      </h1>

      {/* Väike täpp + label */}
      {label && (
        <div className="mt-4 flex items-center gap-3">
          <span className={`inline-block w-3 h-3 rounded-full ${dotColorClass}`} />
          <p className="font-[500] text-white text-[18px] leading-[22px]">{label}</p>
        </div>
      )}

      {/* Gradient-tekst */}
      <div
        className="
          mt-6 font-medium text-[18px] leading-[30px]
          bg-[linear-gradient(93.16deg,#717186_-2.91%,#F1F1F3_12.83%,#FEFEFE_67.95%,#887AB4_100%)]
          bg-clip-text text-transparent
        "
      >
        {body}
      </div>

      {/* CTA (õhuke valge outline) */}
      {ctaHref && ctaText && (
        <Link
          href={ctaHref}
          className="
            mt-6 inline-flex h-[32px] items-center gap-2 rounded-[16px]
            border border-white px-4 text-[16px] font-medium
            hover:bg-white/10 transition
          "
        >
          {ctaText}
          <span className="inline-block rotate-[-40deg] w-4 h-px bg-white" />
        </Link>
      )}
    </div>
  );
}
