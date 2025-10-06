'use client';

import { motion, useAnimation, useInView, type Variants } from 'framer-motion';
import { useEffect, useRef } from 'react';

type Step = {
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  { number: '01', title: 'Discussion and Planning', description: "Everything starts with a thorough discussion of the client's goals and requirements." },
  { number: '02', title: 'Design and Mock-Up', description: 'Based on this, our designer creates the initial mock-up.' },
  { number: '03', title: 'Development and MVP', description: 'Development begins in parallel with refining the mock-up. If the client prefers.' },
  { number: '04', title: 'Development and MVP', description: "Everything starts with a thorough discussion of the client's goals and requirements." },
  { number: '05', title: 'Launch and Support', description: 'Development begins in parallel with refining the mock-up. If the client prefers, we can...' },
];

/** väga pehme, neutraalne aktsent (madal läbipaistvus) */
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
    visible: { opacity: 1, y: 0, x: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } },
  };

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={variants} className="relative w-full">
      <div className="mx-auto grid max-w-[1100px] items-center gap-6 md:gap-10 md:grid-cols-2">
        {isLeft ? (
          <>
            <Card align="right" step={step} />
            <div />
          </>
        ) : (
          <>
            <div />
            <Card align="left" step={step} />
          </>
        )}
      </div>

      {/* kesk-sõlm (number ringis) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span
          aria-hidden
          className="absolute -inset-4 rounded-full blur-lg opacity-25"
          style={{ background: 'radial-gradient(closest-side, rgba(168,162,184,0.14), rgba(124,140,150,0.10), transparent 70%)' }}
        />
        <div className="relative grid size-12 place-items-center rounded-full border border-white/12 bg-black/70 backdrop-blur-sm">
          <span className="relative inline-block text-[11px] font-mono text-white/80">{step.number}</span>
          <span aria-hidden className={`pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr ${subtleGrad} opacity-15`} />
        </div>
      </div>
    </motion.div>
  );
}

function Card({ step, align }: { step: Step; align: 'left' | 'right' }) {
  const rightAligned = align === 'right';

  return (
    <div className={['relative w/full max-w-[560px]', rightAligned ? 'md:pr-12 md:ml-auto md:text-right' : 'md:pl-12 md:mr-auto md:text-left'].join(' ')}>
      {/* kui tahad ka ühendusjoone ära, eemalda see span */}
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
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${subtleGrad} opacity-25`} aria-hidden />
        <article className="relative rounded-[1rem] border bg-white/[0.02] backdrop-blur-sm border-white/8 text-white/85 px-6 py-5">
          {/* ⬇️ need kaks rida olid “kriipsud” – eemaldatud */}
          {/* <div className={`h-[2px] w-12 rounded-full bg-gradient-to-r ...`} /> */}
          <h3 className="mt-1 text-[18px] font-semibold tracking-wide text-white/92">{step.title}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#D0D3D6]/75">{step.description}</p>
          {/* <div className="mt-4 border-t border-dashed border-white/10" /> */}
        </article>
      </div>
    </div>
  );
}


export default function ProgressTimeline() {
  return (
    <section className="relative mx-auto w-full max-w-none px-4 py-20 md:py-28">
      {/* keskjoon */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2">
        <div
          aria-hidden
          className="absolute -left-1/2 top-0 h-full w-[120px] -translate-x-1/2 blur-xl opacity-20"
          style={{ background: 'linear-gradient(180deg, rgba(168,162,184,0.10), rgba(124,140,150,0.08), rgba(168,162,184,0.10))' }}
        />
        <div className="relative z-10 h-full w-px
     bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.16)_12%,rgba(255,255,255,0.16)_88%,transparent)]" />
      </div>

      <div className="relative z-10 space-y-24 md:space-y-32 lg:space-y-40">
        {steps.map((s, i) => (
          <StepCard key={s.number} step={s} side={i % 2 === 0 ? 'left' : 'right'} />
        ))}
      </div>
    </section>
  );
}
