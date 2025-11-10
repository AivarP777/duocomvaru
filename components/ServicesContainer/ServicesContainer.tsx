'use client'

import React from 'react'
import Link from 'next/link'
import { Laptop, ShoppingCart, Rocket } from 'lucide-react'

const services = [
  {
    icon: <Laptop size={28} />,
    title: 'Websites & apps with purpose',
    description:
      'Custom-built sites and web apps that are fast, intuitive, and grow with your business',
    hoverColor: '#C22889',
    link: '/services/websites',
  },
  {
    icon: <ShoppingCart size={28} />,
    title: 'Online stores that sell',
    description:
      'Fast, stylish eCommerce sites built to convert and keep customers coming back',
    hoverColor: '#498DAA',
    link: '/services/ecommerce',
  },
  {
    icon: <Rocket size={28} />,
    title: 'Startup MVPs that launch fast',
    description:
      'We build lean, scalable MVPs to get your idea to market quickly and test what really matters',
    hoverColor: '#7600DD',
    link: '/services/mvp',
  },
]

export default function ServicesContainer() {
  return (
    <section
      className="
        relative 
        py-20 md:py-24   /* 📱 mobiilis veidi väiksem ülemine padding */
        px-4 text-white z-10 border-t border-gray-800 overflow-hidden 
        -mt-32 md:-mt-44 /* 📱 tõstetud sektsioon veidi ülespoole */
      "
    >
      {/* pehme top-radial taust */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at top center, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.6) 60%)',
        }}
      />

      <div className="relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h1
            className="
              text-4xl sm:text-5xl   /* 📱 väiksem ja paremini sobitatud pealkiri */
              tracking-wider 
              bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4]
              bg-clip-text text-transparent
            "
          >
            Services
          </h1>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-10 md:gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <Link
              key={idx}
              href={service.link}
              prefetch={false}
              aria-label={service.title}
              className="
                group relative block w-full max-w-xs md:w-80 h-[300px]
                rounded-[15px] p-[1px]
                bg-gradient-to-b from-black via-[#1a1a1a] to-[#36313C]
                backdrop-blur-sm transition-all duration-300
                md:hover:bg-[rgba(255,255,255,0.05)] md:hover:scale-[1.02]
                md:hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30
              "
            >
              <div className="flex flex-col items-center text-center h-full w-full bg-[#040404] rounded-[14px] p-8 transition-colors duration-300 md:group-hover:bg-[#0b0b0b]">
                {/* Ikoon + glow */}
                <div
                  className="flex items-center justify-center mb-10 w-16 h-14 rounded-lg text-[#8C8C8C] transition-transform duration-300 md:group-hover:scale-110"
                  style={{
                    color: service.hoverColor,
                    boxShadow: `inset 0 0 29.7px 7px rgba(140,140,140,0.19), 0 0 12px 3px ${service.hoverColor}40`,
                  }}
                >
                  {service.icon}
                </div>

                <h2 className="text-lg font-semibold text-[#CDCDDD] mb-2">
                  {service.title}
                </h2>
                <p className="text-sm text-[#CDCDDD]">{service.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
