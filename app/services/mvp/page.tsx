// app/mvps/page.tsx
import type { Metadata } from "next";
import MvpsClient from "./startup";

// SEO (Northern Europe)
export const metadata: Metadata = {
  title:
    "MVP Development for Startups | Next.js & TypeScript Experts in Northern Europe – DuoCom",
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
    url: "https://duocom.ee/mvps", // uuenda kui vajad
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
    creator: "@duocomdev",
  },
  alternates: {
    canonical: "https://duocom.ee/mvps",
  },
};

export default function Page() {
  return <MvpsClient />;
}
