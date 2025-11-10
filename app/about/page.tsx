// app/about/page.tsx
import type { Metadata } from 'next';
import About from '@/components/about/About';
import StudyCases from '@/components/blog/StudyCases';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Us | DuoCom',
  description:
    'Meet the DuoCom team — full-stack developers and designers creating fast, scalable, and beautiful web experiences.',
  keywords: [
    // EN
    'about DuoCom',
    'DuoCom team',
    'full stack development',
    'UI UX design',
    // ET
    'DuoCom meeskond',
    'meist',
    'täisteenuse arendus',
    'veebiarendus tiim',
  ],
  openGraph: {
    title: 'About Us | DuoCom',
    description:
      'Full-stack development & UI/UX design. Learn more about the people behind DuoCom.',
    url: 'https://duocom.ee/about',
    siteName: 'DuoCom',
    type: 'website',
    images: [
      {
        url: 'https://duocom.ee/backgrounds/duocomabout-og.jpg',
        width: 1200,
        height: 630,
        alt: 'About DuoCom',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | DuoCom',
    description:
      'Full-stack development & UI/UX design. Learn more about the people behind DuoCom.',
    images: ['https://duocom.ee/backgrounds/duocomabout-og.jpg'],
    creator: '@duocomdev',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://duocom.ee/about' },
};

export default function AboutPage() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: "url('/backgrounds/design2.jpg')",
        backgroundPosition: '-0px -0px',
        backgroundColor: '#000',
      }}
    >
      <div className="bg-black/57 min-h-screen">
        <About />
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
          <StudyCases />
        </div>
      </div>
    </main>
  );
}
