// app/ecommerce/page.tsx
import type { Metadata } from "next";
import EcommerceClient from "./EcommerceClient";

export const metadata: Metadata = {
  title:
    "E-commerce Development for Nordics & Baltics | Next.js & TypeScript – DuoCom",
  description:
    "Design and build fast, SEO-ready e-commerce for Northern Europe. DuoCom delivers Next.js + TypeScript storefronts with local payments (Montonio, MakeCommerce, Stripe), parcel lockers (Itella, Omniva, DPD) and ERP/WMS integrations.",
  keywords: [
    "ecommerce development Europe",
    "Next.js ecommerce",
    "headless ecommerce",
    "B2B ecommerce",
    "Nordic ecommerce",
    "Estonia ecommerce",
    "parcel locker integration",
    "Montonio",
    "MakeCommerce",
    "Stripe",
  ],
  openGraph: {
    title: "E-commerce for the Nordics & Baltics – DuoCom",
    description:
      "Headless Next.js stores with EU payments, parcel lockers, ERP/WMS and Core Web Vitals-focused performance.",
    url: "https://duocom.ee/ecommerce",
    siteName: "DuoCom",
    images: [
      {
        url: "https://duocom.ee/backgrounds/ecommerce.png",
        width: 1200,
        height: 630,
        alt: "DuoCom E-commerce Development",
      },
    ],
    locale: "en_EU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js E-commerce for Northern Europe – DuoCom",
    description:
      "Fast storefronts, local payments, parcel lockers and ERP integrations. Built with Next.js + TypeScript.",
    images: ["https://duocom.ee/backgrounds/ecommerce.png"],
    creator: "@duocomdev",
  },
  alternates: {
    canonical: "https://duocom.ee/ecommerce",
  },
};

export default function Page() {
  return <EcommerceClient />;
}
