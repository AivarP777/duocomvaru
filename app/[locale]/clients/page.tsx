// app/[locale]/clients/page.tsx
import type { Metadata } from "next";
import HeroIntro from "@/components/sections/HeroIntro";
import PortfolioTriple from "@/components/clients/PortfolioTriple";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Clients & Portfolio | DuoCom",
  description:
    "Selected client work by DuoCom — fast, accessible, and scalable websites and apps built with Next.js and TypeScript.",
  keywords: [
    // EN
    "DuoCom portfolio",
    "client work",
    "Next.js case studies",
    "web development",
    // ET
    "DuoCom portfoolio",
    "tööd ja kliendid",
    "case study",
    "veebiarendus",
  ],
  openGraph: {
    title: "Clients & Portfolio | DuoCom",
    description:
      "Selected client work by DuoCom — fast, accessible, and scalable websites and apps.",
    url: "https://duocom.ee/clients",
    siteName: "DuoCom",
    type: "website",
    images: [
      {
        url: "https://duocom.ee/portfolio/og-portfolio.jpg",
        width: 1200,
        height: 630,
        alt: "DuoCom Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clients & Portfolio | DuoCom",
    description:
      "Selected client work by DuoCom — fast, accessible, and scalable websites and apps.",
    images: ["https://duocom.ee/portfolio/og-portfolio.jpg"],
    creator: "@duocomdev",
  },
  alternates: { canonical: "https://duocom.ee/clients" },
  robots: { index: true, follow: true },
};

type PageProps = {
  params: {
    locale: Locale;
  };
};

export default async function ClientsPage({ params: { locale } }: PageProps) {
  const t = await getTranslations({ locale, namespace: "Clients" });

  return (
    <main className="min-h-screen text-white bg-black">
      {/* HERO plokk taustapildiga */}
      <section className="relative overflow-hidden min-h-[80vh] md:min-h-screen">
        {/* Taustapilt eraldi kihina, et positsioneerida mobiil/desktop eri reeglitel */}
        <div
          className="
            absolute inset-0
            bg-no-repeat
            bg-[length:100%_auto] bg-[position:50%_470px]
            md:bg-[length:80%_auto] md:bg-[position:145%_0%]
          "
          style={{ backgroundImage: "url('/portfolio/ourclients.png')" }}
          aria-hidden
        />

        {/* pealmised gradient-katted */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 md:h-40 bg-gradient-to-b from-black via-black/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:h-40 bg-gradient-to-t from-black via-black/60 to-transparent" />

        {/* Sisu */}
        <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8 py-10 md:py-0">
          <HeroIntro
            title={t("hero.title")}
            label={t("hero.label")}
            body={
              <>
                {t("hero.body.intro")}
                <br />
                <br />• {t("hero.body.point1")}
                <br />• {t("hero.body.point2")}
                <br />• {t("hero.body.point3")}
                <br />• {t("hero.body.point4")}
              </>
            }
            ctaHref="/blog/leigri-ee-redesign-from-outdated-to-modern-built-by-duocom"
            ctaText={t("hero.cta")}
            className="mt-0 md:mt-24"
          />

          {/* Portfolio kaardid – lükka alla, et hero ei kattuks pildikihiga */}
          <div className="mt-10 space-y-8 pt-56 md:pt-[400px] pb-10">
            <PortfolioTriple
              title={t("projects.sixapples.title")}
              siteLabel={t("projects.sixapples.siteLabel")}
              siteHref="https://sixapples.ee"
              readMoreHref="/blog/sixapples-ee-new-website-by-duocom"
              readMoreLabel={t("readMore")}
              images={[
                { src: "/backgrounds/sixmockup.jpg" },
                { src: "/backgrounds/sixmockup2.jpg" },
                { src: "/backgrounds/sixmockup3.png" },
              ]}
            />
          </div>

          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title={t("projects.leigri.title")}
              siteLabel={t("projects.leigri.siteLabel")}
              siteHref="https://leigri.ee"
              readMoreHref="/blog/leigri-ee-redesign-from-outdated-to-modern-built-by-duocom"
              readMoreLabel={t("readMore")}
              images={[
                { src: "/backgrounds/leigrimockup6.jpg" },
                { src: "/backgrounds/leigrimockup5.jpg" },
                { src: "/backgrounds/leigrimockup7.png" },
              ]}
            />
          </div>

          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title={t("projects.puidubutiik.title")}
              siteLabel={t("projects.puidubutiik.siteLabel")}
              siteHref="https://puidubutiik.ee"
              readMoreHref="/blog/case-study-puidubutiik-ee-designing-a-clean-e-commerce-experience-for-wooden-furniture"
              readMoreLabel={t("readMore")}
              images={[
                { src: "/backgrounds/puidumockup6.png" },
                { src: "/backgrounds/puidumockup5.png" },
                { src: "/backgrounds/puidumockup3.png" },
              ]}
            />
          </div>

          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title={t("projects.gregorhargel.title")}
              siteLabel={t("projects.gregorhargel.siteLabel")}
              siteHref="https://gregorhargel.com"
              readMoreHref="/blog/client-spotlight-gregorhargel-com-a-minimal-and-elegant-portfolio-by-duocom"
              readMoreLabel={t("readMore")}
              images={[
                { src: "/backgrounds/gregmockup2.png" },
                { src: "/backgrounds/gregmockup.png" },
                { src: "/backgrounds/gregmockup5.png" },
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
