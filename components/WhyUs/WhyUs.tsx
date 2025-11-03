// components/WhyUs/WhyUs.tsx
import Image from 'next/image';
import React from 'react';

export default function WhyUs() {
  return (
    <section className="flex flex-col items-center justify-start bg-black text-white px-6 py-0 mt-0">
      {/* Pealkiri */}
      <div className="mb-12 lg:mb-16 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-wider bg-gradient-to-r from-[#717186] via-[#FEFEFE] to-[#887AB4] bg-clip-text text-transparent">
          Why Choose Us?
        </h2>
      </div>

      {/* Kogu plokk */}
      <div className="flex w-full max-w-7xl flex-col gap-4 lg:gap-5">
        {/* Rida 1 */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 w-full">
          <Card className="lg:w-[728px] lg:h-[310px]">
            <CardImage src="/backgrounds/whyus.png" alt="Why Us Background" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              We also build internal tools
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              Need more than a public site? We create custom intranets to streamline teamwork and organize company processes.
            </p>
          </Card>

          <Card className="lg:w-[515px] lg:h-[310px]">
            <CardImage src="/backgrounds/nextjs.png" alt="Next.js Highlight" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              No WordPress. Just Next.js
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              We build with Next.js, not outdated templates or plugins. Fast, secure, and fully custom — built to last.
            </p>
          </Card>
        </div>

        {/* Rida 2 */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 w-full">
          <Card className="lg:w-[515px] lg:h-[310px]">
            <CardImage src="/backgrounds/design31.jpg" alt="Design-first" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              Design-first. Always.
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              We don’t just make it work — we make it look great. Every pixel is crafted to match your brand and convert visitors.
            </p>
          </Card>

          <Card className="lg:w-[728px] lg:h-[310px]">
            <CardImage src="/backgrounds/design4.jpg" alt="Tailored Solutions" />
            <h3 className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[26px] font-medium text-[#F0F0F0]">
              Clear Communication & Support
            </h3>
            <p className="mt-2 lg:mt-3 text-[13px] lg:text-[14px] leading-[18px] lg:leading-5 text-[#9797A1]">
              We keep it simple and transparent — fast responses, clear roadmaps, and a partner who cares about outcomes.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ---------- Abikomponendid ilma animatsioonideta ---------- */

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <article
      className={`${className} w-full rounded-[14px] border border-zinc-800 bg-gradient-to-r from-black to-stone-900`}
    >
      <div className="flex flex-col justify-between h-full w-full p-4 lg:p-5 pb-6 lg:pb-7">
        {children}
      </div>
    </article>
  );
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full h-[150px] sm:h-[170px] lg:h-[192px] overflow-hidden rounded-md mb-5 lg:mb-6">
      <div className="absolute inset-0">
        <Image src={src} alt={alt} fill className="object-cover" priority />
      </div>
    </div>
  );
}

