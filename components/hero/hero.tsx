"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Palette, PackageCheck, HeartHandshake } from "lucide-react";
import { useTranslations } from "next-intl";

// 💡 Lazy-load EmailForm – ainult kliendis, SSR välja
const EmailForm = dynamic(
  () => import("./EmailForm").then((m) => m.EmailForm),
  {
    ssr: false,
  }
);

// 💡 Lazy-load GalaxyScene – ainult kliendis
const GalaxyScene = dynamic(() => import("@/components/threejs/GalaxyScene"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden
      className="w-screen h-[500px] md:h-[600px] -ml-[100vw] -mr-[100vw] animate-pulse bg-neutral-900/40 rounded-none"
    />
  ),
});

export default function Hero() {
  const t = useTranslations("Hero");

  const purpleSVG = (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="4" cy="4" r="4" fill="#A76BF2" />
    </svg>
  );

  const features = [
    {
      icon: (
        <Palette className="w-[14px] h-[14px] sm:w-[18px] sm:h-[18px]" />
      ),
      key: "featureModernDesign",
    },
    {
      icon: (
        <PackageCheck className="w-[14px] h-[14px] sm:w-[18px] sm:h-[18px]" />
      ),
      key: "featureDelivery",
    },
    {
      icon: (
        <HeartHandshake className="w-[14px] h-[14px] sm:w-[18px] sm:h-[18px]" />
      ),
      key: "featureSupport",
    },
  ] as const;

  return (
    <section
      className="
        relative w-full min-h-screen flex flex-col justify-start items-center text-center
        px-4 md:px-6 pt-30 md:pt-26 text-white overflow-hidden
        -translate-y-[40px] md:translate-y-0
      "
    >
      {/* INTRO TEXT */}
      <motion.div
        className="flex items-center gap-2 mb-2 md:mb-4 scale-[0.9] sm:scale-100 hero-row"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {purpleSVG}
        <span className="text-sm sm:text-sm md:text-base font-medium">
          {t("badge")}
        </span>
      </motion.div>

      {/* TITLE + SUBTITLE */}
      <div className="max-w-[900px]">
        <motion.h1
          className="font-medium tracking-wide
            text-3xl leading-[1.2]
            sm:text-4xl sm:leading-[1.2]
            md:text-7xl md:leading-[100px]
            bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4]
            bg-clip-text text-transparent mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* kaheosaline tiitel, et säilitada <br /> */}
          {t("titleLine1")}{" "}
          <br className="sm:hidden" />
          {t("titleLine2")}
        </motion.h1>

        <motion.p
          className="text-gray-400 
            text-sm sm:text-base md:text-xl 
            font-medium mb-5 md:mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("subtitle")}
        </motion.p>
      </div>

      {/* FEATURES */}
      <motion.div
        className="relative z-30 w-full max-w-[530px] flex flex-wrap gap-4 sm:gap-6 items-center justify-center mb-8 hero-features"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { delayChildren: 1, staggerChildren: 0.2 },
          },
        }}
      >
        {features.map((item, i) => (
          <motion.p
            key={i}
            className="text-[11px] sm:text-[15px] flex gap-2 items-center -mb-3 md:mb-0"
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            {item.icon} {t(item.key)}
          </motion.p>
        ))}
      </motion.div>

      {/* EMAIL FORM */}
      <div className="relative z-30 mb-10 md:mb-20">
        <EmailForm />
      </div>

      {/* GALAXY */}
      <div
        className="
          relative z-20
          h-[500px] md:h-[600px]
          translate-y-[-180px]
          md:translate-y-[-200px]
          pointer-events-none
          w-screen max-w-none
          -ml-[100vw] -mr-[100vw]
          will-change-[transform]
          contain-[layout_paint]
        "
      >
        <GalaxyScene />
      </div>
    </section>
  );
}
