// app/calculator/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import PriceCalculator from '@/components/PriceCalculator';
import { getCalcData } from '@/lib/getCalcData';
import PriceCalculator2 from '@/components/PriceCalculator2';

// Uuenda sisu iga 60s (ISR).
export const revalidate = 60;
// Kui tahad alati värskelt:
// export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Price Calculator | DuoCom';
  const description =
    'Vali e-pood või koduleht, lisa moodulid ja näe kohe hinda ning ajakulu. Build estimate with our interactive price calculator.';
  const url = 'https://duocom.ee/calculator';
  const ogImage = 'https://duocom.ee/backgrounds/calculator-og.png';

  return {
    title,
    description,
    keywords: [
      // EN
      'website price calculator',
      'ecommerce cost estimator',
      'Next.js pricing',
      'web development quote',
      // ET
      'hinnakalkulaator veeb',
      'e-poe kalkulaator',
      'kodulehe hind',
      'veebiarendus hinnapakkumine',
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'DuoCom',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: 'Price Calculator' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: '@duocomdev',
    },
    robots: { index: true, follow: true },
  };
}

export default async function Page() {
  let data;
  try {
    data = await getCalcData();
  } catch (e) {
    // Kui fetch ebaõnnestub, näita 404 (võid soovi korral renderdada ka veateate).
    notFound();
  }

  // Kui Sanity pole veel sisustatud
  if (!data?.parents?.length) {
    notFound();
  }

  return (
    <main className="min-h-[100svh] bg-black text-white">
      <section className="mx-auto max-w-6xl px-4 py-10">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold">Price Calculator</h1>
          <p className="mt-2 opacity-70">
            Vali tüüp (e-pood või koduleht), lisa moodulid ja näed kohe hinda ning ajakulu.
          </p>
        </header>

        <PriceCalculator2 />
      </section>
    </main>
  );
}
