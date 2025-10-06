// components/WhyUs.tsx
import Image from 'next/image'
import React from 'react'

export default function WhyUs() {
  return (
    <section className="flex flex-col items-center justify-start bg-black text-white px-6 py-20 mt-0">
      {/* Pealkiri */}
      <div className="mb-16 text-center">
        <h2 className="text-5xl tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
          Why Choose Us?
        </h2>
      </div>

      {/* Kogu plokk: vertikaalne vahe = horisontaalne vahe (gap-5) */}
      <div className="flex w-full max-w-7xl flex-col gap-5">
        {/* Rida 1: Vasak suur, parem väike */}
        <div className="flex flex-col lg:flex-row gap-5 w-full">
          {/* Suur kaart */}
          <article className="lg:w-[728px] lg:h-[310px] w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900">
            <div className="h-full w-full p-5">
              {/* Pilt – ülemine serv sama kaugus kui külgedel tänu p-5 */}
              <div className="relative w-full h-[192px] overflow-hidden rounded-md mb-4">
                <Image
                  src="/backgrounds/whyus.png"
                  alt="Why Us Background"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <h3 className="text-[16px] leading-[26px] font-medium text-[#F0F0F0]">
                We also build internal tools
              </h3>
              <p className="mt-3 text-[14px] leading-5 text-[#9797A1]">
                Need more than a public site? We create custom intranets to streamline teamwork and organize company processes.
              </p>
            </div>
          </article>

          {/* Väike kaart */}
          <article className="lg:w-[515px] lg:h-[310px] w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900">
            <div className="h-full w-full p-5">
              <div className="relative w-full h-[192px] overflow-hidden rounded-md mb-4">
                <Image
                  src="/backgrounds/nextjs.png"
                  alt="Next.js Highlight"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-[16px] leading-[26px] font-medium text-[#F0F0F0]">
                No WordPress. Just Next.js
              </h3>
              <p className="mt-3 text-[14px] leading-5 text-[#9797A1]">
                We build with Next.js, not outdated templates or plugins. Fast, secure, and fully custom — built to last.
              </p>
            </div>
          </article>
        </div>

        {/* Rida 2: Vasak väike, parem suur */}
        <div className="flex flex-col lg:flex-row gap-5 w-full">
          {/* Väike kaart */}
          <article className="lg:w-[515px] lg:h-[310px] w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900">
            <div className="h-full w-full p-5">
              <div className="relative w-full h-[192px] overflow-hidden rounded-md mb-4">
                <Image
                  src="/backgrounds/design31.jpg"
                  alt="Design-first"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-[16px] leading-[26px] font-medium text-[#F0F0F0]">
                Design-first. Always.
              </h3>
              <p className="mt-3 text-[14px] leading-5 text-[#9797A1]">
                We don’t just make it work — we make it look great. Every pixel is crafted to match your brand and convert visitors.
              </p>
            </div>
          </article>

          {/* Suur kaart */}
          <article className="lg:w-[728px] lg:h-[310px] w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900">
            <div className="h-full w-full p-5">
              <div className="relative w-full h-[192px] overflow-hidden rounded-md mb-4">
                <Image
                  src="/backgrounds/design4.jpg"
                  alt="Tailored Solutions"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-[16px] leading-[26px] font-medium text-[#F0F0F0]">
                Clear Communication & Support
              </h3>
              <p className="mt-3 text-[14px] leading-5 text-[#9797A1]">
                We keep it simple and transparent — fast responses, clear roadmaps, and a partner who cares about outcomes.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
