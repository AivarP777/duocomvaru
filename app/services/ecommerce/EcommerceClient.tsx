"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FeatureShowcase from "@/components/sections/FeatureShowcase";
import FaqSection from "@/components/sections/FaqSection";
import { EmailForm } from "@/components/hero/EmailForm";
import { CreditCard, Truck, Blocks } from "lucide-react";
import * as React from "react";

const FadeIn: React.FC<React.PropsWithChildren<{ delay?: number }>> = ({
  children,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ amount: 0.3, once: false }}
    transition={{ duration: 0.6, ease: "easeOut", delay }}
  >
    {children}
  </motion.div>
);

export default function EcommerceClient() {
  return (
    <div className="relative overflow-x-hidden bg-black text-white">
      {/* ============ HERO ============ */}
      <section className="relative z-10 flex items-center overflow-x-hidden py-16 md:min-h-[820px]">
        {/* glow */}
        <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[#0446B0]/25 blur-3xl" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          {/* LEFT – copy */}
          <div className="w-full max-w-[560px] text-left">
            <h1 className="bg-gradient-to-r from-[#498DAA] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent text-4xl font-medium leading-tight sm:text-5xl">
              eCommerce design &amp; development
            </h1>

            <p className="mt-4 text-[15px] text-[#A6A6A6] sm:text-[16px]">
              Sell your products or services with a fast, secure e-commerce
              platform. We make your store visually delightful, technically
              lightning-fast, and seamlessly integrated with your business
              logic.
            </p>

            {/* 2×2 ka mobiilis, veidi kompaktsem */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 text-[13px] text-gray-300 sm:grid-cols-2 sm:text-sm">
              {[
                "Fast & SEO-friendly",
                "Secure payments",
                "Parcel lockers & couriers",
                "Integrations (CMS/ERP)",
              ].map((label) => (
                <li key={label} className="flex items-center gap-2">
                  {/* gradient check icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <defs>
                      <linearGradient
                        id="heroCheckGradient"
                        x1="0"
                        y1="0"
                        x2="24"
                        y2="24"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#498DAA" />
                        <stop offset="1" stopColor="#00FFFF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M20 6L9 17L4 12"
                      stroke="url(#heroCheckGradient)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {label}
                </li>
              ))}
            </ul>

            {/* Email form – mobiilis stacked, arvutis reas */}
            <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 md:w-auto">
              <EmailForm gradient="from-[#498DAA] to-[#FEFEFE]" />
            </div>
          </div>

          {/* RIGHT – hero visual */}
          <div className="relative mt-8 flex w-full justify-center md:mt-0 md:w-[46%] md:max-w-[600px] md:justify-end">
            <div className="relative w-full max-w-[420px] sm:max-w-[520px] md:max-w-[600px]">
              <Image
                src="/backgrounds/ecommerce.png"
                alt="eCommerce showcase"
                width={1200}
                height={800}
                className="rounded-2xl object-contain shadow-2xl"
                priority
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-l from-transparent via-black/30 to-black/70" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK / STACK */}
      <section className="bg-black">
        <div className="mx-auto flex max-w-[1282px] flex-col items-start gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:py-24">
          {/* TEXT – mobiilis esimene, desktopil paremal */}
          <div className="order-1 w-full lg:order-2 lg:w-[690px]">
            <FadeIn>
              <h2 className="mb-8 text-center text-[28px] font-semibold text-white sm:text-[32px] lg:text-left lg:text-[40px]">
                How we build your store
              </h2>
            </FadeIn>

            <div className="space-y-8 text-[15px] text-gray-300 sm:text-[16px]">
              {[
                {
                  h: "Stack & Tools",
                  p: "We prototype in Figma and build with Next.js / Node.js / TypeScript / Tailwind. Use a headless CMS (Sanity / Payload / Medusa) or a lightweight admin tailored to your needs. The result: a fast, secure, and scalable store—without plugin bloat.",
                },
                {
                  h: "Payments & Shipping",
                  p: "We integrate Montonio, Stripe, MakeCommerce, and more. Shipping via Itella / Omniva / DPD (parcel lockers, courier, in-store pickup). Email/SMS confirmations and rule-based shipping rates.",
                },
                {
                  h: "SEO, Performance & Reporting",
                  p: "SSR/ISR, clean markup, schema.org, and Core Web Vitals. Analytics (GA4 / Matomo) with a dashboard to track sales, conversion, and checkout drop-offs.",
                },
                {
                  h: "Integrations",
                  p: "Sync product catalog, inventory, and orders (WMS/ERP/CRM). Webhooks, APIs, and background jobs—pricing rules, promotions, and automated emails included.",
                },
              ].map((block, i) => (
                <FadeIn key={block.h} delay={i * 0.08}>
                  <div>
                    <h3 className="mb-3 text-left text-lg font-semibold text-white sm:text-xl">
                      {block.h}
                    </h3>
                    <p className="leading-relaxed">{block.p}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* SVG – mobiilis teine, desktopil vasakul + STICKY (lg+) */}
          <div className="order-2 w-full lg:order-1 lg:w-[600px] lg:self-start lg:sticky lg:top-[120px]">
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[620px]">
              <div className="pointer-events-none absolute -top-10 h-80 w-80 rounded-full" />
              <div className="pointer-events-none absolute -top-13 h-112 w-112 bg-blue-800/15 blur-3xl" />

              {/* responsive svg: remove width/height, use viewBox + w-full h-auto */}
              <svg
                viewBox="0 0 620 394"
                className="relative z-10 w-full h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path d="M525.093 339.317H511.138V312H525.093C532.624 312 538.75 318.126 538.75 325.657C538.75 333.188 532.624 339.317 525.093 339.317ZM515.612 334.843H525.093C530.157 334.843 534.276 330.721 534.276 325.66C534.276 320.599 530.154 316.477 525.093 316.477H515.612V334.843ZM515.612 339.317H501.66C494.129 339.317 488.003 333.191 488.003 325.66C488.003 318.129 494.129 312 501.66 312H515.615V339.317H515.612ZM501.66 316.474C496.596 316.474 492.477 320.596 492.477 325.657C492.477 330.718 496.596 334.843 501.66 334.843H511.141V316.474H501.66ZM515.612 362.157H501.66C494.129 362.157 488.003 356.031 488.003 348.5C488.003 340.969 494.129 334.843 501.66 334.843H515.615V362.157H515.612ZM501.66 339.317C496.596 339.317 492.477 343.439 492.477 348.5C492.477 353.561 496.599 357.683 501.66 357.683H511.141V339.317H501.66ZM501.733 385C494.162 385 488 378.874 488 371.343C488 363.812 494.126 357.686 501.657 357.686H515.612V371.194C515.612 378.807 509.386 385 501.733 385ZM501.66 362.157C499.226 362.16 496.892 363.129 495.17 364.85C493.449 366.572 492.481 368.905 492.477 371.34C492.477 376.404 496.629 380.523 501.736 380.523C506.922 380.523 511.144 376.337 511.144 371.191V362.157H501.66ZM525.093 362.157H524.795C517.264 362.157 511.138 356.031 511.138 348.5C511.138 340.969 517.264 334.843 524.795 334.843H525.093C532.624 334.843 538.75 340.969 538.75 348.5C538.75 356.031 532.624 362.157 525.093 362.157ZM524.798 339.317C519.734 339.317 515.615 343.439 515.615 348.5C515.615 353.561 519.737 357.683 524.798 357.683H525.096C530.161 357.683 534.279 353.561 534.279 348.5C534.279 343.439 530.154 339.317 525.093 339.317H524.798Z" fill="url(#paint0_linear_2809_23)"/>
                <path d="M366 255.209L293.598 153H280V224.102H290.896V168.208L357.445 262.517C360.417 260.246 363.298 257.876 366 255.209Z" fill="url(#paint1_linear_2809_23)"/>
                <path d="M335 153H345V223.799H335V153Z" fill="url(#paint2_linear_2809_23)"/>
                <line x1="215.5" y1="387.666" x2="215.5" y2="27.6605" stroke="url(#paint3_linear_2809_23)"/>
                <line x1="413.5" y1="366.006" x2="413.5" y2="6.00031" stroke="url(#paint4_linear_2809_23)"/>
                <line y1="120.163" x2="360.006" y2="120.163" stroke="url(#paint5_linear_2809_23)"/>
                <line x1="260" y1="272.163" x2="620.006" y2="272.163" stroke="url(#paint6_linear_2809_23)"/>
                <path d="M137.152 0.00263771C133.575 -0.0370848 130.448 0.377963 128.151 0.8345C127.002 1.06278 126.048 1.29675 125.358 1.48813C125.256 1.51638 125.211 1.551 125.121 1.57725C122.991 1.22999 120.727 0.990925 118.227 0.953338C113.475 0.880725 109.365 1.955 106.077 3.74596C102.828 2.69759 96.1158 0.892088 89.0233 1.25034C84.0933 1.49946 78.6911 2.88696 74.7033 6.80609C70.7154 10.7252 68.6146 16.7962 69.0585 25.0473C69.181 27.3243 69.8609 31.0246 71.0194 35.8318C72.1778 40.6391 73.8018 46.2936 75.8324 51.4293C77.8629 56.5651 80.0843 61.1848 83.5569 64.3231C85.2931 65.8923 87.6885 67.1973 90.5089 67.0861C92.4846 67.0081 94.2836 66.2179 95.8269 65.0361C96.5784 65.9545 97.3543 66.3577 98.0848 66.7296C99.0056 67.1982 99.9203 67.4943 100.848 67.71C102.514 68.0974 105.35 68.6276 108.691 68.0962C109.83 67.915 111.03 67.5517 112.226 67.0564C112.272 68.2995 112.322 69.5111 112.375 70.7404C112.543 74.6234 112.636 78.2278 113.89 81.3764C114.093 81.8863 114.654 84.5339 116.831 86.8726C119.009 89.2114 123.289 90.6638 128.151 89.695C131.576 89.0126 135.922 87.7928 138.816 83.9611C141.68 80.1701 142.989 74.7395 143.243 65.9274C143.307 65.4526 143.373 65.0281 143.451 64.6499L144.045 64.7093H144.224C147.882 64.8641 151.841 64.3886 155.157 62.9564C158.094 61.6892 160.314 60.4112 161.93 58.1434C162.335 57.5765 162.79 56.8774 162.911 55.7073C163.031 54.5371 162.328 52.7223 161.128 51.8748C158.729 50.1798 157.222 50.8211 155.602 51.1321C153.463 51.5424 151.915 51.675 150.73 51.6965C155.393 44.392 158.746 36.6353 160.653 29.7715C161.779 25.7177 162.411 21.9869 162.465 18.7195C162.521 15.4508 162.225 12.5433 160.12 10.0428C153.543 2.22766 144.31 0.0804127 137.154 0.000912705L137.152 0.00263771Z" fill="url(#paint7_linear_2809_23)"/>
                <path d="M545.749 18.1482L527.411 7.59588C524.469 5.89536 521.132 5 517.734 5C514.337 5 510.999 5.89536 508.058 7.59588L489.634 18.1482C483.719 21.6092 480 28.0251 480 34.8632V56.0524C480 62.9746 483.719 69.3061 489.634 72.7675L507.973 83.4038C510.914 85.1044 514.252 85.9998 517.65 85.9998C521.047 85.9998 524.385 85.1044 527.326 83.4038L545.665 72.7675C551.665 69.3061 555.299 62.9749 555.299 56.0524V34.8632C555.468 28.0254 551.75 21.6096 545.749 18.1482ZM517.692 64.3252C507.297 64.3252 498.846 55.8834 498.846 45.5002C498.846 35.1163 507.297 26.6744 517.692 26.6744C528.087 26.6744 536.622 35.1163 536.622 45.5002C536.622 55.8834 528.171 64.3252 517.692 64.3252Z" fill="url(#paint8_linear_2809_23)"/>
                <path d="M72.0303 305.246C71.845 304.496 72.5407 303.827 73.2832 304.04L94.9176 310.269C95.1113 310.268 95.3028 310.323 95.4664 310.427L138.134 322.711C138.311 322.715 138.485 322.765 138.637 322.856L160.273 329.085C161.016 329.299 161.249 330.238 160.691 330.774L95.4016 393.578C94.8443 394.114 93.9157 393.846 93.7303 393.095L82.8999 349.25C82.8855 349.205 82.8741 349.159 82.8659 349.113L72.0303 305.246Z" fill="url(#paint9_linear_2809_23)"/>
                <defs>
                  <linearGradient id="paint0_linear_2809_23" x1="509" y1="342.5" x2="539" y2="385" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_2809_23" x1="315.328" y1="227.286" x2="350.928" y2="267.523" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint2_linear_2809_23" x1="340" y1="153" x2="340" y2="223.799" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint3_linear_2809_23" x1="216.5" y1="387.666" x2="216.5" y2="27.6605" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint4_linear_2809_23" x1="414.5" y1="366.006" x2="414.5" y2="6.00031" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint5_linear_2809_23" x1="0" y1="120.163" x2="360.006" y2="120.163" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint6_linear_2809_23" x1="260" y1="273.163" x2="620.006" y2="273.163" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" stopOpacity="0" />
                    <stop offset="0.502193" stopColor="#498DAA" />
                    <stop offset="1" stopColor="#498DAA" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="paint7_linear_2809_23" x1="115.576" y1="37" x2="162.576" y2="90" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient id="paint8_linear_2809_23" x1="517.153" y1="41.9998" x2="555.153" y2="85.9998" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                  <linearGradient id="paint9_linear_2809_23" x1="105.5" y1="319.5" x2="161" y2="394" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#498DAA" />
                    <stop offset="1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ============ APIs & PAYMENT SOLUTIONS ============ */}
      <section className="relative z-10 flex w-full flex-col justify-center overflow-hidden bg-black py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-16 px-4 sm:px-6 lg:flex-row">
          {/* Left – text */}
          <div className="max-w-[560px]">
            <h2 className="mb-5 text-2xl font-semibold md:text-3xl">
              APIs &amp; Payment solutions
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-gray-300">
              We primarily use the Next.js framework, and the content management
              system (CMS) is chosen based on your specific needs.
            </p>
            <p className="text-[15px] leading-relaxed text-gray-300">
              We regularly work with API integrations, enabling both custom and
              standard solutions—payment gateways, shipping systems, inventory
              management, and accounting software.
            </p>
          </div>

          {/* Right – mockup */}
          <div className="flex w-full justify-center lg:w-auto lg:justify-end">
            <div className="relative">
              <div className="pointer-events-none absolute -right-16 -top-10 h-[420px] w-[420px] rounded-full bg-[#045bdb]/25 blur-3xl" />
              <div className="pointer-events-none absolute right-0 top-6 h-[320px] w-[320px] rounded-full bg-white/5 blur-2xl" />
              <FadeIn>
                <Image
                  src="/mockups/payment.png"
                  alt="Payment mockup"
                  width={420}
                  height={420}
                  className="relative z-10 object-contain drop-shadow-[0_0_25px_rgba(30,100,255,0.25)]"
                  priority
                />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURE SHOWCASE ============ */}
      <FeatureShowcase
        title="Features"
        main={{
          heading: "Fast checkout & scalable architecture",
          description:
            "An optimized cart and payment flow that reduces drop-offs. The architecture lets you add marketing pages, B2B price lists, and custom features as you grow.",
          imageSrc: "/mockups/checkout.png",
          imageAlt: "Checkout flow",
          gradientFrom: "#498DAA",
          gradientTo: "#498DAA",
        }}
        items={[
          {
            icon: CreditCard,
            title: "Payment solutions",
            description:
              "Montonio, Stripe, MakeCommerce, bank links. Refunds and payment statuses via API.",
          },
          {
            icon: Truck,
            title: "Shipping solutions",
            description:
              "Itella / Omniva / DPD — parcel lockers, courier, in-store pickup; smart, rule-based shipping rates.",
          },
          {
            icon: Blocks,
            title: "Headless CMS",
            description:
              "Sanity / Payload — products, categories, promotions, landings — all managed in one admin.",
          },
        ]}
        theme={{
          borderColor: "#2B2A2A",
          titleColor: "#FEFEFE",
          bodyColor: "#CDCDDD",
          iconGradientFrom: "#38BDF8",
          iconGradientTo: "#9333EA",
        }}
      />

      {/* ============ VALUE TILES ============ */}
      <section className="mx-auto max-w-[1282px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              h: "B2C & B2B",
              p: "Customer groups, wholesale pricing, verified accounts, credit limits, PDF quotes.",
            },
            {
              h: "Sales funnel",
              p: "Upsell, related products, abandoned cart recovery, coupons, and segmentation.",
            },
            {
              h: "Low maintenance cost",
              p: "Fewer plugin dependencies — easier to update and scale.",
            },
          ].map((t, i) => (
            <FadeIn key={t.h} delay={i * 0.06}>
              <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-6">
                <h4 className="mb-2 text-lg font-semibold text-white">{t.h}</h4>
                <p className="text-sm text-gray-300">{t.p}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FaqSection
        title="Questions about e-commerce?"
        subtitle="Everything you need to know about choosing and launching your online store."
        items={[
          {
            q: "Can you migrate my existing store?",
            a: "Yes. We help with data import (products, customers, orders) and URL preservation for SEO.",
          },
          {
            q: "Which payment solutions do you support?",
            a: "Montonio, Stripe, MakeCommerce, and more. We’ll choose the best option for your business together.",
          },
          {
            q: "Can you enable B2B pricing and verified clients?",
            a: "Yes. We can implement customer groups, special pricing, and access roles.",
          },
          {
            q: "How fast can we go LIVE?",
            a: "Starter solution ~2–4 weeks; more complex projects depend on integrations and design.",
          },
          {
            q: "Is a maintenance contract required?",
            a: "We recommend it. We offer monthly maintenance, reporting, and optimization packages.",
          },
        ]}
      />

      <div className="h-12" />
    </div>
  );
}
