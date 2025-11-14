import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

function LatestWork() {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:px-12 lg:py-24 lg:px-24">
      {/* vasak pehme taust */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-full w-[60%] bg-gradient-to-br from-[#2a2547] via-[#0d0d0d] to-black opacity-30 blur-3xl" />
      </div>

      {/* pealkiri */}
      <div className="mb-0 lg:-mb-25 text-center">
        <h2 className="text-4xl md:text-5xl font-medium tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
          Our Latest Work
        </h2>
      </div>

      {/* sisu */}
      <div className="mx-auto flex max-w-6xl xl:max-w-[1700px] flex-col-reverse lg:flex-row items-center justify-between gap-16">
        {/* tekstiplokk */}
        <div
          className="
            w-full text-white
            flex flex-col justify-center
            min-h-[70vh]
            items-center
            -mt-16
            lg:mt-0

            lg:w-[430px]
            lg:ml-0
            xl:ml-[160px]
          "
        >
          <h3 className="text-xl mb-14 text-center">www.Leigri.ee</h3>

          <p
            className="
              text-[#e2e2eb] mb-12
              max-w-full
              text-[17px] sm:text-[18px] md:text-[16px] lg:text-[16px]
              leading-[28px] md:leading-[25px] lg:leading-[33px]
              text-center lg:text-center
              lg:w-[446px]
            "
          >
            We redesigned and built a new website for Leigri Puukoda, a woodworking company known for high-quality
            craftsmanship and timeless design. The new site highlights their work through clean visuals, warm tones, and a
            structure that reflects their precision and reliability. It’s simple, elegant, and fast — making it easy for
            visitors to explore their portfolio and get inspired by authentic Estonian woodwork.
          </p>

          <div className="flex justify-center lg:justify-start">
            <Link
              href="/clients"
              className="border border-[#887AB4] text-sm px-5 py-2 rounded-full hover:bg-[#887AB4] hover:text-black transition-colors duration-300"
            >
              Check Portfolio
            </Link>
          </div>
        </div>

        {/* mockup – responsive mõõdud eri breakpointidel */}
        <div className="w-full flex justify-center lg:justify-end overflow-visible">
          <div
            className="
              relative aspect-square
              w-[520px] sm:w-[780px] md:w-[960px]
              lg:w-[720px]
              xl:w-[1045px]
              2xl:w-[1245px]
              shrink-0
              lg:-mr-4
              xl:-mr-12
            "
          >
            <Image
              src="/portfolio/duocomleigri.png"
              alt="Laptop mockup"
              fill
              priority
              className="object-contain"
              sizes="(min-width:1536px) 1245px, (min-width:1280px) 1045px, (min-width:1024px) 720px, (min-width:768px) 960px, 520px"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default LatestWork
