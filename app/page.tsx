// app/page.tsx
import Image from "next/image";
import AboutUs from "@/components/aboutUsContainer/AboutUs";
import LatestWork from "@/components/latestwork/Main";
import ServicesContainer from "@/components/ServicesContainer/ServicesContainer";
import Hero from "@/components/hero/hero";
import WhyUs from "@/components/WhyUs/WhyUs";
import Logos from "@/components/WhyUs/Logos";
import ProgressTimeline from "@/components/Progress/ProgressTimeline";
import SwiperCarousel from "@/components/Carousel/SwipeCarousel";
import StudyCases from "@/components/blog/StudyCases";

import { groq } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const metadata = {
  metadataBase: new URL("https://duocom.eu"),
  title: "Web Development for the Nordics & Baltics | Next.js & TypeScript – DuoCom",
  description:
    "DuoCom builds fast, SEO-ready web apps and e-commerce for Northern Europe. Next.js + TypeScript, Core Web Vitals ‘Good’, GDPR-ready analytics, EU hosting, and integrations (ERP/WMS, payments, parcel lockers).",
  keywords: [
    "Next.js agency Europe",
    "web app development Estonia",
    "Nordic web development",
    "TypeScript developers",
    "headless CMS Sanity Payload",
    "B2B portals",
    "e-commerce development Europe",
    "Core Web Vitals",
    "GDPR-ready",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      maxSnippet: -1,
      maxImagePreview: "large",
      maxVideoPreview: -1,
    },
  },
  alternates: {
    canonical: "https://duocom.eu/",
    languages: {
      "en": "https://duocom.eu/",
      "et": "https://duocom.eu/ee/",
      "fi": "https://duocom.eu/fi/",
      "sv": "https://duocom.eu/sv/",
    },
  },
  openGraph: {
    title: "DuoCom – Web & E-commerce Development for Northern Europe",
    description:
      "Next.js + TypeScript platforms with EU-grade performance and integrations. Built for the Nordics & Baltics.",
    url: "https://duocom.eu/",
    siteName: "DuoCom",
    images: [
      {
        url: "https://duocom.eu/og/home-hero.png",
        width: 1200,
        height: 630,
        alt: "DuoCom – Web Development in Northern Europe",
      },
    ],
    locale: "en_EU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DuoCom – Next.js & TypeScript for the Nordics & Baltics",
    description:
      "Fast, SEO-ready platforms with EU hosting and GDPR-friendly analytics.",
    images: ["https://duocom.eu/og/home-hero.png"],
    creator: "@duocomdev", // kui on
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    // lisa vajadusel Search Console / Bing / Yandex
    // google: "xxxxxxxxxxxxxxxxxxxxxx"
  },
};


// Incremental Static Regeneration (uuendame kord minutis)
export const revalidate = 60;

type PostDTO = {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  slug: { current: string };
  mainImage?: SanityImageSource;
  author?: { name?: string };
};

// 5 viimast postitust (uuemad esimesena), draftid välja
const latestPostsQuery = groq`
*[_type == "post" && !(_id in path("drafts.**"))]
| order(publishedAt desc)[0..4]{
  _id, title, excerpt, publishedAt, slug, mainImage, author->{ name }
}
`;

const mapPost = (p: PostDTO) => ({
  slug: p.slug?.current ?? "",
  title: p.title,
  excerpt: p.excerpt ?? "",
  category: "general",
  date: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("en-GB") : "",
  author: p.author?.name ?? "Unknown",
  image: p.mainImage
    ? urlFor(p.mainImage).width(1200).height(800).fit("crop").url()
    : "/fallback.jpg",
});

export default async function HomePage() {
  const latest = await sanityFetch<PostDTO[]>({ query: latestPostsQuery });
  const blockData = (latest ?? []).map(mapPost);

  return (
    <div className="relative w-full overflow-hidden bg-black text-white">
      {/* 🌌 Global background */}
      <div className="absolute inset-0 z-[-5]">
        <Image
          src="/backgrounds/herobg.png"
          alt="Background"
          fill
          priority
          quality={100}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-b from-transparent to-black" />
      </div>

      {/* 🚀 Hero Section with fade-out mask */}
      <section
        className="relative z-10 overflow-visible"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
        }}
      >
        <Hero />
      </section>

      {/* 💎 Services Section overlay */}
      <section className="relative z-[20] -mt-80 md:-mt-80">
        {/* pehme must üleminek hero peale */}
        <div className="absolute -top-40 left-0 right-0 h-0 bg-gradient-to-b from-black to-transparent pointer-events-none" />
        <div className="relative bg-gradient-to-b from-[#0a0a0a] to-black/90 rounded-t-3xl ring-1 ring-white/10 backdrop-blur-[2px] shadow-[0_-20px_60px_rgba(0,0,0,0.4)]">
          <ServicesContainer />
        </div>
      </section>

      {/* 🧠 About Us + Latest Work */}
      <section className="relative w-screen min-h-screen bg-black overflow-hidden">
        <div className="relative z-10">
          <AboutUs />
        </div>
      </section>

      <LatestWork />

      {/* ⭐ Why Us + Logos */}
      <WhyUs />
      <Logos />

      {/* ⏳ Timeline + Carousel + Study Cases */}
      <section className="relative w-screen min-h-screen bg-black overflow-hidden">
        <div className="absolute top-[30%] left-[-10%] w-[900px] h-[600px] mb-50 bg-gradient-to-br from-purple-500 via-pink-500 to-transparent opacity-25 rounded-full blur-[200px] pointer-events-none z-0" />
        <div className="relative z-10 mt-40">
          <ProgressTimeline />

          <div className="mt-40">
            <SwiperCarousel />
          </div>

          <div className="mt-25">
            {blockData.length > 0 && (
              <StudyCases title="Latest posts" data={blockData} />
            )}
            <div className="mt-0 sm:mt-10" />
          </div>
        </div>
      </section>
    </div>
  );
}
