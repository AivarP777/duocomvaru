import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

function LatestWork() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:px-12 lg:px-24">
      {/* Tausta gradient vasakule */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-full w-[60%] bg-gradient-to-br from-[#2a2547] via-[#0d0d0d] to-black opacity-30 blur-3xl" />
      </div>

      {/* Keskne pealkiri */}
      <div className="mb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-medium tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
          Our Latest Work
        </h2>
      </div>

      {/* Sisu */}
      <div className="mx-auto flex max-w-7xl flex-col-reverse lg:flex-row items-center justify-between gap-16">
        {/* Tekstiplokk - 1/3 */}
        <div className="lg:w-1/3 w-full text-white">
          <h3 className="text-xl text-white mb-15 text-center lg:text-center">
            www.IntWeb.eu
          </h3>

          <p className="text-gray-300 mb-15 w-[446px]  h-auto text-sm md:text-base text-center lg:text-center">
            We redesigned and developed a brand-new website for Imuripoisid,
            focusing on clarity, trust, and usability. The result is a clean,
            modern site that makes their services easy to understand and even
            easier to find. Simple, fast, and built to support their business
            goals.
          </p>

          <div className="flex justify-center lg:justify-center">
            <Link
              href="/portfolio"
              className="border border-[#887AB4] text-sm px-5 py-2 rounded-full hover:bg-[#887AB4] hover:text-black transition-colors duration-300"
            >
              Check Portfolio
            </Link>
          </div>
        </div>

        {/* Mockupi pilt - 2/3 */}
   <div className="lg:w-2/3 w-full flex justify-center">
  <div className="transition-transform duration-500 ease-in-out hover:scale-105 hover:-translate-y-1 hover:rotate-1">
    <Image
      src="/portfolio/duocom.png"
      alt="Laptop mockup"
      width={1145}
      height={1145}
      className="object-contain max-w-full h-auto"
      priority
    />
  </div>
</div>
      </div>
    </section>
  )
}

export default LatestWork
