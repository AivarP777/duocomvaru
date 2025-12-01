"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import WhatWeDo from "@/components/webservice/WhatWeDo";
import FeatureShowcase from "@/components/sections/FeatureShowcase";
import FaqSection from "@/components/sections/FaqSection";
import { Smartphone, Code2, ChartLine } from "lucide-react";
import { EmailForm } from "@/components/hero/EmailForm";

type FadeInProps = React.PropsWithChildren<{ delay?: number }>;

const MOBILE_BREAKPOINT = 1024;

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
      }
    };

    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (prefersReducedMotion || isMobile) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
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

type FaqItem = { q: string; a?: string };

/** server saadab ainult teksti-override’id, mitte ikoone */
type FeatureTexts = {
  title?: string;
  main?: {
    heading?: string;
    description?: string;
    imageAlt?: string;
  };
  items?: {
    title?: string;
    description?: string;
  }[];
};

export type WebsitesProps = {
  hero?: Partial<HeroContent>;
  infoTitle?: string;
  infoBlocks?: InfoBlock[];
  featureTexts?: FeatureTexts;
  faq?: FaqItem[];
  faqTitle?: string;
  faqSubtitle?: string;
  hideWhatWeDo?: boolean;
};

export default function Websites({
  hero,
  infoTitle,
  infoBlocks,
  featureTexts,
  faq,
  faqTitle,
  faqSubtitle,
  hideWhatWeDo,
}: WebsitesProps) {
  /* ---------- HERO ---------- */
  const heroDefaults: HeroContent = {
    title: (
      <span className="bg-gradient-to-r from-[#C22B89] via-[#F3AECF] to-[#F9E8F4] bg-clip-text text-transparent">
        Web sites design &amp; development
      </span>
    ),
    description:
      "We help businesses build and grow effective e-commerce solutions — whether it’s an online store, booking system, or custom-built platform.",
    bullets: [
      "All in one",
      "Fully secured",
      "Best user experience",
      "All responsive",
    ],
    imageSrc: "/backgrounds/websites.png",
    emailGradient: "from-[#C22B89] to-[#F3ECF8]",
  };

  const heroData = { ...heroDefaults, ...hero };

  /* ---------- INFO BLOKID ---------- */
  const infoDefaults: InfoBlock[] = [
    {
      h: "What tools do we use?",
      p: "We start in Figma to map user flows and create a clickable prototype. From there we build with a modern stack — Next.js, Node.js, TypeScript, and Tailwind CSS. For content, we use a headless CMS such as Sanity, Payload, or Medusa, or we’ll build a lightweight custom CMS. The goal: fast, secure, and easy for your team to update without developers.",
    },
    {
      h: "Why is this stack a great choice?",
      p: "Performance and SEO by default (SSR/SSG/ISR), fewer brittle plugins, and strong security. It scales from a simple site to a complex portal, integrates cleanly with APIs, and keeps maintenance predictable. In short: faster delivery now, flexibility for later.",
    },
    {
      h: "So… will it be expensive?",
      p: "It depends on scope, but our pricing is often comparable to a WordPress build of similar complexity—without the usual plugin overhead. Ask us for a free consultation and a clear quote. We can start small and grow with your needs.",
    },
    {
      h: "Do we work with WordPress as well?",
      p: "Even if WordPress isn't our first tool, if a client really asks for WordPress then of course we know how to use it. If your current site needs improvements but you want to keep WordPress — we can help.",
    },
  ];

  const info = infoBlocks ?? infoDefaults;

  /* ---------- FEATURE SHOWCASE ---------- */
  const fsDefaults = {
    title: "Features",
    main: {
      heading: "SEO Optimization",
      description:
        "We make your website discoverable and fast for Google, bringing in more clients.",
      imageSrc: "/backgrounds/graph121.png",
      imageAlt: "Analytics graph",
      gradientFrom: "#841D5D",
      gradientTo: "#654391",
    },
    items: [
      {
        icon: Smartphone,
        title: "PWA Functionality",
        description:
          "We add the ability to save the site as an app and use it offline.",
      },
      {
        icon: Code2,
        title: "Custom Solution",
        description: "Fully hand-crafted pages — not based on pre-built templates.",
      },
      {
        icon: ChartLine,
        title: "Statistics & Tracking",
        description:
          "We integrate Google Analytics or Matomo for data collection and analysis.",
      },
    ],
    theme: {
      borderColor: "#2B2A2A",
      titleColor: "#FEFEFE",
      bodyColor: "#CDCDDD",
      iconGradientFrom: "#FB9AD5",
      iconGradientTo: "#A76BF2",
      iconColor: "#A76BF2",
      iconSize: 24,
      iconStrokeWidth: 2,
    },
  } as const;

  const ft = featureTexts ?? {};

  const fsMerged = {
    title: ft.title ?? fsDefaults.title,
    main: {
      heading: ft.main?.heading ?? fsDefaults.main.heading,
      description: ft.main?.description ?? fsDefaults.main.description,
      imageSrc: fsDefaults.main.imageSrc,
      imageAlt: ft.main?.imageAlt ?? fsDefaults.main.imageAlt,
      gradientFrom: fsDefaults.main.gradientFrom,
      gradientTo: fsDefaults.main.gradientTo,
    },
    items: fsDefaults.items.map((item, i) => ({
      ...item,
      title: ft.items?.[i]?.title ?? item.title,
      description: ft.items?.[i]?.description ?? item.description,
    })),
    theme: fsDefaults.theme,
  };

  /* ---------- FAQ ---------- */
  const faqDefaults: FaqItem[] = [
    {
      q: "Which payment option is best for me?",
      a: "If you want a one-off project with a clear scope, a single upfront payment usually makes the most sense. If you prefer lower risk, predictable monthly costs and ongoing support, the monthly plan is often better. We can walk you through both options and recommend what fits your stage, budget and goals.",
    },
    {
      q: "Do I own the website with the monthly plan?",
      a: "Yes. You always own your content, your domain name and your business data. With the monthly plan, we handle hosting, maintenance and technical setup as a managed service. If you ever want to move the site elsewhere, we’ll help you with a smooth handover according to the agreement we make together.",
    },
    {
      q: "What’s included in the monthly plan?",
      a: "The monthly plan typically includes hosting, security updates, monitoring, backups, small content or design tweaks, and ongoing technical support. Bigger feature requests or redesigns are scoped and priced separately, so you only pay extra when you want something substantial added.",
    },
    {
      q: "Can I switch plans later?",
      a: "Yes. You can start with a one-time project and later move to a monthly care plan, or begin on a monthly plan and switch to a different arrangement once the site has matured. We keep contracts flexible, so your plan can grow together with your business.",
    },
    {
      q: "What happens if I cancel the monthly plan?",
      a: "If you cancel, your website stays online until the end of the paid period. After that, we stop providing hosting, updates and support. Before cancellation we can help you export the site or migrate to your own infrastructure, so you don’t lose your content or domain.",
    },
  ];

  const faqItems = faq ?? faqDefaults;

  return (
    <div className="bg-black text-white">
      {/* ================= HERO ================= */}
      <section className="relative w-full min-h-[820px] overflow-hidden bg-black text-white flex items-center">
        <div className="pointer-events-none absolute -left-28 -top-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(194,43,137,0.45),transparent_60%)] blur-2xl hidden sm:block" />

        {/* DESKTOP mockup */}
        <div
          className="absolute top-1/2 right-[-8vw] -translate-y-1/2 w-[980px] max-w-[78vw] aspect-[16/10] hidden lg:block"
          style={{
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 78%, rgba(0,0,0,0.75) 86%, rgba(0,0,0,0.35) 92%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 78%, rgba(0,0,0,0.75) 86%, rgba(0,0,0,0.35) 92%, rgba(0,0,0,0) 100%)",
            transform:
              "perspective(1600px) rotateX(10deg) rotateZ(-18deg) translateZ(0)",
            filter: "drop-shadow(0 10px 40px rgba(0,0,0,0.65))",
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
                  "linear-gradient(90deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.06) 55%, rgba(0,0,0,0) 85%)",
              }}
            />
          </div>
        </div>

        {/* DESKTOP content */}
        <div className="relative z-10 w-full hidden lg:block">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-10 px-8 py-24">
            <div className="max-w-[720px]">
              <h1 className="text-5xl font-medium leading-tight">
                {heroData.title}
              </h1>

              <p className="mt-4 text-[16px] text-[#A6A6A6] max-w-prose">
                {heroData.description}
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-gray-300">
                {heroData.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                    >
                      <defs>
                        <linearGradient
                          id="webHeroCheckGradientDesktop"
                          x1="0"
                          y1="0"
                          x2="24"
                          y2="24"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#C22B89" />
                          <stop offset="1" stopColor="#F3ECF8" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M20 6L9 17L4 12"
                        stroke="url(#webHeroCheckGradientDesktop)"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{b}</span>
                  </li>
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
        <div className="relative z-10 w-full lg:hidden -mt-16 sm:-mt-20 lg:mt-0">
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
              <h1 className="text-[28px] sm:text-[34px] leading-tight">
                {heroData.title}
              </h1>

              <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] text-[#A6A6A6]">
                {heroData.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-sm text-gray-300">
                {heroData.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                    >
                      <defs>
                        <linearGradient
                          id="webHeroCheckGradientMobile"
                          x1="0"
                          y1="0"
                          x2="24"
                          y2="24"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#C22B89" />
                          <stop offset="1" stopColor="#F3ECF8" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M20 6L9 17L4 12"
                        stroke="url(#webHeroCheckGradientMobile)"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 sm:mt-7 w-full max-w-[380px]">
                <EmailForm gradient={heroData.emailGradient} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LOGO + TEXT (SVG → PNG) ================= */}
      <section className="bg-black">
        <div className="mx-auto max-w-[1282px] px-5 sm:px-6 md:px-8 py-10 sm:py-14 lg:py-24 flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
          {/* LEFT: logo/illustratsioon (sticky) */}
          <div className="w-full lg:w-[464px] lg:sticky lg:top-[120px] self-start">
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[620px]">
              <div className="pointer-events-none absolute -top-6 left-6 h-32 w-32 bg-pink-800/15 blur-2xl sm:h-40 sm:w-40 md:h-56 md:w-56" />
              <Image
                src="/weblogo2.png"
                alt="Web services illustration"
                width={620}
                height={390}
                className="relative z-10 w-full h-auto"
                priority
              />
            </div>
          </div>

          {/* RIGHT: tekstiplokid */}
          <div className="w-full lg:w-[690px]">
            <FadeIn>
              <h2 className="text-center lg:text-left text-2xl sm:text-3xl md:text-[40px] md:leading-[1.1] mb-6 sm:mb-8">
                {infoTitle ?? "How we work"}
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
      <FeatureShowcase
        title={fsMerged.title}
        main={fsMerged.main}
        items={fsMerged.items as any}
        theme={fsMerged.theme}
      />

      {/* FAQ */}
      <FaqSection
        title={faqTitle ?? "Got any questions? We have answers"}
        subtitle={
          faqSubtitle ?? "Everything you need to know about web design and more."
        }
        items={faqItems}
      />
    </div>
  );
}
