"use client";

import { motion } from "framer-motion";
import { EmailForm } from "./EmailForm";
import { Palette, PackageCheck, HeartHandshake } from "lucide-react";
import GalaxyScene from "@/components/threejs/GalaxyScene";

export default function Hero() {
  const purpleSVG = (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="4" cy="4" r="4" fill="#A76BF2" />
    </svg>
  );

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-start items-center text-center 
      px-4 md:px-6 pt-20 md:pt-26 text-white overflow-hidden">

      {/* INTRO TEXT */}
      <motion.div
        className="flex items-center gap-2 mb-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {purpleSVG}
        <span className="text-sm md:text-base font-medium">Software Company Active</span>
      </motion.div>

      {/* TITLE + SUBTITLE */}
      <div className="max-w-[900px]">
        <motion.h1
          className="font-medium tracking-wide
            text-3xl leading-[1.2]        /* ✅ MOBILE parem */
            sm:text-4xl sm:leading-[1.2] /* Tablet */
            md:text-7xl md:leading-[100px] /* Desktop */

            bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4]
            bg-clip-text text-transparent mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          Speed Up Your <br className="sm:hidden" /> Software Success
        </motion.h1>

        <motion.p
          className="text-gray-400 
            text-sm sm:text-base md:text-xl 
            font-medium mb-8 md:mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Powered by Next.js — for speed, stability, and seamless user journeys
        </motion.p>
      </div>

      {/* FEATURES */}
      <motion.div
        className="relative z-30 w-full max-w-[530px] flex flex-wrap gap-4 sm:gap-6 items-center justify-center mb-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { delayChildren: 1.2, staggerChildren: 0.2 },
          },
        }}
      >
        {[
          { icon: <Palette size={18} />, text: "Modern design" },
          { icon: <PackageCheck size={18} />, text: "Delivery" },
          { icon: <HeartHandshake size={18} />, text: "Reliable Support" },
        ].map((item, i) => (
          <motion.p
            key={i}
            className="text-[13px] sm:text-[15px] flex gap-2 items-center"
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          >
            {item.icon} {item.text}
          </motion.p>
        ))}
      </motion.div>

      {/* EMAIL FORM */}
      <div className="relative z-30 mb-10 md:mb-20">
        <EmailForm />
      </div>

      {/* GALAXY — unchanged as you asked */}
      <div className="relative z-20 w-full h-[500px] md:h-[600px] translate-y-[-80px] md:translate-y-[-200px] pointer-events-none">
        <GalaxyScene />
      </div>
    </section>
  );
}
