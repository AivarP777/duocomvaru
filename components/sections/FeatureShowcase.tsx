'use client';

import Image from 'next/image';
import React from 'react';

type MiniItem = {
  title: string;
  description: string;
  icon?: React.ReactNode; // hiljem SVG siia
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
    borderColor?: string;  // default #2B2A2A
    titleColor?: string;   // default #FEFEFE
    bodyColor?: string;    // default #CDCDDD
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
          <div
            className="rounded-[15px] overflow-hidden"
            style={{ border: `1px solid ${border}` }}
          >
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
                style={{
                  background: `linear-gradient(270deg, ${gFrom} 0%, ${gTo} 100%)`,
                }}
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

          {/* Alumised 3 kaarti – võrdsed vahed, veidi pikemad */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item, i) => (
              <MiniCard
                key={i}
                title={item.title}
                description={item.description}
                border={border}
                titleColor={titleColor}
                bodyColor={bodyColor}
                icon={item.icon}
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
  icon,
}: {
  title: string;
  description: string;
  border: string;
  titleColor: string;
  bodyColor: string;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className="rounded-[15px]"
      style={{ border: `1px solid ${border}` }}
    >
      <div className="p-5 md:p-6 lg:p-7 min-h-[220px] md:min-h-[248px] flex flex-col justify-start gap-3">
        <div className="flex items-center gap-4">
          <IconBox>{icon}</IconBox>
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

/** Lilla “ruut” placeholder – hiljem pane siia oma SVG (propina) */
function IconBox({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative h-[48px] w-[48px] rounded-[10px]">
      {/* gradient-stroke */}
      <div className="absolute inset-0 rounded-[10px] p-[1.5px] bg-[linear-gradient(135deg,#FB9AD5_0%,#A76BF2_100%)]">
        <div className="h-full w-full rounded-[8px] bg-black" />
      </div>
      {/* sisu (SVG) keskele, kui antakse */}
      {children ? (
        <div className="absolute inset-0 grid place-items-center">{children}</div>
      ) : (
        // minimalistlik placeholder-jutt
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-[2px] w-6 bg-[#A76BF2]/70 rounded-full" />
        </div>
      )}
    </div>
  );
}
