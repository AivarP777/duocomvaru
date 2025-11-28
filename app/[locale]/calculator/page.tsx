// app/[locale]/calculator/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getCalcData } from "@/lib/getCalcData";
import PriceCalculatorByLocale from "@/components/PriceCalculatorByLocale";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const title = "Price Calculator | DuoCom";
  const description =
    "Vali e-pood või koduleht, lisa moodulid ja näe kohe hinda ning ajakulu. Build estimate with our interactive price calculator.";
  const url = "https://duocom.ee/calculator";
  const ogImage = "https://duocom.ee/backgrounds/calculator-og.png";

  return {
    title,
    description,
    keywords: [
      // EN
      "website price calculator",
      "ecommerce cost estimator",
      "Next.js pricing",
      "web development quote",
      // ET
      "hinnakalkulaator veeb",
      "e-poe kalkulaator",
      "kodulehe hind",
      "veebiarendus hinnapakkumine",
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "DuoCom",
      type: "website",
      images: [
        { url: ogImage, width: 1200, height: 630, alt: "Price Calculator" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@duocomdev",
    },
    robots: { index: true, follow: true },
  };
}

export default async function CalculatorPage() {
  let data;
  try {
    data = await getCalcData();
  } catch {
    notFound();
  }

  if (!data?.parents?.length) {
    notFound();
  }

  return (
    <main className="min-h-[100svh] bg-black text-white">
      <section className="mx-auto max-w-6xl px-4 py-10">
        <PriceCalculatorByLocale />
      </section>
    </main>
  );
}
