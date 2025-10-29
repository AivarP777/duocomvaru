'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import FeatureShowcase from '@/components/sections/FeatureShowcase';
import FaqSection from '@/components/sections/FaqSection';
import { EmailForm } from '@/components/hero/EmailForm';

const FadeIn: React.FC<React.PropsWithChildren<{ delay?: number }>> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ amount: 0.3, once: false }}
    transition={{ duration: 0.6, ease: 'easeOut', delay }}
  >
    {children}
  </motion.div>
);

export default function EcommercePage() {
  return (
    <div className="bg-black">
      {/* HERO */}
      <section className="relative w-full min-h-[820px] bg-black text-white overflow-hidden flex items-center">
        {/* Glow */}
        <div className="pointer-events-none absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-[#0446B0]/20 blur-3xl" />

        {/* Content wrapper */}
        <div className="relative z-10 flex w-full max-w-7xl mx-auto px-6 items-center justify-between gap-10">
          {/* Left */}
          <div className="max-w-[560px]">
            <h1 className="bg-gradient-to-r from-[#498DAA] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent text-5xl font-medium leading-tight">
              eCommerce design & development
            </h1>

            <p className="mt-4 text-[16px] text-[#A6A6A6]">
              Sell your products or services with a fast, secure e-commerce platform. We make your store visually delightful,
              technically lightning-fast, and seamlessly integrated with your business logic.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-gray-300">
              <li>✔ Fast & SEO-friendly</li>
              <li>✔ Secure payments</li>
              <li>✔ Parcel lockers & couriers</li>
              <li>✔ Integrations (CMS/ERP)</li>
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <EmailForm gradient={{ from: '#06b6d4', to: '#4f46e5' }} />
            </div>
          </div>

          {/* Right */}
          <div className="relative w-[50%] flex justify-end">
            <div className="relative w-full max-w-[600px]">
              <Image
                src="/backgrounds/ecommerce.png"
                alt="eCommerce showcase"
                width={1200}
                height={800}
                className="rounded-2xl shadow-2xl object-contain"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/30 to-black/70 rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK / STACK */}
      <section className="bg-black">
        <div className="mx-auto flex max-w-[1282px] flex-col items-start gap-16 px-6 py-16 lg:flex-row lg:py-24">
          {/* LEFT: sticky visual */}
          <div className="w-full self-start lg:sticky lg:top-[200px] lg:w-[600px]">
            <div className="relative w-[620px] max-w-full">
              <div className="pointer-events-none absolute -top-10 h-80 w-80 rounded-full" />
              {/* (SVG left as-is) */}
              {/* ... SVG omitted for brevity (unchanged) ... */}
            </div>
          </div>

          {/* RIGHT: text blocks */}
          <div className="w-full lg:w-[690px]">
            <FadeIn>
              <h2 className="mb-10 text-center text-[40px] text-white lg:text-left">How we build your store</h2>
            </FadeIn>

            <div className="space-y-8">
              <FadeIn>
                <div>
                  <h3 className="mb-3 text-left text-xl font-semibold text-white">Stack & Tools</h3>
                  <p className="leading-relaxed text-gray-300">
                    We prototype in Figma and build with Next.js / Node.js / TypeScript / Tailwind.
                    Use a headless CMS (Sanity / Payload / Medusa) or a lightweight admin tailored to your needs.
                    The result: a fast, secure, and scalable store—without plugin bloat.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.08}>
                <div>
                  <h3 className="mb-3 text-left text-xl font-semibold text-white">Payments & Shipping</h3>
                  <p className="leading-relaxed text-gray-300">
                    We integrate Montonio, Stripe, MakeCommerce, and more. Shipping via Itella / Omniva / DPD
                    (parcel lockers, courier, in-store pickup). Email/SMS confirmations and rule-based shipping rates.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.12}>
                <div>
                  <h3 className="mb-3 text-left text-xl font-semibold text-white">SEO, Performance & Reporting</h3>
                  <p className="leading-relaxed text-gray-300">
                    SSR/ISR, clean markup, schema.org, and Core Web Vitals. Analytics (GA4 / Matomo) with a dashboard
                    to track sales, conversion, and checkout drop-offs.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.16}>
                <div>
                  <h3 className="mb-3 text-left text-xl font-semibold text-white">Integrations</h3>
                  <p className="leading-relaxed text-gray-300">
                    Sync product catalog, inventory, and orders (WMS/ERP/CRM). Webhooks, APIs, and background jobs—pricing rules,
                    promotions, and automated emails included.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full min-h-[1020px] bg-black overflow-hidden flex flex-col justify-center text-white">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col lg:flex-row items-center justify-between gap-16 px-6">
          {/* Left – text */}
          <div className="max-w-[560px]">
            <h2 className="text-2xl md:text-3xl font-semibold mb-5">APIs & Payment solutions</h2>
            <p className="text-gray-300 text-[15px] leading-relaxed mb-4">
              We primarily use the Next.js framework, and the content management system (CMS) is chosen based on your specific needs.
            </p>
            <p className="text-gray-300 text-[15px] leading-relaxed">
              We regularly work with API integrations, enabling both custom and standard solutions—payment gateways,
              shipping systems, inventory management, and accounting software.
            </p>
          </div>

          {/* Right – mockup with local glow */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end">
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

      {/* FEATURE SHOWCASE */}
      <FeatureShowcase
        title="Features"
        main={{
          heading: 'Fast checkout & scalable architecture',
          description:
            'An optimized cart and payment flow that reduces drop-offs. The architecture lets you add marketing pages, B2B price lists, and custom features as you grow.',
          imageSrc: '/mockups/checkout.png',
          imageAlt: 'Checkout flow',
          gradientFrom: '#841D5D',
          gradientTo: '#654391',
        }}
        items={[
          {
            title: 'Payment solutions',
            description:
              'Montonio, Stripe, MakeCommerce, bank links. Refunds and payment statuses via API.',
          },
          {
            title: 'Shipping solutions',
            description:
              'Itella / Omniva / DPD — parcel lockers, courier, in-store pickup; smart, rule-based shipping rates.',
          },
          {
            title: 'Headless CMS',
            description:
              'Sanity / Payload — products, categories, promotions, landings — all managed in one admin.',
          },
        ]}
        theme={{
          borderColor: '#2B2A2A',
          titleColor: '#FEFEFE',
          bodyColor: '#CDCDDD',
        }}
      />

      {/* Value tiles */}
      <section className="mx-auto max-w-[1282px] px-6 py-16 lg:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              h: 'B2C & B2B',
              p: 'Customer groups, wholesale pricing, verified accounts, credit limits, PDF quotes.',
            },
            {
              h: 'Sales funnel',
              p: 'Upsell, related products, abandoned cart recovery, coupons, and segmentation.',
            },
            {
              h: 'Low maintenance cost',
              p: 'Fewer plugin dependencies — easier to update and scale.',
            },
          ].map((t, i) => (
            <FadeIn key={i} delay={i * 0.06}>
              <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-6">
                <h4 className="mb-2 text-lg font-semibold text-white">{t.h}</h4>
                <p className="text-sm text-gray-300">{t.p}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-[1282px] px-6 pb-24">
        <h3 className="mb-8 text-center text-2xl font-semibold text-white">Pricing</h3>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: 'Starter',
              price: 'from €1,990',
              list: ['Up to 20 products', 'Checkout + payments', 'Parcel lockers'],
            },
            {
              name: 'Growth',
              price: 'from €4,900',
              list: ['Unlimited product catalog', 'Promotions & coupons', 'Integrations (API)'],
            },
            {
              name: 'Custom',
              price: 'On request',
              list: ['B2B capabilities', 'ERP/WMS integrations', 'Custom features'],
            },
          ].map((card, i) => (
            <FadeIn key={i} delay={i * 0.06}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="mb-2 text-white">{card.name}</div>
                <div className="mb-4 text-2xl font-semibold text-white">{card.price}</div>
                <ul className="space-y-1 text-sm text-gray-300">
                  {card.list.map((li, idx) => (
                    <li key={idx}>• {li}</li>
                  ))}
                </ul>
                <button className="mt-6 w-full rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-gray-200">
                  Request a quote
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FaqSection
        title="Questions about e-commerce?"
        subtitle="Everything you need to know about choosing and launching your online store."
        items={[
          { q: 'Can you migrate my existing store?', a: 'Yes. We help with data import (products, customers, orders) and URL preservation for SEO.' },
          { q: 'Which payment solutions do you support?', a: 'Montonio, Stripe, MakeCommerce, and more. We’ll choose the best option for your business together.' },
          { q: 'Can you enable B2B pricing and verified clients?', a: 'Yes. We can implement customer groups, special pricing, and access roles.' },
          { q: 'How fast can we go LIVE?', a: 'Starter solution ~2–4 weeks; more complex projects depend on integrations and design.' },
          { q: 'Is a maintenance contract required?', a: 'We recommend it. We offer monthly maintenance, reporting, and optimization packages.' },
        ]}
      />
    </div>
  );
}
