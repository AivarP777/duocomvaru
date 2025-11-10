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

          {/* SVG – mobiilis teine, desktopil vasakul + STICKY */}
          <div className="order-2 w-full lg:order-1 lg:w-[600px] lg:self-start">
            <div className="lg:sticky lg:top-[160px]">
              <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[620px]">
                <div className="pointer-events-none absolute -top-10 h-80 w-80 rounded-full" />
                <div className="pointer-events-none absolute -top-13 h-112 w-112 bg-blue-800/15 blur-3xl" />

                {/* SVG visual (trim for brevity if needed) */}
                <svg
                  width="620"
                  height="394"
                  viewBox="0 0 620 394"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full"
                >
                  {/* ... SVG PATHS EXACTLY AS IN YOUR SOURCE ... */}
                </svg>
              </div>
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
