'use client';

import { motion, useAnimation, useInView, type Variants } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';

type Step = {
  number: string;
  titleKey: string;
  descriptionKey: string;
};

const steps: Step[] = [
  {
    number: '01',
    titleKey: 'step1Title',
    descriptionKey: 'step1Description',
  },
  {
    number: '02',
    titleKey: 'step2Title',
    descriptionKey: 'step2Description',
  },
  {
    number: '03',
    titleKey: 'step3Title',
    descriptionKey: 'step3Description',
  },
  {
    number: '04',
    titleKey: 'step4Title',
    descriptionKey: 'step4Description',
  },
  {
    number: '05',
    titleKey: 'step5Title',
    descriptionKey: 'step5Description',
  },
];

const subtleGrad = 'from-[#A8A2B8]/12 via-[#7C8C96]/10 to-[#A8A2B8]/12';

function StepCard({ step, side }: { step: Step; side: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: '-100px 0px -100px 0px' });
  const controls = useAnimation();
  const isLeft = side === 'left';

  useEffect(() => {
    controls.start(inView ? 'visible' : 'hidden');
  }, [inView, controls]);

  const variants: Variants = {
    hidden: { opacity: 0, y: 20, x: isLeft ? -16 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className="relative w-full"
    >
      {/* GRID – mobiilis 1 veerg, desktopis 2 veergu */}
      <div className="mx-auto grid max-w-[1100px] items-center gap-6 md:gap-10 md:grid-cols-2">
        {isLeft ? (
          <>
            <Card align="right" step={step} />
            <div className="hidden md:block" />
          </>
        ) : (
          <>
            <div className="hidden md:block" />
            <Card align="left" step={step} />
          </>
        )}
      </div>

      {/* ✅ Mobiili numbriring – klaasjas + suurem, desktopis peidus */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-4 md:hidden">
        <div className="relative grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md">
          <span className="text-[11px] font-mono text-white/85">
            {step.number}
          </span>
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr ${subtleGrad} opacity-20`}
          />
        </div>
      </div>

      {/* ✅ Desktop numbriring – jääb samaks, lihtsalt klaasjas + suurem */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
        <div className="relative grid size-14 place-items-center rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md">
          <span className="text-[12px] font-mono text-white/85">
            {step.number}
          </span>
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr ${subtleGrad} opacity-25`}
          />
        </div>
      </div>
    </motion.div>
  );
}

function Card({ step, align }: { step: Step; align: 'left' | 'right' }) {
  const rightAligned = align === 'right';
  const t = useTranslations('Timeline');

  return (
    <div
      className={[
        'relative w-full max-w-none px-2',
        'md:px-0 md:max-w-[560px]',
        rightAligned
          ? 'md:pr-12 md:ml-auto md:text-right'
          : 'md:pl-12 md:mr-auto md:text-left',
      ].join(' ')}
    >
      {/* Ühendusjoon ainult desktopil */}
      <span
        aria-hidden
        className={[
          'hidden md:block absolute top-1/2 h-px w-10 -translate-y-1/2',
          rightAligned
            ? 'right-0 bg-gradient-to-r from-transparent via-white/18 to-white/35'
            : 'left-0 bg-gradient-to-r from-white/35 via-white/18 to-transparent',
        ].join(' ')}
      />

      <div className="relative rounded-2xl p-[1px]">
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${subtleGrad} opacity-25`}
          aria-hidden
        />
        <article className="relative rounded-[1rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl px-6 py-5 text-white/85">
          <h3 className="mt-1 text-[18px] font-semibold text-white/92">
            {t(step.titleKey)}
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed">
            {t(step.descriptionKey)}
          </p>
        </article>
      </div>
    </div>
  );
}

export default function ProgressTimeline() {
  return (
    <section className="relative mx-auto w-full max-w-none px-4 pt-0 pb-12 md:py-28">
      {/* ✅ Keskjõn mobiilis */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 md:hidden">
        <div className="relative z-10 h-full w-px bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.16)_12%,rgba(255,255,255,0.16)_88%,transparent)]" />
      </div>

      {/* ✅ Keskjõn desktopis (originaal) */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 md:block">
        <div
          aria-hidden
          className="absolute -left-1/2 top-0 h-full w-[120px] -translate-x-1/2 blur-xl opacity-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(168,162,184,0.10), rgba(124,140,150,0.08), rgba(168,162,184,0.10))',
          }}
        />
        <div className="relative z-10 h-full w-px bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.16)_12%,rgba(255,255,255,0.16)_88%,transparent)]" />
      </div>

      {/* Kaardid – mobiilis väiksem vahe */}
      <div className="relative z-10 space-y-50 sm:space-y-14 md:space-y-32 lg:space-y-40">
        {steps.map((s, i) => (
          <StepCard
            key={s.number}
            step={s}
            side={i % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
    </section>
  );
}
