'use client';

import React from 'react';
import Image from 'next/image'; // jääb pea-kaardi pildiks
import type { LucideIcon } from 'lucide-react';

type MiniItem = {
  title: string;
  description: string;
  icon: LucideIcon;            // lucide komponent, nt Shield, Zap, Server
  iconColor?: string;          // valikuline itemi-ülene override
  iconSize?: number;           // px (default tuleb theme’ist)
  iconStrokeWidth?: number;    // (default tuleb theme’ist)
};

type FeatureShowcaseProps = {
  id?: string;
  title?: string;
  main: {
    heading: string;
    description: string;
    imageSrc: string;
    imageAlt?: string;
    gradientFrom?: string; // default #841D5D
    gradientTo?: string;   // default #654391
  };
  items: [MiniItem, MiniItem, MiniItem];
  theme?: {
    borderColor?: string;        // default #2B2A2A
    titleColor?: string;         // default #FEFEFE
    bodyColor?: string;          // default #CDCDDD
    iconGradientFrom?: string;   // default #FB9AD5
    iconGradientTo?: string;     // default #A76BF2
    iconColor?: string;          // default #A76BF2
    iconSize?: number;           // default 24
    iconStrokeWidth?: number;    // default 2
  };
  className?: string;
};

export default function FeatureShowcase({
  id,
  title = 'Features',
  main,
  items,
  theme,
  className = '',
}: FeatureShowcaseProps) {
  const border = theme?.borderColor ?? '#2B2A2A';
  const titleColor = theme?.titleColor ?? '#FEFEFE';
  const bodyColor = theme?.bodyColor ?? '#CDCDDD';
  const gFrom = main.gradientFrom ?? '#841D5D';
  const gTo = main.gradientTo ?? '#654391';

  const iconGFrom = theme?.iconGradientFrom ?? '#FB9AD5';
  const iconGTo = theme?.iconGradientTo ?? '#A76BF2';
  const iconColor = theme?.iconColor ?? '#A76BF2';
  const iconSize = theme?.iconSize ?? 24;
  const iconStrokeWidth = theme?.iconStrokeWidth ?? 2;

  return (
    <section id={id} className={`w-full bg-black text-white ${className}`}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 py-12 md:py-16">
        {/* Pealkiri */}
        <h2
          className="text-[32px] md:text-[40px] leading-[50px] font-[500] mb-6 md:mb-8"
          style={{ color: titleColor, fontFamily: 'var(--font-orbitron, Orbitron)' }}
        >
          {title}
        </h2>

        <div className="space-y-8 md:space-y-6">
          {/* Ülemine suur kaart */}
          <div className="rounded-[15px] overflow-hidden" style={{ border: `1px solid ${border}` }}>
            <div className="grid md:grid-cols-[1fr_413px]">
              {/* vasak tekst */}
              <div className="p-6 md:p-8 lg:p-10">
                <h3
                  className="text-[22px] md:text-[24px] font-semibold mb-3"
                  style={{ color: titleColor, fontFamily: 'var(--font-inter, Inter)' }}
                >
                  {main.heading}
                </h3>
                <p
                  className="text-[16px] leading-[19px] max-w-[36ch]"
                  style={{ color: bodyColor, fontFamily: 'var(--font-inter, Inter)' }}
                >
                  {main.description}
                </p>
              </div>

              {/* parem gradient + pilt */}
              <div
                className="relative min-h-[240px] md:min-h-[309px]"
                style={{ background: `linear-gradient(270deg, ${gFrom} 0%, ${gTo} 100%)` }}
              >
                <Image
                  src={main.imageSrc}
                  alt={main.imageAlt ?? 'Feature illustration'}
                  fill
                  className="object-contain p-6 md:p-8"
                  sizes="(min-width: 768px) 33vw, 90vw"
                />
              </div>
            </div>
          </div>

          {/* Alumised 3 kaarti */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item, i) => (
              <MiniCard
                key={i}
                title={item.title}
                description={item.description}
                border={border}
                titleColor={titleColor}
                bodyColor={bodyColor}
                Icon={item.icon}
                iconGradientFrom={iconGFrom}
                iconGradientTo={iconGTo}
                iconColor={item.iconColor ?? iconColor}
                iconSize={item.iconSize ?? iconSize}
                iconStrokeWidth={item.iconStrokeWidth ?? iconStrokeWidth}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== alamkomponendid ============== */

function MiniCard({
  title,
  description,
  border,
  titleColor,
  bodyColor,
  Icon,
  iconGradientFrom,
  iconGradientTo,
  iconColor,
  iconSize,
  iconStrokeWidth,
}: {
  title: string;
  description: string;
  border: string;
  titleColor: string;
  bodyColor: string;
  Icon: LucideIcon;
  iconGradientFrom: string;
  iconGradientTo: string;
  iconColor: string;
  iconSize: number;
  iconStrokeWidth: number;
}) {
  return (
    <div className="rounded-[15px]" style={{ border: `1px solid ${border}` }}>
      <div className="p-5 md:p-6 lg:p-7 min-h-[220px] md:min-h-[248px] flex flex-col justify-start gap-3">
        <div className="flex items-center gap-4">
          <IconBox
            Icon={Icon}
            color={iconColor}
            size={iconSize}
            strokeWidth={iconStrokeWidth}
            gradientFrom={iconGradientFrom}
            gradientTo={iconGradientTo}
          />
          <h4
            className="text-[16px] leading-[19px] font-semibold"
            style={{ color: titleColor, fontFamily: 'var(--font-inter, Inter)' }}
          >
            {title}
          </h4>
        </div>

        <p
          className="text-[15px] leading-[18px]"
          style={{ color: bodyColor, fontFamily: 'var(--font-inter, Inter)' }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/** Ikooniboksi komponent (gradient-äär + Lucide ikoon keskel) */
/** Ikooniboksi komponent (gradient-äär + Lucide ikoon keskel, visuaalselt puhtam) */
function IconBox({
  Icon,
  color,
  size,
  strokeWidth,
  gradientFrom,
  gradientTo,
}: {
  Icon: LucideIcon;
  color: string;
  size: number;
  strokeWidth: number;
  gradientFrom: string;
  gradientTo: string;
}) {
  return (
    <div
      className="relative flex items-center justify-center rounded-[12px] p-[2px]"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
      }}
    >
      <div className="flex items-center justify-center h-[46px] w-[46px] rounded-[10px] bg-black">
        <Icon
          size={size}
          strokeWidth={strokeWidth}
          style={{
            stroke: `url(#grad-${gradientFrom}-${gradientTo})`,
            color: color,
          }}
        />
        {/* SVG gradienti defineerimiseks ikooni sees */}
        <svg width="0" height="0">
          <defs>
            <linearGradient id={`grad-${gradientFrom}-${gradientTo}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={gradientFrom} />
              <stop offset="100%" stopColor={gradientTo} />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

