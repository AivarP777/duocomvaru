'use client'
import Image from "next/image";
import { motion } from 'framer-motion'
import WhatWeDo from "@/components/webservice/WhatWeDo";
import FeatureShowcase from '@/components/sections/FeatureShowcase';
import FaqSection from '@/components/sections/FaqSection';

const FadeIn: React.FC<React.PropsWithChildren<{delay?: number}>> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ amount: 0.3, once: false }} // anim re-triggers kui kerid tagasi
    transition={{ duration: 0.6, ease: 'easeOut', delay }}
  >
    {children}
  </motion.div>
)

export default function Page() {
  return (
    <div className="bg-black">
    <section className="relative w-full min-h-[820px] bg-black text-white overflow-hidden">
      {/* RIGHT: image fills the right side */}
      <div className="absolute inset-y-0 right-0 w-[62%]">
        <Image
          src="/backgrounds/websites.png"
          alt="websites background"
          fill
          priority
          className="object-cover rounded-l-2xl"
          sizes="(min-width:1280px) 62vw, 100vw"
        />
        {/* Darkening gradient so text is readable when it overlaps */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/50 to-black/90 rounded-l-2xl" />
      </div>

      {/* OPTIONAL: subtle pink glow like in your mockup */}
      <div className="pointer-events-none absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-pink-800/20 blur-3xl" />

      {/* LEFT: content that overlaps slightly onto the image */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-[620px]">
          <h1 className="bg-gradient-to-r from-[#C22B89] via-[#FEFEFE] to-[#FEFEFE] bg-clip-text text-transparent text-5xl font-medium leading-tight">
            Web sites design & development
          </h1>

          <p className="mt-4 text-[16px] text-[#A6A6A6]">
            We help businesses build and grow effective e-commerce solutions —
            whether it’s an online store, booking system, or custom-built platform.
          </p>

          {/* badges / bullets etc */}
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-gray-300">
            <li>✔ All in one</li>
            <li>✔ Fully secured</li>
            <li>✔ Best user experience</li>
            <li>✔ All responsive</li>
          </ul>

          {/* CTA row */}
          <div className="mt-8 flex items-center gap-3">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="h-10 w-64 rounded-full bg-black/80 px-4 text-sm outline-none ring-1 ring-white/15"
            />
            <button className="h-10 rounded-full px-5 font-medium text-black bg-white hover:bg-gray-200 transition">
              Let’s Talk
            </button>
          </div>
        </div>
      </div>
      {/* Section 2 for description*/ }
    </section>
      {/* Section 2: SVG (vasak) + tekstiala (parem) */}
    <section className="bg-black">
      <div className="max-w-[1282px] mx-auto px-6 py-16 lg:py-24 flex flex-col lg:flex-row items-start gap-16">

        {/* LEFT: SVG (sticky ainult lg+) */}
        <div className="w-full lg:w-[464px] lg:sticky lg:top-[200px] self-start">
          <div className="relative w-[620px] max-w-full">
            {/* dekoratiivne hõõg-efekt */}
            <div className="pointer-events-none absolute  -top-13 h-112 w-112  bg-pink-800/15 blur-3xl" />
            {/* --- sinu SVG --- */}
     <svg width="450" height="390" viewBox="0 0 620 390" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M128 0H138V64H128V0Z" fill="url(#paint0_linear_2655_2)"/>
<path d="M525.093 344.317H511.138V317H525.093C532.624 317 538.75 323.126 538.75 330.657C538.75 338.188 532.624 344.317 525.093 344.317ZM515.612 339.843H525.093C530.157 339.843 534.276 335.721 534.276 330.66C534.276 325.599 530.154 321.477 525.093 321.477H515.612V339.843ZM515.612 344.317H501.66C494.129 344.317 488.003 338.191 488.003 330.66C488.003 323.129 494.129 317 501.66 317H515.615V344.317H515.612ZM501.66 321.474C496.596 321.474 492.477 325.596 492.477 330.657C492.477 335.718 496.596 339.843 501.66 339.843H511.141V321.474H501.66ZM515.612 367.157H501.66C494.129 367.157 488.003 361.031 488.003 353.5C488.003 345.969 494.129 339.843 501.66 339.843H515.615V367.157H515.612ZM501.66 344.317C496.596 344.317 492.477 348.439 492.477 353.5C492.477 358.561 496.599 362.683 501.66 362.683H511.141V344.317H501.66ZM501.733 390C494.162 390 488 383.874 488 376.343C488 368.812 494.126 362.686 501.657 362.686H515.612V376.194C515.612 383.807 509.386 390 501.733 390ZM501.66 367.157C499.226 367.16 496.892 368.129 495.17 369.85C493.449 371.572 492.481 373.905 492.477 376.34C492.477 381.404 496.629 385.523 501.736 385.523C506.922 385.523 511.144 381.337 511.144 376.191V367.157H501.66ZM525.093 367.157H524.795C517.264 367.157 511.138 361.031 511.138 353.5C511.138 345.969 517.264 339.843 524.795 339.843H525.093C532.624 339.843 538.75 345.969 538.75 353.5C538.75 361.031 532.624 367.157 525.093 367.157ZM524.798 344.317C519.734 344.317 515.615 348.439 515.615 353.5C515.615 358.561 519.737 362.683 524.798 362.683H525.096C530.161 362.683 534.279 358.561 534.279 353.5C534.279 348.439 530.154 344.317 525.093 344.317H524.798Z" fill="url(#paint1_linear_2655_2)"/>
<path d="M159 92.3941L86.5979 0H73V64.2741H83.8963V13.7475L150.445 99C153.417 96.9468 156.298 94.8043 159 92.3941Z" fill="url(#paint2_linear_2655_2)"/>
<line x1="215.5" y1="389.003" x2="215.5" y2="28.9974" stroke="url(#paint3_linear_2655_2)"/>
<line x1="413.5" y1="390.003" x2="413.5" y2="29.9974" stroke="url(#paint4_linear_2655_2)"/>
<line y1="121.5" x2="360.006" y2="121.5" stroke="url(#paint5_linear_2655_2)"/>
<line x1="260" y1="273.5" x2="620.006" y2="273.5" stroke="url(#paint6_linear_2655_2)"/>
<path d="M287.75 187.333C291.449 172.445 300.701 165 315.5 165C337.7 165 340.475 181.75 351.575 184.542C358.976 186.404 365.45 183.612 371 176.167C367.301 191.055 358.049 198.5 343.25 198.5C321.05 198.5 318.275 181.75 307.175 178.958C299.774 177.096 293.3 179.888 287.75 187.333ZM260 220.833C263.699 205.945 272.951 198.5 287.75 198.5C309.95 198.5 312.725 215.25 323.825 218.042C331.226 219.904 337.7 217.112 343.25 209.667C339.551 224.555 330.299 232 315.5 232C293.3 232 290.525 215.25 279.425 212.458C272.024 210.596 265.55 213.388 260 220.833Z" fill="url(#paint7_linear_2655_2)"/>
<defs>
<linearGradient id="paint0_linear_2655_2" x1="133" y1="0" x2="133" y2="64" gradientUnits="userSpaceOnUse">
<stop stop-color="#97236B"/>
<stop offset="1"/>
</linearGradient>
<linearGradient id="paint1_linear_2655_2" x1="513.375" y1="317" x2="513.375" y2="390" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89"/>
<stop offset="1" stop-color="#4A1134"/>
</linearGradient>
<linearGradient id="paint2_linear_2655_2" x1="82.5" y1="31" x2="139.648" y2="106.918" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89"/>
<stop offset="1"/>
</linearGradient>
<linearGradient id="paint3_linear_2655_2" x1="216.5" y1="389.003" x2="216.5" y2="28.9974" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89" stop-opacity="0"/>
<stop offset="0.502193" stop-color="#C22B89"/>
<stop offset="1" stop-color="#C22B89" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint4_linear_2655_2" x1="414.5" y1="390.003" x2="414.5" y2="29.9974" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89" stop-opacity="0"/>
<stop offset="0.502193" stop-color="#C22B89"/>
<stop offset="1" stop-color="#C22B89" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint5_linear_2655_2" x1="0" y1="122.5" x2="360.006" y2="122.5" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89" stop-opacity="0"/>
<stop offset="0.502193" stop-color="#C22B89"/>
<stop offset="1" stop-color="#C22B89" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint6_linear_2655_2" x1="260" y1="274.5" x2="620.006" y2="274.5" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89" stop-opacity="0"/>
<stop offset="0.502193" stop-color="#C22B89"/>
<stop offset="1" stop-color="#C22B89" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint7_linear_2655_2" x1="297.438" y1="183.721" x2="371.001" y2="209.006" gradientUnits="userSpaceOnUse">
<stop stop-color="#C22B89"/>
<stop offset="1"/>
</linearGradient>
</defs>
</svg>

          </div>
        </div>

        {/* RIGHT: tekstiala + fade-in/out blokid */}
        <div className="w-full lg:w-[690px]">
          <FadeIn>
            <h2 className="text-white text-center lg:text-left text-[40px] mb-10">
              How we work
            </h2>
          </FadeIn>

          <div className="space-y-8">
            <FadeIn>
              <div>
                <h3 className="text-white text-left text-xl font-semibold mb-3">What tools do we use?</h3>
                <p className="text-gray-300 leading-relaxed">
                  We start in Figma to map user flows and create a clickable prototype. From there we build with a modern stack —
                  Next.js, Node.js, TypeScript, and Tailwind CSS. For content, we use a headless CMS such as Sanity, Payload, or Medusa,
                  or we’ll build a lightweight custom CMS. The goal: fast, secure, and easy for your team to update without developers.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div>
                <h3 className="text-white text-left text-xl font-semibold mb-3">Why is this stack a great choice?</h3>
                <p className="text-gray-300 leading-relaxed">
                  Performance and SEO by default (SSR/SSG/ISR), fewer brittle plugins, and strong security. It scales from a simple site
                  to a complex portal, integrates cleanly with APIs, and keeps maintenance predictable. In short: faster delivery now,
                  flexibility for later.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div>
                <h3 className="text-white text-left text-xl font-semibold mb-3">So… will it be expensive?</h3>
                <p className="text-gray-300 leading-relaxed">
                  It depends on scope, but our pricing is often comparable to a WordPress build of similar complexity—without the usual
                  plugin overhead. Ask us for a free consultation and a clear quote. We can start small and grow with your needs.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.16}>
              <div>
                <h3 className="text-white text-left text-xl font-semibold mb-3">Do we work with WordPress as well?</h3>
                <p className="text-gray-300 leading-relaxed">
                  Even if WordPress isn&apos;t our first tool, if a client really asks for WordPress then of course we know how to use it.
                  If your current site needs improvements but you want to keep WordPress — we can help.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
    <WhatWeDo />

 <FeatureShowcase
        title="Features"
        main={{
          heading: 'SEO optimeerimine',
          description:
            'Teeme lehe Google’ile leitavaks ja kiireks mis toob omakorda palju kliente jadajada',
          imageSrc: '/backgrounds/graph1.jpg',       // pane fail public/backgrounds/graph1.png
          imageAlt: 'Analytics graph',
          gradientFrom: '#841D5D',
          gradientTo: '#654391',
        }}
        items={[
          {
            title: 'PWA function',
            description:
              'Lisame võimaluse salvestada leht äpina ja töötada offline',
          },
          {
            title: 'Rätseplahendus',
            description:
              'Ise tehtud algusest lehed mis ei ole kasutatud valmis mallidel jne',
          },
          {
            title: 'Statistika ja jälgimine',
            description:
              'Integreerime Google Analyticsi või Matomo',
          },
        ]}
        theme={{
          borderColor: '#2B2A2A',
          titleColor: '#FEFEFE',
          bodyColor: '#CDCDDD',
        }}
      />
      
<FaqSection
  title="Got any questions? We have answers"
  subtitle="Everithing u need to know about web design and etc"
  items={[
    { q: 'Which payment option is best for me?' },
    { q: 'Do I own the website with the monthly plan?' },
    { q: 'What’s included in the monthly plan?' },
    { q: 'Can I switch plans later?' },
    { q: 'What happens if I cancel the monthly plan?' },
  ]}
/>
    </div>
    
  );
}
