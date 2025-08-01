import Image from 'next/image'
import React from 'react'
import Logos from './Logos'

function WhyUs() {
  return (
    <section className="flex flex-col items-center justify-start bg-black text-white px-6 py-24 mt-20">
      {/* Pealkiri */}
      <div className="mb-16 text-center">
        <h2 className="text-5xl tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
          Why Choose Us?
        </h2>
      </div>

      {/* Esimene kastipaar: suur vasak, väike parem */}
      <div className="flex flex-col lg:flex-row gap-5 max-w-7xl w-full mb-10">
        {/* Vasak - 2/3 */}
        <div className="w-[728px] h-[390px] bg-gradient-to-r from-black to-stone-900 rounded-2xl border border-zinc-800">
          <div className="items-center justify-center flex px-2 py-2">
            <Image
              src="/backgrounds/whyus.png"
              alt="Why Us Background"
              width={690}
              height={191.5}
              className="mb-5"
            />
          </div>
          <h3 className="text-2xl font-semibold mb-4 px-5">Results-Driven Development</h3>
          <p className="text-gray-300 px-5 mb-5">
            We focus on building scalable and maintainable solutions that serve your business goals.
            Whether it’s a modern website, SaaS platform or MVP — you get clean code, fast delivery, and clarity from day one.
          </p>
        </div>

        {/* Parem - 1/3 */}
        <div className="w-[515px] h-[390px] bg-gradient-to-r from-stone-900 to-black rounded-2xl border border-zinc-800">
          <div className="items-center justify-center flex py-2">
            <Image
              src="/backgrounds/nextjs.png"
              alt="Why Us Background"
              width={476}
              height={191.5}
              className="mb-5 rounded-md"
            />
          </div>
          <h3 className="text-2xl font-semibold mb-4 px-5">Crafted with Next.js</h3>
          <p className="text-gray-300 px-5 mb-5">
            We harness the full power of Next.js to deliver blazing fast sites with clean SSR/CSR, optimized for performance and SEO.
          </p>
        </div>
      </div>

      {/* Teine kastipaar: väike vasakul, suur paremal */}
      <div className="flex flex-col lg:flex-row gap-5 max-w-7xl w-full">
        {/* Vasak - 1/3 */}
        <div className="w-[515px] h-[390px] bg-gradient-to-r from-stone-900 to-black rounded-2xl border border-zinc-800">
          <div className="items-center justify-center flex py-2">
            <Image
              src="/backgrounds/nextjs.png"
              alt="Next.js Highlight"
              width={476}
              height={191.5}
              className="mb-5 rounded-md"
            />
          </div>
          <h3 className="text-2xl font-semibold mb-4 px-5">Modern Tech Stack</h3>
          <p className="text-gray-300 px-5 mb-5">
            We use modern frameworks like Next.js and Tailwind to give you maintainable, scalable, and good-looking apps out of the box.
          </p>
        </div>

        {/* Parem - 2/3 */}
        <div className="w-[728px] h-[390px] bg-gradient-to-r from-black to-stone-900 rounded-2xl border border-zinc-800">
          <div className="items-center justify-center flex px-2 py-2">
            <Image
              src="/backgrounds/whyus.png"
              alt="Custom Dev"
              width={690}
              height={191.5}
              className="mb-5"
            />
          </div>
          <h3 className="text-2xl font-semibold mb-4 px-5">Tailored Solutions</h3>
          <p className="text-gray-300 px-5 mb-5">
            We dont use templates. Every solution is tailor-made for your business — designed to fit, scale, and stand out in the market.
          </p>
        </div>
        
      </div>
    </section>
  )
}

export default WhyUs
