'use client'

import Image from 'next/image'
import React from 'react'

const logos = [
  { name: 'Next.js', src: '/logos/nextjs.svg' },
  { name: 'Figma', src: '/logos/figma.svg' },
  { name: 'Node.js', src: '/logos/nodejs.svg' },
  { name: 'Payload', src: '/logos/payload.svg' },
  { name: 'Three.js', src: '/logos/threejs.svg' },
  { name: 'Tailwind CSS', src: '/logos/tailwind.svg' },
]

function Logos() {
  return (
    <section className="bg-black py-12 lg:py-10">
      {/* Piira nagu WhyUs → max-w-7xl */}
      <div
  className="
    w-full max-w-7xl mx-auto
    flex flex-wrap justify-center
    gap-x-8 gap-y-2        /* 📱 mobiilis horisontaal + vertikaal vahe */
    sm:gap-y-12             /* 📲 tahvlil natuke suurem vahe */
    lg:gap-x-15 lg:gap-y-0  /* 💻 desktopis ainult ühes reas → 0 vertikaalvahet */
    px-6
  "
>
        {logos.map((logo, idx) => (
          <div
            key={idx}
            className="
              flex items-center justify-center
              w-[80px] h-[45px]
              sm:w-[100px] sm:h-[50px]
              md:w-[120px] md:h-[55px]
              lg:w-[140px] lg:h-[65px]
            "
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={200}
              height={60}
              className="
                object-contain
                opacity-70 grayscale
                transition duration-300
                hover:opacity-100 hover:grayscale-0
              "
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Logos
