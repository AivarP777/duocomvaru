// app/contact/page.tsx
import type { Metadata } from 'next';
import { Suspense } from 'react';
import Contact from '@/components/contact/Contact';

export const dynamic = "force-dynamic"; // iga külastusega värske

export const metadata: Metadata = {
  title: 'Contact Us | DuoCom',
  description:
    'Get in touch with DuoCom – full-stack development and design agency in Northern Europe. Let’s talk about your project!',
  keywords: [
    'contact DuoCom',
    'DuoCom contact',
    'web development agency contact',
    'arendusagentuur kontakt',
  ],
  openGraph: {
    title: 'Contact Us | DuoCom',
    description:
      'Reach out to DuoCom — full-stack dev and UI/UX studio for Northern Europe startups and SMEs.',
    url: 'https://duocom.ee/contact',
    siteName: 'DuoCom',
    type: 'website',
    images: [
      {
        url: 'https://duocom.ee/backgrounds/contactbg-og.png',
        width: 1200,
        height: 630,
        alt: 'Contact DuoCom',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | DuoCom',
    description:
      'Reach out to DuoCom — full-stack dev and UI/UX studio for Northern Europe startups and SMEs.',
    images: ['https://duocom.ee/backgrounds/contactbg-og.png'],
    creator: '@duocomdev',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://duocom.ee/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* BG image layer */}
      <div className="absolute inset-0 bg-[url('/backgrounds/contactbg.png')] bg-cover bg-center bg-no-repeat opacity-100" />

      {/* TOP fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-36 md:h-48 bg-gradient-to-b from-black to-transparent z-0" />

      {/* BOTTOM fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36 md:h-48 bg-gradient-to-t from-black to-transparent z-0" />

      {/* MID overlay – tumedam ala */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-black/55 to-black/40 z-0" />

      {/* Sisu */}
      <div className="relative z-10">
        <Suspense fallback={<div className="h-40" />} >
          <Contact />
        </Suspense>
      </div>
    </main>
  );
}
