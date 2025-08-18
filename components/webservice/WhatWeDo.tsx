'use client'
import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

type Item = { key:string; title:string; text:string; img:string; alt:string }

const ITEMS: Item[] = [
  {
    key: 'landing',
    title: 'Landing pages & homepages',
    text:
      'We design and ship fast, brand-accurate landing pages with clear conversion goals. Pixel-perfect, accessible, and SEO-ready. Need extras—price calculators, lead forms, multilingual support, or integrations? We’ll wire them in.',
    img: '/placeholders/landing.jpg',
    alt: 'Landing page design preview',
  },
  {
    key: 'booking',
    title: 'Dynamic booking systems',
    text:
      'Booking engines for HoReCa, rentals, healthcare, education, and more. Real-time availability, calendar sync (Google/Outlook), payments (Stripe, Montonio), reminders, deposits, capacity rules, and admin dashboards. API-first, so it connects cleanly to your existing tools.',
    img: '/placeholders/booking.jpg',
    alt: 'Booking system preview',
  },
  {
    key: 'portals',
    title: 'Web portals',
    text:
      'Client portals, intranets, and partner dashboards with role-based access, workflows, file exchange, messaging, and analytics. Built on Next.js with a headless CMS (Sanity or Payload) or a custom backend—secure, fast, and scalable.',
    img: '/placeholders/portal.jpg',
    alt: 'Portal UI preview',
  },
  {
    key: 'seo',
    title: 'SEO & performance',
    text:
      'Technical SEO by default: Core Web Vitals, SSR/SSG/ISR, structured data (schema.org), sitemaps, redirects, and clean IA. We support content planning and on-page basics to help you rank—and convert.',
    img: '/placeholders/seo.jpg',
    alt: 'SEO metrics preview',
  },
]

export default function WhatWeDo() {
  // Lehe progress-riba (paremal)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.2 })

  return (
    <section className="relative w-screen bg-black text-white">
      {/* Aurora / glow taust */}
      <AuroraBackground />

      {/* Parempoolne progress-riba */}
      <div className="fixed right-4 top-0 z-50 h-screen w-[3px] bg-white/10 origin-top">
        <motion.div style={{ scaleY: progress }} className="absolute left-0 top-0 h-full w-full bg-[#B89EFF]" />
      </div>

      <div className="grid lg:grid-cols-[464px_1fr] gap-10 lg:gap-16">
        {/* LEFT: sticky SVG pane (placeholder) */}
        <aside className="hidden lg:block sticky top-0 h-[100svh] w-[464px]">
          <div className="relative h-full flex items-center">
            {/* hõljuv glow */}
            <motion.div
              className="pointer-events-none absolute -left-16 -top-24 h-72 w-72 rounded-full bg-pink-800/20 blur-3xl"
              animate={{ x: [0, 20, -10, 0], y: [0, -10, 15, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* siia sinu SVG; panin placeholderi raami */}
      
          </div>
        </aside>

        {/* RIGHT: sektsioonid (tekst vasakul, pilt paremal) */}
        <main className="px-6 lg:px-10">
          {/* Esimese sektsiooni pealkiri */}
          <section className="min-h-[100svh] snap-start flex items-center">
            <div className="grid w-full items-center gap-8 lg:gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
                className="max-w-[690px]"
              >
                <h2 className="text-[40px] lg:text-[44px] font-semibold mb-6 text-left">What we build</h2>
                <h3 className="text-white text-xl font-semibold mb-3">{ITEMS[0].title}</h3>
                <p className="text-gray-300 leading-relaxed">{ITEMS[0].text}</p>
              </motion.div>

              <ParallaxImage src={ITEMS[0].img} alt={ITEMS[0].alt} />
            </div>
          </section>

          {/* Ülejäänud sektsioonid */}
          {ITEMS.slice(1).map((item, i) => (
            <SectionRow item={item} key={item.key} index={i + 1} />
          ))}
        </main>
      </div>

      {/* Mobiili info (võid vabalt eemaldada) */}
      <div className="lg:hidden px-6 pt-6 pb-12 text-gray-300">
        <p className="text-xs/relaxed opacity-70">(Mobile scrolls naturally; snap is enabled on large screens.)</p>
      </div>
    </section>
  )
}

/* ----------------- Sub-komponendid ----------------- */

function SectionRow({ item, index }: { item: Item; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 20%'], // kui sektsiooni ülaosa jõuab 80% viewporti, alusta animatsioone
  })
  const yImg = useTransform(scrollYProgress, [0, 1], [30, -30])
  const rot = useTransform(scrollYProgress, [0, 1], [2, -2])
  const shineX = useTransform(scrollYProgress, [0, 1], ['-120%', '120%'])

  return (
    <section ref={ref} className="min-h-[100svh] snap-start flex items-center">
      <div className="grid w-full items-center gap-8 lg:gap-12 lg:grid-cols-2">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="max-w-[690px]"
        >
          <h3 className="text-white text-xl font-semibold mb-3">{item.title}</h3>
          <p className="text-gray-300 leading-relaxed">{item.text}</p>
        </motion.div>

        {/* Image with parallax + shine */}
        <motion.div
          style={{ y: yImg, rotate: rot }}
          className="group relative h-[220px] sm:h-[300px] lg:h-[360px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 will-change-transform"
          whileHover={{ scale: 1.02, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        >
          <Image
            src={item.img}
            alt={item.alt}
            fill
            className="object-cover"
            sizes="(min-width:1024px) 40vw, 92vw"
            priority={index === 0}
          />
          {/* ülemine gradient varjund ja “shine” */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <motion.div
            style={{ x: shineX }}
            className="pointer-events-none absolute -inset-y-4 -left-1/3 w-1/3 rotate-12 bg-white/10 blur-md"
          />
        </motion.div>
      </div>
    </section>
  )
}

function ParallaxImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 20%'] })
  const y = useTransform(scrollYProgress, [0, 1], [30, -30])
  const rot = useTransform(scrollYProgress, [0, 1], [2, -2])

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate: rot }}
      className="group relative h-[220px] sm:h-[300px] lg:h-[360px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 will-change-transform"
      whileHover={{ scale: 1.02, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width:1024px) 40vw, 92vw" priority />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
    </motion.div>
  )
}

function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* pehme “aurora” blob vasakul */}
      <motion.div
        className="absolute -left-24 -top-24 h-[42rem] w-[42rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(194,43,137,0.25), rgba(194,43,137,0.08), transparent)',
        }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* heledam blob paremal */}
      <motion.div
        className="absolute right-[-12rem] top-[20%] h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(184,158,255,0.22), rgba(184,158,255,0.08), transparent)',
        }}
        animate={{ x: [0, -20, 0], y: [0, 15, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      {/* diskreetne diagonaalne glare */}
      <motion.div
        className="absolute left-1/4 top-1/3 h-[22rem] w-[60rem] -rotate-12 blur-2xl"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.04), rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
