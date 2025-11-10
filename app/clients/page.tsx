// app/portfolio/page.tsx
import type { Metadata } from 'next';
import HeroIntro from '@/components/sections/HeroIntro';
import PortfolioTriple from '@/components/clients/PortfolioTriple';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Portfolio | DuoCom',
  description:
    'Selected client work by DuoCom — fast, accessible, and scalable websites and apps built with Next.js and TypeScript.',
  keywords: [
    // EN
    'DuoCom portfolio',
    'client work',
    'Next.js case studies',
    'web development',
    // ET
    'DuoCom portfoolio',
    'tööd ja kliendid',
    'case study',
    'veebiarendus',
  ],
  openGraph: {
    title: 'Portfolio | DuoCom',
    description:
      'Selected client work by DuoCom — fast, accessible, and scalable websites and apps.',
    url: 'https://duocom.ee/portfolio',
    siteName: 'DuoCom',
    type: 'website',
    images: [
      {
        url: 'https://duocom.ee/portfolio/og-portfolio.jpg', // soovi korral uuenda
        width: 1200,
        height: 630,
        alt: 'DuoCom Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio | DuoCom',
    description:
      'Selected client work by DuoCom — fast, accessible, and scalable websites and apps.',
    images: ['https://duocom.ee/portfolio/og-portfolio.jpg'],
    creator: '@duocomdev',
  },
  alternates: { canonical: 'https://duocom.ee/portfolio' },
  robots: { index: true, follow: true },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen text-white bg-black">
      {/* HERO plokk taustapildiga */}
      <section className="relative overflow-hidden min-h-[80vh] md:min-h-screen">
        {/* Taustapilt eraldi kihina, et positsioneerida mobiil/desktop eri reeglitel */}
        <div
          className="
            absolute inset-0
            bg-no-repeat
            /* mobiil: täislaius, keskjoondus, pilt madalamale */
            bg-[length:100%_auto] bg-[position:50%_470px]
            /* desktop: veidi väiksem ja paremale väljapoole */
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
            title="Portfolio"
            label="Latest Project: Imuripoisid"
            body={
              <>
                For Leigri Puukoda, we designed and developed a completely new website that
                reflects their craftsmanship and attention to detail. The goal was to capture
                the warmth and authenticity of woodwork while giving the brand a clean,
                professional online presence that works flawlessly on every device. <br />
                <br />• Next.js and Tailwind CSS
                <br />• Loading and fast performance
                <br />• Responsive layout and SEO-ready structure
                <br />• Smooth animations and clear visuals
              </>
            }
            ctaHref="/clients/imuripoisid"
            ctaText="Read more"
            className="mt-0 md:mt-24"
          />

          {/* Portfolio kaardid – lükka alla, et hero ei kattuks pildikihiga */}
          <div className="mt-10 space-y-8 pt-56 md:pt-[400px] pb-10">
            <PortfolioTriple
              title="Sixapples"
              siteLabel="www.sixapples.ee"
              siteHref="https://sixapples.ee"
              readMoreHref="https://duocom2.vercel.app/blog/sixapples-ee-new-website-by-duocom"
              images={[
                { src: '/backgrounds/sixmockup.jpg' },
                { src: '/backgrounds/sixmockup2.jpg' },
                { src: '/backgrounds/sixmockup3.png' },
              ]}
            />
          </div>

          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title="Leigri Puukoda"
              siteLabel="www.leigri.ee"
              siteHref="https://leigri.ee"
              readMoreHref="https://duocom2.vercel.app/blog/leigri-ee-redesign-from-outdated-to-modern-built-by-duocom"
              images={[
                { src: '/backgrounds/leigrimockup6.jpg' },
                { src: '/backgrounds/leigrimockup5.jpg' },
                { src: '/backgrounds/leigrimockup7.png' },
              ]}
            />
          </div>

          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title="Puidubutiik"
              siteLabel="www.puidubutiik.ee"
              siteHref="https://puidubutiik.ee"
              readMoreHref="https://duocom2.vercel.app/blog/case-study-puidubutiik-ee-designing-a-clean-e-commerce-experience-for-wooden-furniture"
              images={[
                { src: '/backgrounds/puidumockup6.png' },
                { src: '/backgrounds/puidumockup5.png' },
                { src: '/backgrounds/puidumockup3.png' },
              ]}
            />
          </div>

          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title="GregorHargel"
              siteLabel="www.gregorhargel.com"
              siteHref="https://gregorhargel.com"
              readMoreHref="https://duocom2.vercel.app/blog/client-spotlight-gregorhargel-com-a-minimal-and-elegant-portfolio-by-duocom"
              images={[
                { src: '/backgrounds/gregmockup2.png' },
                { src: '/backgrounds/gregmockup.png' },
                { src: '/backgrounds/gregmockup5.png' },
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
