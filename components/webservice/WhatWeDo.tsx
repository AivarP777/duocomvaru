"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

type ItemConfig = {
  key: "landing" | "booking" | "portals" | "seo";
  img: string;
  alt: string;
};

const ITEMS: ItemConfig[] = [
  {
    key: "landing",
    img: "/placeholders/landing.png",
    alt: "Landing page design preview",
  },
  {
    key: "booking",
    img: "/placeholders/kalender.png",
    alt: "Booking system preview",
  },
  {
    key: "portals",
    img: "/placeholders/sise.png",
    alt: "Portal UI preview",
  },
  {
    key: "seo",
    img: "/placeholders/graph.png",
    alt: "SEO metrics preview",
  },
];

const rowVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function WhatWeDo() {
  const t = useTranslations("Websites");

  const kicker = t("whatWeDo.kicker");
  const title = t("whatWeDo.title");
  const subtitle = t("whatWeDo.subtitle");

  return (
    <section className="relative w-full bg-black text-white py-16 sm:py-20 lg:py-28">
      {/* taustaglow’d – kerged dekoratsioonid */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#C22B89]/18 blur-3xl" />
        <div className="absolute right-[-60px] bottom-[-40px] h-80 w-80 rounded-full bg-[#A76BF2]/16 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-8">
        {/* Ülemine pealkirjaplokk */}
        <div className="mb-12 sm:mb-14 lg:mb-18 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.18em] text-pink-300/80 mb-3">
            {kicker}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold mb-4">
            {title}
          </h2>
          <p className="text-gray-300 text-[15px] sm:text-[16px] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Read */}
        <div className="space-y-14 sm:space-y-16 lg:space-y-20">
          {ITEMS.map((item, index) => {
            const isEven = index % 2 === 0;

            const textColClass = isEven ? "lg:order-1" : "lg:order-2 lg:pl-10";
            const imageColClass = isEven ? "lg:order-2 lg:pl-10" : "lg:order-1 lg:pr-10";

            const itemTitle = t(`whatWeDo.items.${item.key}.title`);
            const itemText = t(`whatWeDo.items.${item.key}.text`);

            return (
              <motion.div
                key={item.key}
                variants={rowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="border-t border-white/8 pt-10 lg:pt-12"
              >
                {/* MOBILE layout: pealkiri → pilt → tekst */}
                <div className="grid gap-5 sm:gap-6 lg:hidden">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-1.5">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-white text-xl sm:text-[22px] font-semibold">
                      {itemTitle}
                    </h3>
                  </div>

                  <div className="relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-x-0 top-0 h-10 bg-white/5 mix-blend-overlay pointer-events-none" />
                  </div>

                  <div>
                    <p className="text-gray-300 leading-relaxed text-[15px] sm:text-[16px]">
                      {itemText}
                    </p>
                  </div>
                </div>

                {/* DESKTOP layout: vaheldumisi (tekst/pilt) */}
                <div className="hidden lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
                  {/* TEXT */}
                  <div className={textColClass}>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-white text-[22px] font-semibold mb-4">
                      {itemTitle}
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-[16px]">
                      {itemText}
                    </p>
                  </div>

                  {/* IMAGE */}
                  <div className={imageColClass}>
                    <div className="relative h-[260px] xl:h-[320px] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                      <Image
                        src={item.img}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width:1280px) 34vw, 40vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute inset-x-0 top-0 h-10 bg-white/5 mix-blend-overlay pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
