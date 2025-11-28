"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FaqSection from "@/components/sections/FaqSection";
import { EmailForm } from "@/components/hero/EmailForm";
import { ListChecks, Hammer, RefreshCw } from "lucide-react";
import * as React from "react";
import { useTranslations } from "next-intl";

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

type TechItem = { k: string; d: string };
type WorkStep = { t: string; d: string };
type FaqItem = { q: string; a: string };

export default function MvpsClient() {
  const t = useTranslations("Mvps");

  const heroBullets = t.raw("hero.bullets") as string[];
  const techItems = t.raw("techStrip.items") as TechItem[];
  const mvpForWhatItems = t.raw("mvpForWhat.items") as string[];
  const workSteps = t.raw("workProcess.steps") as WorkStep[];
  const faqItems = t.raw("faq.items") as FaqItem[];

  return (
    <div className="relative overflow-x-hidden bg-black text-white">
      {/* global soft beams */}
      <div className="pointer-events-none absolute left-[-20%] top-[30%] z-0 h-[60vh] w-[70vw] -rotate-12 rounded-full bg-fuchsia-700/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-25%] top-[55%] z-0 h-[70vh] w-[70vw] rotate-12 rounded-full bg-violet-700/20 blur-3xl" />

      {/* ============ HERO ============ */}
      <section className="relative z-0 flex items-center overflow-x-hidden overflow-y-hidden py-16 md:min-h-[860px]">
        {/* subtle corner glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-fuchsia-600/15 blur-3xl" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          {/* left – copy */}
          <div className="w-full max-w-[560px] text-left">
            <h1 className="text-4xl font-medium leading-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-fuchsia-300 via-white to-white bg-clip-text text-transparent">
                {t("hero.title")}
              </span>
            </h1>

            <p className="mt-4 text-[15px] text-zinc-300 sm:text-[16px]">
              {t("hero.description")}
            </p>

            <ul
              className="
                mt-6 grid grid-cols-1 gap-x-6 gap-y-3 text-[15px] leading-relaxed
                text-zinc-300 sm:grid-cols-2
              "
            >
              {heroBullets.map((text) => (
                <li key={text} className="flex items-start gap-2">
                  <span className="mt-[2px] text-fuchsia-400">✓</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 md:w-auto">
              <EmailForm gradient="bg-gradient-to-r from-[#C22B89] to-[#F3CFE1]" />
            </div>
          </div>

          {/* right – hero mockup */}
          <div className="relative mt-8 w-full max-w-sm md:mt-0 md:w-[46%] md:max-w-[640px]">
            <div className="pointer-events-none absolute -right-10 -top-8 h-[320px] w-[320px] rounded-full bg-fuchsia-500/25 blur-3xl md:h-[420px] md:w-[420px]" />
            <Image
              src="/backgrounds/startup3.png"
              alt={t("hero.imageAlt")}
              width={1200}
              height={800}
              className="relative z-10 h-auto w-full rounded-2xl object-contain shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ============ TECH STRIP ============ */}
      <section className="relative z-10 overflow-x-hidden">
        <div className="mx-auto max-w-[1282px] px-4 pb-6 pt-0 sm:px-6">
          <p className="mx-auto max-w-3xl text-center text-[14px] text-zinc-300 sm:text-[15px]">
            {t("techStrip.text")}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 text-center text-xs text-zinc-400 md:grid-cols-6 sm:text-sm">
            {techItems.map((item) => (
              <div
                key={item.k}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-4 sm:px-4 sm:py-5"
              >
                <div className="font-medium text-white">{item.k}</div>
                <div className="mt-1 text-[11px] text-zinc-400 sm:text-xs">
                  {item.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MVP FOR WHAT ============ */}
      <section
        className="
          relative z-10 -mt-25 overflow-x-hidden overflow-y-hidden
          pt-0 pb-20 sm:-mt-10 md:mt-0 md:pb-28 md:pt-12
        "
      >
        <div className="pointer-events-none absolute right-[-20%] top-[20%] h-[60vh] w-[60vw] rounded-full bg-fuchsia-700/10 blur-3xl" />

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-0 px-4 sm:gap-8 sm:px-6 md:gap-10 md:flex-row">
          {/* left – cube */}
          <div className="relative flex w-full max-w-md justify-center md:max-w-lg md:justify-start lg:max-w-xl">
            <div className="pointer-events-none absolute -left-20 top-0 h-[380px] w-[380px] rounded-full bg-fuchsia-600/15 blur-3xl" />
            <Image
              src="/backgrounds/startup4.png"
              alt={t("mvpForWhat.imageAlt")}
              width={900}
              height={900}
              className="relative z-10 h-auto w-full object-contain"
              priority
            />
          </div>

          {/* right – text */}
          <div className="relative z-10 flex w-full max-w-[560px] flex-col justify-center text-left">
            <h2 className="bg-gradient-to-r from-fuchsia-300 via-white to-white bg-clip-text text-transparent text-3xl font-semibold sm:text-4xl">
              {t("mvpForWhat.title")}
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-zinc-300 sm:text-[16px]">
              {t("mvpForWhat.body")}
            </p>

            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-zinc-300">
              {mvpForWhatItems.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ WORK PROCESS ============ */}
      <section className="relative z-10 mt-10 overflow-x-hidden md:-mt-16">
        <div className="mx-auto max-w-[980px] px-4 py-8 sm:px-6">
          <h3 className="mb-8 text-center text-base tracking-wide text-zinc-300 sm:text-lg">
            {t("workProcess.title")}
          </h3>

          <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-5 sm:gap-6">
            {workSteps.map((card, i) => (
              <FadeIn key={card.t} delay={i * 0.06}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition sm:p-5">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-600/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/10 sm:h-12 sm:w-12">
                      {card.t === "Plan" || card.t === "Planeeri" ? (
                        <ListChecks className="h-6 w-6 text-fuchsia-400 sm:h-8 sm:w-8" />
                      ) : card.t === "Build" || card.t === "Ehita" ? (
                        <Hammer className="h-6 w-6 text-fuchsia-400 sm:h-8 sm:w-8" />
                      ) : (
                        <RefreshCw className="h-6 w-6 text-fuchsia-400 sm:h-8 sm:w-8" />
                      )}
                    </div>
                    <div>
                      <div className="mb-1 font-medium text-white">
                        {card.t}
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        {card.d}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUOTE / CTA ============ */}
      <section className="relative z-10 overflow-x-hidden">
        <div className="mx-auto max-w-[560px] px-4 py-16 sm:px-6 sm:py-20">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
            <div className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <h4 className="mb-2 text-base font-semibold sm:text-lg">
              {t("cta.title")}
            </h4>
            <p className="mb-5 text-sm text-zinc-300">{t("cta.body")}</p>
            <EmailForm />
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FaqSection
        title={t("faq.title")}
        subtitle={t("faq.subtitle")}
        items={faqItems}
      />

      {/* spacer */}
      <div className="h-12" />
    </div>
  );
}
