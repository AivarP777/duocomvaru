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
    <section className="w-screen bg-black py-10 overflow-hidden -mt-20 mb-20">
      <div className="flex justify-between items-center w-full px-8 sm:px-16 md:px-24 lg:px-32">
        {logos.map((logo, idx) => (
          <div key={idx} className="flex items-center justify-center w-[120px] h-[60px]">
            <Image
              src={logo.src}
              alt={logo.name}
              width={196}
              height={60}
              className="object-contain filter grayscale opacity-70 hover:opacity-100 transition duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Logos
