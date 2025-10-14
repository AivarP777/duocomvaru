"use client"

import { motion } from "framer-motion"
import { EmailForm } from "./EmailForm"
import { Palette, PackageCheck, HeartHandshake } from "lucide-react"
import GalaxyScene from "@/components/threejs/GalaxyScene"

export default function Hero() {
  const purpleSVG = (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="4" cy="4" r="4" fill="#A76BF2" />
    </svg>
  )

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-6 py-24 text-white overflow-hidden z-0">
      <div className="absolute inset-0 z-[-1]" />

      {/* Intro */}
      <motion.div
        className="flex items-center gap-2 mb-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {purpleSVG}
        <span className="text-white font-medium">Software Company Active</span>
      </motion.div>

      <div className="w-[889px]">
        <motion.h1
          className="text-7xl font-medium leading-[100px] tracking-wider
                     bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4]
                     bg-clip-text text-transparent mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Speed Up Your Software Success
        </motion.h1>

        <motion.p
          className="mb-10 text-center text-gray-500 text-xl font-medium relative z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Powered by Next.js — for speed, stability, and seamless user journeys
        </motion.p>
      </div>

      <motion.div
        className="relative z-30 w-[530px] flex gap-10 items-center justify-center mb-10"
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
          { icon: <Palette height={19} width={19} />, text: "Modern design" },
          { icon: <PackageCheck height={19} width={19} />, text: "Delivery" },
          { icon: <HeartHandshake height={19} width={19} />, text: "Reliable Support" },
        ].map((item, i) => (
          <motion.p
            key={i}
            className="text-white text-[16px] flex gap-2 items-center"
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          >
            {item.icon} {item.text}
          </motion.p>
        ))}
      </motion.div>

      <div className="relative z-30 -mb-90">
        <EmailForm />
      </div>

      <div className="relative mb-20 z-30">
        <GalaxyScene />
      </div>
    </section>
  )
}
