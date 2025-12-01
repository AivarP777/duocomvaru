"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FeatureShowcase from "@/components/sections/FeatureShowcase";
import FaqSection from "@/components/sections/FaqSection";
import { EmailForm } from "@/components/hero/EmailForm";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("Ecommerce");

  const heroBullets = t.raw("hero.bullets") as string[];
  const howBlocks = t.raw("howWeBuild.blocks") as { h: string; p: string }[];
  const valueTiles = t.raw("values.tiles") as { h: string; p: string }[];
  const faqItems = t.raw("faq.items") as { q: string; a: string }[];

  const featureItems = t.raw("features.items") as {
    title: string;
    description: string;
  }[];

  return (
    <div className="relative bg-black text-white overflow-x-hidden">
      {/* ============ HERO ============ */}
      <section className="relative z-10 flex items-center py-16 md:min-h-[820px] overflow-x-hidden">
        {/* glow */}
        <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[#0446B0]/25 blur-3xl" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          {/* LEFT – copy */}
          <div className="w-full max-w-[560px] text-left">
            <h1 className="bg-gradient-to-r from-[#498DAA] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent text-4xl font-medium leading-tight sm:text-5xl">
              {t("hero.title")}
            </h1>

            <p className="mt-4 text-[15px] text-[#A6A6A6] sm:text-[16px]">
              {t("hero.description")}
            </p>

            {/* bulletid */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 text-[13px] text-gray-300 sm:grid-cols-2 sm:text-sm">
              {heroBullets.map((label) => (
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

            {/* Email form */}
            <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 md:w-auto">
              <EmailForm gradient="from-[#498DAA] to-[#B6D3E1]" />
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

      {/* ============ HOW WE WORK / STACK (STICKY IMAGE) ============ */}
      <section className="bg-black py-12 sm:py-16 lg:py-24 overflow-visible">
        <div className="mx-auto flex max-w-[1282px] flex-col items-start gap-10 px-4 sm:px-6 lg:flex-row overflow-visible">
          {/* LEFT – logo/illustratsioon: sticky just this column */}
          <div className="order-2 w-full lg:order-1 lg:w-[560px] lg:sticky lg:top-24 lg:self-start">
            <div className="lg:sticky relative mx-auto w-full max-w-[260px] sm:max-w-[360px] md:max-w-[420px] lg:max-w-[560px]">
              {/* dekoratiivsed glows ei ole sticky esivanemad → ok */}
              <div className="pointer-events-none absolute -top-8 h-56 w-56 rounded-full bg-blue-800/10 blur-3xl" />
              <div className="pointer-events-none absolute -top-14 hidden sm:block h-[24rem] w-[24rem] bg-blue-800/5 blur-3xl" />

              {/* Responsive image – sama paigutus kui SVG-l */}
              <Image
                src="/ecomlogo.png"
                alt="E-commerce stack illustration"
                width={620}
                height={394}
                className="relative z-10 w-full h-auto"
                priority
              />
            </div>
          </div>

          {/* RIGHT – text content */}
          <div className="order-1 w-full lg:order-2 lg:w-[690px]">
            <FadeIn>
              <h2 className="mb-8 text-center text-[28px] font-semibold text-white sm:text-[32px] lg:text-left lg:text-[40px]">
                {t("howWeBuild.title")}
              </h2>
            </FadeIn>

            <div className="space-y-8 text-[15px] text-gray-300 sm:text-[16px]">
              {howBlocks.map((block, i) => (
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
        </div>
      </section>

      {/* ============ APIs & PAYMENT SOLUTIONS ============ */}
      <section className="relative z-10 flex w-full flex-col justify-center overflow-hidden bg-black py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-16 px-4 sm:px-6 lg:flex-row">
          {/* Left – text */}
          <div className="max-w-[560px]">
            <h2 className="mb-5 text-2xl font-semibold md:text-3xl">
              {t("apis.title")}
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-gray-300">
              {t("apis.p1")}
            </p>
            <p className="text-[15px] leading-relaxed text-gray-300">
              {t("apis.p2")}
            </p>
          </div>

          {/* Right – mockup */}
          <div className="flex w-full justify-center lg:w-auto lg:justify-end">
            <div className="relative">
              <div className="pointer-events-none absolute -right-16 -top-10 h-[320px] w-[520px] rounded-full bg-[#045bdb]/25 blur-3xl" />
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
  title={t("features.title")}
  main={{
    heading: t("features.mainHeading"),
    description: t("features.mainDescription"),
    imageSrc: "/mockups/checkout.png",
    imageAlt: t("features.mainImageAlt"),

    // vasakult → paremale sinine gradient
    gradientFrom: "#0446B0", // tumedam sinine (hero glow värv)
    gradientTo: "#498DAA",   // heledam sinine (sama mida juba kasutad)
  }}
  items={[

          {
            icon: CreditCard,
            title: featureItems[0]?.title ?? "Payment solutions",
            description:
              featureItems[0]?.description ??
              "Montonio, Stripe, MakeCommerce, bank links. Refunds and payment statuses via API.",
          },
          {
            icon: Truck,
            title: featureItems[1]?.title ?? "Shipping solutions",
            description:
              featureItems[1]?.description ??
              "Itella / Omniva / DPD — parcel lockers, courier, in-store pickup; smart, rule-based shipping rates.",
          },
          {
            icon: Blocks,
            title: featureItems[2]?.title ?? "Headless CMS",
            description:
              featureItems[2]?.description ??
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
          {valueTiles.map((tItem, i) => (
            <FadeIn key={tItem.h} delay={i * 0.06}>
              <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] p-6">
                <h4 className="mb-2 text-lg font-semibold text-white">
                  {tItem.h}
                </h4>
                <p className="text-sm text-gray-300">{tItem.p}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FaqSection
        title={t("faq.title")}
        subtitle={t("faq.subtitle")}
        items={faqItems}
      />

      <div className="h-12" />
    </div>
  );
}
