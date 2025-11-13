// app/websites/page.tsx (SERVER COMPONENT)
import type { Metadata } from 'next';
import Websites from './Websites';

// ISR (uuendab kord minutis)
export const revalidate = 60;

// Kui tahad staatilist: ekspordi "metadata" objekt
export const metadata: Metadata = {
  title: 'Website design & development | DuoCom',
  description:
    'Modern, fast and SEO-friendly websites built on Next.js & TypeScript. Headless CMS, API integrations and top Core Web Vitals.',
  keywords: [
    // EN
    'website development',
    'next.js agency',
    'headless cms',
    'typescript developers',
    'seo friendly websites',
    'web design studio',
    // ET (võid hiljem i18n-iga eraldada)
    'veebilehe tegemine',
    'veebiarendus',
    'veebidisain',
    'headless CMS',
  ],
  alternates: {
    canonical: 'https://duocom.ee/websites',
  },
  openGraph: {
    title: 'Website design & development | DuoCom',
    description: 'Modern, fast and SEO-friendly websites built on Next.js & TypeScript.',
    url: 'https://duocom.ee/websites',
    siteName: 'DuoCom',
    type: 'website',
    images: [
      {
        url: 'https://duocom.ee/backgrounds/websites-og.png',
        width: 1200,
        height: 630,
        alt: 'DuoCom – Website design & development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website design & development | DuoCom',
    description: 'Modern, fast and SEO-friendly websites built on Next.js & TypeScript.',
    images: ['https://duocom.ee/backgrounds/websites-og.png'],
    creator: '@duocomdev',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  // Soovi korral võid siit ka propsidega sisu üle sõita:
  // return <Websites hero={{ title: 'Custom title' }} hideWhatWeDo />;
  return <Websites />;
}
