// app/[locale]/services/websites/page.tsx
import type { Metadata } from "next";
import Websites from "./Websites";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Website design & development | DuoCom",
  description:
    "Modern, fast and SEO-friendly websites built on Next.js & TypeScript. Headless CMS, API integrations and top Core Web Vitals.",
  keywords: [
    "website development",
    "next.js agency",
    "headless cms",
    "typescript developers",
    "seo friendly websites",
    "web design studio",
    "veebilehe tegemine",
    "veebiarendus",
    "veebidisain",
    "headless CMS"
  ],
  alternates: {
    canonical: "https://duocom.ee/services/websites"
  },
  openGraph: {
    title: "Website design & development | DuoCom",
    description:
      "Modern, fast and SEO-friendly websites built on Next.js & TypeScript.",
    url: "https://duocom.ee/services/websites",
    siteName: "DuoCom",
    type: "website",
    images: [
      {
        url: "https://duocom.ee/backgrounds/websites-og.png",
        width: 1200,
        height: 630,
        alt: "DuoCom – Website design & development"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Website design & development | DuoCom",
    description:
      "Modern, fast and SEO-friendly websites built on Next.js & TypeScript.",
    images: ["https://duocom.ee/backgrounds/websites-og.png"],
    creator: "@duocomdev"
  },
  robots: {
    index: true,
    follow: true
  }
};

type PageProps = {
  params: {
    locale: Locale;
  };
};

export default async function WebsitesPage({ params: { locale } }: PageProps) {
  const t = await getTranslations({ locale, namespace: "Websites" });

  const hero = {
    // gradient tuleb kliendikomponendis span'iga sisse
    title: t("hero.title"),
    description: t("hero.description"),
    bullets: t.raw("hero.bullets") as string[],
    imageSrc: "/backgrounds/websites.png",
    emailGradient: "from-[#C22B89] to-[#F3ECF8]"
  };

  const infoBlocks = t.raw("info.blocks") as { h: string; p: string }[];

 const infoTitle = t("info.sectionTitle");

  const featureItemsRaw = t.raw("features.items") as {
    title: string;
    description: string;
  }[];

  const featureTexts = {
    title: t("features.title"),
    main: {
      heading: t("features.mainHeading"),
      description: t("features.mainDescription"),
      imageAlt: t("features.mainImageAlt")
    },
    items: featureItemsRaw
  };

  const faq = t.raw("faq.items") as { q: string; a: string }[];
  const faqTitle = t("faq.title");
  const faqSubtitle = t("faq.subtitle");

  return (
    <div className="overflow-x-hidden w-full">
      <Websites
        hero={hero}
        infoTitle={infoTitle} 
        infoBlocks={infoBlocks}
        featureTexts={featureTexts}
        faq={faq}
        faqTitle={faqTitle}
        faqSubtitle={faqSubtitle}
      />
    </div>
  );
}
