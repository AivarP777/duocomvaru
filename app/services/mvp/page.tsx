'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import FaqSection from '@/components/sections/FaqSection';
import { EmailForm } from '@/components/hero/EmailForm';
import { ListChecks, Hammer, RefreshCw } from "lucide-react";

const FadeIn: React.FC<React.PropsWithChildren<{ delay?: number }>> = ({
  children,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ amount: 0.3, once: false }}
    transition={{ duration: 0.6, ease: 'easeOut', delay }}
  >
    {children}
  </motion.div>
);


export const metadata = {
  title: "MVP Development for Startups | Next.js & TypeScript Experts in Northern Europe – DuoCom",
  description:
    "We help European startups and SMEs validate ideas fast with lean MVPs built on Next.js, TypeScript and Prisma. Based in Estonia, DuoCom delivers reliable, scalable MVPs with modern UX, payments, and CMS integrations – ready in weeks, not months.",
  keywords: [
    "MVP development Europe",
    "startup MVP Northern Europe",
    "Next.js agency Europe",
    "TypeScript developers Estonia",
    "custom web app development",
    "lean MVP builder",
    "SaaS MVP development",
    "startup software partner",
    "digital product studio",
    "Next.js experts",
    "software development Estonia",
    "Nordic tech agency",
  ],
  openGraph: {
    title: "MVP Development for Startups in Northern Europe – DuoCom",
    description:
      "DuoCom builds lean, scalable MVPs for startups and SMEs across Northern Europe. Validate ideas fast with modern Next.js, TypeScript, and Prisma tech.",
    url: "https://duocom.ee/mvp", // vajadusel uuenda
    siteName: "DuoCom",
    images: [
      {
        url: "https://duocom.ee/background/startup2.png",
        width: 1200,
        height: 630,
        alt: "MVP Development in Northern Europe by DuoCom",
      },
    ],
    locale: "en_EU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lean MVP Development for European Startups – DuoCom",
    description:
      "We help startups across Northern Europe build fast, scalable MVPs with Next.js, TypeScript and Prisma.",
    images: ["https://duocom.ee/background/startup2.png"],
    creator: "@duocomdev", // kui olemas
  },
};



export default function MvpsPage() {
  return (
    <div className="relative bg-black text-white overflow-x-hidden">
      {/* global soft beams */}
      <div className="pointer-events-none absolute left-[-20%] top-[30%] h-[60vh] w-[70vw] -rotate-12 rounded-full bg-fuchsia-700/10 blur-3xl z-0" />
      <div className="pointer-events-none absolute right-[-25%] top-[55%] h-[70vh] w-[70vw] rotate-12 rounded-full bg-violet-700/20 blur-3xl z-0" />

      {/* ============ HERO ============ */}
      <section className="relative z-0 flex items-center overflow-x-hidden overflow-y-hidden py-16 md:min-h-[860px]">
        {/* subtle corner glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-fuchsia-600/15 blur-3xl" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          {/* left – copy */}
          <div className="w-full max-w-[560px] text-left">
            <h1 className="text-4xl font-medium leading-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-fuchsia-300 via-white to-white bg-clip-text text-transparent">
                Startup MVPs
              </span>
            </h1>

            <p className="mt-4 text-[15px] sm:text-[16px] text-zinc-300">
              Validate your idea fast. We design and build lean MVPs with a
              production-grade Next.js stack, so you can ship in weeks—not
              months—and learn from real users.
            </p>

            <ul
  className="
    mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 
    text-[15px] leading-relaxed text-zinc-300
  "
>
  {[
    "Launch in 2–6 weeks",
    "Clean, scalable code",
    "Auth, payments, dashboards",
    "CMS & API integrations",
  ].map((t) => (
    <li key={t} className="flex items-start gap-2">
      <span className="text-fuchsia-400 mt-[2px]">✓</span>
      <span>{t}</span>
    </li>
  ))}
</ul>


            <div className="mt-8 flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 md:w-auto">
              <EmailForm gradient="bg-gradient-to-r from-fuchsia-300 via-white" />
            </div>
          </div>

          {/* right – hero mockup */}
          <div className="relative mt-8 w-full max-w-sm md:mt-0 md:w-[46%] md:max-w-[640px]">
            <div className="pointer-events-none absolute -right-10 -top-8 h-[320px] w-[320px] rounded-full bg-fuchsia-500/25 blur-3xl md:h-[420px] md:w-[420px]" />
            <Image
              src="/backgrounds/startup3.png"
              alt="MVP hero mockup"
              width={1200}
              height={800}
              className="relative z-10 h-auto w-full rounded-2xl object-contain shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ============ TECH STRIP ============ */}
      <section className="relative z-10 overflow-x-hidden">
        <div className="mx-auto max-w-[1282px] px-4 pt-0 pb-6 sm:px-6">
          <p className="mx-auto max-w-3xl text-center text-[14px] sm:text-[15px] text-zinc-300">
            We primarily use the Next.js framework and pick the right CMS for
            the job (Sanity, Payload, or Medusa). The stack is chosen for speed
            today and flexibility tomorrow.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 text-center text-xs sm:text-sm text-zinc-400 md:grid-cols-6">
            {[
              { k: 'Next.js', d: 'App Router, Server Actions' },
              { k: 'TypeScript', d: 'Strict by default' },
              { k: 'Tailwind', d: 'Design system ready' },
              { k: 'Prisma', d: 'MySQL/Postgres' },
              { k: 'Auth', d: 'NextAuth / custom' },
              { k: 'Payments', d: 'Stripe / Montonio' },
            ].map((t) => (
              <div
                key={t.k}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-4 sm:px-4 sm:py-5"
              >
                <div className="font-medium text-white">{t.k}</div>
                <div className="mt-1 text-[11px] sm:text-xs text-zinc-400">
                  {t.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MVP FOR WHAT ============ */}
      <section
  className="
    relative z-10
    overflow-x-hidden overflow-y-hidden
    -mt-25 sm:-mt-10 md:mt-0   /* tõmbab mobiilis üles, desktopil 0 */
    pt-0 pb-20 md:pt-12 md:pb-28
  "
>

        <div className="pointer-events-none absolute right-[-20%] top-[20%] h-[60vh] w-[60vw] rounded-full bg-fuchsia-700/10 blur-3xl" />

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-0 sm:gap-8 md:gap-10 px-4 sm:px-6 md:flex-row">

          {/* left – cube */}
          <div className="relative w-full max-w-md md:max-w-lg lg:max-w-xl flex justify-center md:justify-start">
            <div className="pointer-events-none absolute -left-20 top-0 h-[380px] w-[380px] rounded-full bg-fuchsia-600/15 blur-3xl" />
            <Image
              src="/backgrounds/startup4.png"
              alt="3D cube"
              width={900}
              height={900}
              className="relative z-10 w-full h-auto object-contain"
              priority
            />
          </div>

          {/* right – text */}
          <div className="relative z-10 flex w-full max-w-[560px] flex-col justify-center text-left">
            <h2 className="text-3xl sm:text-4xl font-semibold bg-gradient-to-r from-fuchsia-300 via-white to-white bg-clip-text text-transparent">
              MVP – for what?
            </h2>

            <p className="mt-3 text-[15px] sm:text-[16px] text-zinc-300 leading-relaxed">
              Whether you’re pitching investors, testing a new revenue stream,
              or validating core features with early adopters — an MVP reduces
              risk and focuses spend where it matters: on learning.
            </p>

            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-zinc-300">
              <li>• SaaS dashboards & admin tools</li>
              <li>• Marketplaces & job boards</li>
              <li>• E-commerce experiments</li>
              <li>• Internal platforms & portals</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ============ WORK PROCESS ============ */}
      <section className="relative z-10 overflow-x-hidden mt-10 md:-mt-16">
        <div className="mx-auto max-w-[980px] px-4 py-8 sm:px-6">
          <h3 className="mb-8 text-center text-base sm:text-lg tracking-wide text-zinc-300">
            Work process
          </h3>

          <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-5 sm:gap-6">
            {[
              {
                t: "Plan",
                d: "Scope the MVP, define the smallest set of features that prove value. User stories, acceptance criteria, milestones.",
                icon: <ListChecks className="h-6 w-6 sm:h-8 sm:w-8 text-fuchsia-400" />,
              },
              {
                t: "Build",
                d: "Design the core flows, implement the backend & UI, connect auth, payments and the CMS. Ship to staging.",
                icon: <Hammer className="h-6 w-6 sm:h-8 sm:w-8 text-fuchsia-400" />,
              },
              {
                t: "Iterate",
                d: "Release to early users, track analytics, fix critical issues, and iterate quickly based on feedback.",
                icon: <RefreshCw className="h-6 w-6 sm:h-8 sm:w-8 text-fuchsia-400" />,
              },
            ].map((card, i) => (
              <FadeIn key={card.t} delay={i * 0.06}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 transition">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-600/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/10 sm:h-12 sm:w-12">
                      {card.icon}
                    </div>
                    <div>
                      <div className="mb-1 text-white font-medium">{card.t}</div>
                      <p className="text-sm leading-relaxed text-zinc-300">{card.d}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUOTE / HINNAPAKKUMINE ============ */}
      <section className="relative z-10 overflow-x-hidden">
        <div className="mx-auto max-w-[560px] px-4 py-16 sm:px-6 sm:py-20">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
            <div className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <h4 className="mb-2 text-base sm:text-lg font-semibold">Ready to build?</h4>
            <p className="mb-5 text-sm text-zinc-300">
              Tell us about your idea and must-have features. We’ll suggest a
              lean scope and timeline.
            </p>
            <EmailForm />
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <FaqSection
        title="Got any questions? We have answers."
        subtitle="Everything about MVP scope, timeline, and tech."
        items={[
          {
            q: 'How fast can you launch?',
            a: 'Simple MVPs in 2–4 weeks. More complex scopes (integrations, multi-role dashboards) land in 4–8 weeks.',
          },
          {
            q: 'What’s included by default?',
            a: 'Auth, user roles, CRUD for your core entities, clean UI, analytics, and a production-ready deployment.',
          },
          {
            q: 'Who owns the code?',
            a: 'You do. We deliver a private Git repo and full access to infrastructure, plus docs on how to run it.',
          },
          {
            q: 'Can we continue building after launch?',
            a: 'Absolutely. We can stay on as your product team or hand off to your developers with a smooth transition.',
          },
          {
            q: 'Do you help with fundraising demos?',
            a: 'Yes — demo environments, scripted data, and pitch-friendly dashboards to show traction and potential.',
          },
        ]}
      />

      {/* subtle footer spacer */}
      <div className="h-12" />
    </div>
  );
}
