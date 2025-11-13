'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import WhatWeDo from '@/components/webservice/WhatWeDo';
import FeatureShowcase from '@/components/sections/FeatureShowcase';
import FaqSection from '@/components/sections/FaqSection';
import { Smartphone, Code2, ChartLine } from 'lucide-react';
import { EmailForm } from '@/components/hero/EmailForm';

type FadeInProps = React.PropsWithChildren<{ delay?: number }>;

const MOBILE_BREAKPOINT = 1024; // sama loogika mis lg: Tailwindis

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
      }
    };

    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Telefonis ja reduced motion eelistusel: EI animatsiooni
  if (prefersReducedMotion || isMobile) {
    return <div>{children}</div>;
  }

  // Desktopil: pehme fade-in, ainult kord
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
};

type HeroContent = {
  title: React.ReactNode;
  description: string;
  bullets: string[];
  imageSrc: string;
  emailGradient?: string;
};

type InfoBlock = { h: string; p: string };

type FeatureShowcaseConfig = React.ComponentProps<typeof FeatureShowcase>;

type FaqItem = { q: string; a?: string };

export type WebsitesProps = {
  hero?: Partial<HeroContent>;
  infoBlocks?: InfoBlock[];
  featureShowcase?: FeatureShowcaseConfig;
  faq?: FaqItem[];
  /** Peida “WhatWeDo” sektsioon vajadusel */
  hideWhatWeDo?: boolean;
};

/** Taaskasutatav kliendikomponent “Websites” lehe jaoks */
export default function Websites({
  hero,
  infoBlocks,
  featureShowcase,
  faq,
  hideWhatWeDo,
}: WebsitesProps) {
  const heroDefaults: HeroContent = {
    title: (
      <span className="bg-gradient-to-r from-[#C22B89] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent">
        Web sites design &amp; development
      </span>
    ),
    description:
      "We help businesses build and grow effective e-commerce solutions — whether it’s an online store, booking system, or custom-built platform.",
    bullets: ['✔ All in one', '✔ Fully secured', '✔ Best user experience', '✔ All responsive'],
    imageSrc: '/backgrounds/websites.png',
    emailGradient: 'from-[#C22B89] to-[#F3ECF8]',
  };

  const heroData = { ...heroDefaults, ...hero };

  const infoDefaults: InfoBlock[] = [
    {
      h: 'What tools do we use?',
      p: 'We start in Figma to map user flows and create a clickable prototype. From there we build with a modern stack — Next.js, Node.js, TypeScript, and Tailwind CSS. For content, we use a headless CMS such as Sanity, Payload, or Medusa, or we’ll build a lightweight custom CMS. The goal: fast, secure, and easy for your team to update without developers.',
    },
    {
      h: 'Why is this stack a great choice?',
      p: 'Performance and SEO by default (SSR/SSG/ISR), fewer brittle plugins, and strong security. It scales from a simple site to a complex portal, integrates cleanly with APIs, and keeps maintenance predictable. In short: faster delivery now, flexibility for later.',
    },
    {
      h: 'So… will it be expensive?',
      p: 'It depends on scope, but our pricing is often comparable to a WordPress build of similar complexity—without the usual plugin overhead. Ask us for a free consultation and a clear quote. We can start small and grow with your needs.',
    },
    {
      h: 'Do we work with WordPress as well?',
      p: "Even if WordPress isn't our first tool, if a client really asks for WordPress then of course we know how to use it. If your current site needs improvements but you want to keep WordPress — we can help.",
    },
  ];

  const info = infoBlocks ?? infoDefaults;

  const fsDefaults: FeatureShowcaseConfig = {
    title: 'Features',
    main: {
      heading: 'SEO Optimization',
      description: 'We make your website discoverable and fast for Google, bringing in more clients.',
      imageSrc: '/backgrounds/graph1.jpg',
      imageAlt: 'Analytics graph',
      gradientFrom: '#841D5D',
      gradientTo: '#654391',
    },
    items: [
      {
        icon: Smartphone,
        title: 'PWA Functionality',
        description: 'We add the ability to save the site as an app and use it offline.',
      },
      {
        icon: Code2,
        title: 'Custom Solution',
        description: 'Fully hand-crafted pages — not based on pre-built templates.',
      },
      {
        icon: ChartLine,
        title: 'Statistics & Tracking',
        description: 'We integrate Google Analytics or Matomo for data collection and analysis.',
      },
    ],
    theme: {
      borderColor: '#2B2A2A',
      titleColor: '#FEFEFE',
      bodyColor: '#CDCDDD',
      iconGradientFrom: '#FB9AD5',
      iconGradientTo: '#A76BF2',
    },
  };

  const fs = { ...fsDefaults, ...featureShowcase };

 const faqDefaults: FaqItem[] = [
  {
    q: 'Which payment option is best for me?',
    a: 'If you want a one-off project with a clear scope, a single upfront payment usually makes the most sense. If you prefer lower risk, predictable monthly costs and ongoing support, the monthly plan is often better. We can walk you through both options and recommend what fits your stage, budget and goals.',
  },
  {
    q: 'Do I own the website with the monthly plan?',
    a: 'Yes. You always own your content, your domain name and your business data. With the monthly plan, we handle hosting, maintenance and technical setup as a managed service. If you ever want to move the site elsewhere, we’ll help you with a smooth handover according to the agreement we make together.',
  },
  {
    q: 'What’s included in the monthly plan?',
    a: 'The monthly plan typically includes hosting, security updates, monitoring, backups, small content or design tweaks, and ongoing technical support. Bigger feature requests or redesigns are scoped and priced separately, so you only pay extra when you want something substantial added.',
  },
  {
    q: 'Can I switch plans later?',
    a: 'Yes. You can start with a one-time project and later move to a monthly care plan, or begin on a monthly plan and switch to a different arrangement once the site has matured. We keep contracts flexible, so your plan can grow together with your business.',
  },
  {
    q: 'What happens if I cancel the monthly plan?',
    a: 'If you cancel, your website stays online until the end of the paid period. After that, we stop providing hosting, updates and support. Before cancellation we can help you export the site or migrate to your own infrastructure, so you don’t lose your content or domain.',
  },
];


  const faqItems = faq ?? faqDefaults;

  return (
    <div className="bg-black text-white">
      {/* ================= HERO ================= */}
      <section className="relative w-full min-h-[820px] overflow-hidden bg-black text-white flex items-center">
        {/* desktop corner glow */}
        <div className="pointer-events-none absolute -left-28 -top-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(194,43,137,0.45),transparent_60%)] blur-2xl hidden sm:block" />

        {/* DESKTOP: tilted mockup */}
        <div
          className="absolute top-1/2 right-[-8vw] -translate-y-1/2 w-[980px] max-w-[78vw] aspect-[16/10] hidden lg:block"
          style={{
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 78%, rgba(0,0,0,0.75) 86%, rgba(0,0,0,0.35) 92%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 78%, rgba(0,0,0,0.75) 86%, rgba(0,0,0,0.35) 92%, rgba(0,0,0,0) 100%)',
            transform: 'perspective(1600px) rotateX(10deg) rotateZ(-18deg) translateZ(0)',
            filter: 'drop-shadow(0 10px 40px rgba(0,0,0,0.65))',
          }}
        >
          <div className="relative h-full w-full">
            <Image
              src={heroData.imageSrc}
              alt="websites background"
              fill
              priority
              className="object-cover rounded-[18px]"
              sizes="(min-width:1280px) 780px, 78vw"
            />
            <div
              className="absolute inset-0 rounded-[18px] pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.06) 55%, rgba(0,0,0,0) 85%)',
              }}
            />
          </div>
        </div>

        {/* DESKTOP content */}
        <div className="relative z-10 w-full hidden lg:block">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-10 px-8 py-24">
            <div className="max-w-[720px]">
              <h1 className="text-5xl font-medium leading-tight">{heroData.title}</h1>

              <p className="mt-4 text-[16px] text-[#A6A6A6] max-w-prose">{heroData.description}</p>

              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-gray-300">
                {heroData.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="mt-8 w-[367px] max-w-full">
                <EmailForm gradient={heroData.emailGradient} />
              </div>
            </div>

            <div className="w-[38%]" aria-hidden />
          </div>
        </div>

        {/* MOBILE/TABLET */}
        <div className="relative z-10 w-full lg:hidden">
          <div className="w-full">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
              <Image
                src={heroData.imageSrc}
                alt="websites background"
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/70" />
            </div>
          </div>

          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 md:px-8 py-8 sm:py-10">
            <div className="max-w-[680px]">
              <h1 className="text-[28px] sm:text-[34px] leading-tight">{heroData.title}</h1>

              <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] text-[#A6A6A6]">
                {heroData.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-sm text-gray-300">
                {heroData.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="mt-6 sm:mt-7 w-full max-w-[380px]">
                <EmailForm gradient={heroData.emailGradient} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SVG + TEXT ================= */}
      <section className="bg-black">
        <div className="mx-auto max-w-[1282px] px-5 sm:px-6 md:px-8 py-10 sm:py-14 lg:py-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
          {/* LEFT: SVG — mobiilis väiksem, lg: sticky */}
          <div className="w-full lg:w-[464px] lg:sticky lg:top-[120px] self-start">
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[620px]">
              <div className="pointer-events-none absolute -top-6 left-6 h-32 w-32 bg-pink-800/15 blur-2xl sm:h-40 sm:w-40 md:h-56 md:w-56" />
              {/* NB! eemaldatud width/height; ainult viewBox + w-full/h-auto */}
              <svg
                viewBox="0 0 620 390"
                className="relative z-10 w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path d="M128 0H138V64H128V0Z" fill="url(#paint0_linear_2052_22)" />
                <path
                  d="M525.093 344.317H511.138V317H525.093C532.624 317 538.75 323.126 538.75 330.657C538.75 338.188 532.624 344.317 525.093 344.317ZM515.612 339.843H525.093C530.157 339.843 534.276 335.721 534.276 330.66C534.276 325.599 530.154 321.477 525.093 321.477H515.612V339.843ZM515.612 344.317H501.66C494.129 344.317 488.003 338.191 488.003 330.66C488.003 323.129 494.129 317 501.66 317H515.615V344.317H515.612ZM501.66 321.474C496.596 321.474 492.477 325.596 492.477 330.657C492.477 335.718 496.596 339.843 501.66 339.843H511.141V321.474H501.66ZM515.612 367.157H501.66C494.129 367.157 488.003 361.031 488.003 353.5C488.003 345.969 494.129 339.843 501.66 339.843H515.615V367.157H515.612ZM501.66 344.317C496.596 344.317 492.477 348.439 492.477 353.5C492.477 358.561 496.599 362.683 501.66 362.683H511.141V344.317H501.66ZM501.733 390C494.162 390 488 383.874 488 376.343C488 368.812 494.126 362.686 501.657 362.686H515.612V376.194C515.612 383.807 509.386 390 501.733 390ZM501.66 367.157C499.226 367.16 496.892 368.129 495.17 369.85C493.449 371.572 492.481 373.905 492.477 376.34C492.477 381.404 496.629 385.523 501.736 385.523C506.922 385.523 511.144 381.337 511.144 376.191V367.157H501.66ZM525.093 367.157H524.795C517.264 367.157 511.138 361.031 511.138 353.5C511.138 345.969 517.264 339.843 524.795 339.843H525.093C532.624 339.843 538.75 345.969 538.75 353.5C538.75 361.031 532.624 367.157 525.093 367.157ZM524.798 344.317C519.734 344.317 515.615 348.439 515.615 353.5C515.615 358.561 519.737 362.683 524.798 362.683H525.096C530.161 362.683 534.279 358.561 534.279 353.5C534.279 348.439 530.154 344.317 525.093 344.317H524.798Z"
                  fill="url(#paint1_linear_2052_22)"
                />
                <path
                  d="M159 92.3941L86.5979 0H73V64.2741H83.8963V13.7475L150.445 99C153.417 96.9468 156.298 94.8043 159 92.3941Z"
                  fill="url(#paint2_linear_2052_22)"
                />
                <line
                  x1="215.5"
                  y1="389.003"
                  x2="215.5"
                  y2="28.9974"
                  stroke="url(#paint3_linear_2052_22)"
                />
                <line
                  x1="413.5"
                  y1="390.003"
                  x2="413.5"
                  y2="29.9974"
                  stroke="url(#paint4_linear_2052_22)"
                />
                <line y1="121.5" x2="360.006" y2="121.5" stroke="url(#paint5_linear_2052_22)" />
                <line
                  x1="260"
                  y1="273.5"
                  x2="620.006"
                  y2="273.5"
                  stroke="url(#paint6_linear_2052_22)"
                />
                <path
                  d="M287.75 187.333C291.449 172.445 300.701 165 315.5 165C337.7 165 340.475 181.75 351.575 184.542C358.976 186.404 365.45 183.612 371 176.167C367.301 191.055 358.049 198.5 343.25 198.5C321.05 198.5 318.275 181.75 307.175 178.958C299.774 177.096 293.3 179.888 287.75 187.333ZM260 220.833C263.699 205.945 272.951 198.5 287.75 198.5C309.95 198.5 312.725 215.25 323.825 218.042C331.226 219.904 337.7 217.112 343.25 209.667C339.551 224.555 330.299 232 315.5 232C293.3 232 290.525 215.25 279.425 212.458C272.024 210.596 265.55 213.388 260 220.833Z"
                  fill="url(#paint7_linear_2052_22)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_2052_22"
                    x1="133"
                    y1="0"
                    x2="133"
                    y2="64"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#97236B" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_2052_22"
                    x1="513.375"
                    y1="317"
                    x2="513.375"
                    y2="390"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" />
                    <stop offset="1" stopColor="#4A1134" />
                  </linearGradient>
                  <linearGradient
                    id="paint2_linear_2052_22"
                    x1="82.5"
                    y1="31"
                    x2="139.648"
                    y2="106.918"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient
                    id="paint3_linear_2052_22"
                    x1="216.5"
                    y1="389.003"
                    x2="216.5"
                    y2="28.9974"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#C22B89" />
                    <stop offset="1" stopColor="#C22B89" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="paint4_linear_2052_22"
                    x1="414.5"
                    y1="390.003"
                    x2="414.5"
                    y2="29.9974"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#C22B89" />
                    <stop offset="1" stopColor="#C22B89" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="paint5_linear_2052_22"
                    x1="0"
                    y1="122.5"
                    x2="360.006"
                    y2="122.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#C22B89" />
                    <stop offset="1" stopColor="#C22B89" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="paint6_linear_2052_22"
                    x1="260"
                    y1="274.5"
                    x2="620.006"
                    y2="274.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#C22B89" />
                    <stop offset="1" stopColor="#C22B89" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="paint7_linear_2052_22"
                    x1="297.438"
                    y1="183.721"
                    x2="371.001"
                    y2="209.006"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#C22B89" />
                    <stop offset="1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* RIGHT: tekstiplokid */}
          <div className="w-full lg:w-[690px]">
            <FadeIn>
              <h2 className="text-center lg:text-left text-2xl sm:text-3xl md:text-[40px] md:leading-[1.1] mb-6 sm:mb-8">
                How we work
              </h2>
            </FadeIn>

            <div className="space-y-6 sm:space-y-8">
              {info.map((block, i) => (
                <FadeIn key={block.h} delay={i * 0.08}>
                  <div>
                    <h3 className="text-left text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                      {block.h}
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-[15px] sm:text-[16px]">
                      {block.p}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      {!hideWhatWeDo && <WhatWeDo />}

      {/* FEATURE SHOWCASE */}
      <FeatureShowcase {...fs} />

      {/* FAQ */}
      <FaqSection
        title="Got any questions? We have answers"
        subtitle="Everything you need to know about web design and more."
        items={faqItems}
      />
    </div>
  );
}
