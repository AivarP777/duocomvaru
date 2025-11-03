import Link from 'next/link';
import HeroIntro from '@/components/sections/HeroIntro';
import PortfolioTriple from '@/components/clients/PortfolioTriple';

export default function PortfolioPage() {
  return (
    <main className="min-h-screen text-white bg-black">
      <div
        className="-py-10 md:py-0
          relative overflow-hidden
          /* --- kõrgus: mobiilis piisav, et pilt ilmuks; desktopil täisekraan --- */
          min-h-[80vh] md:min-h-screen

          /* --- taust: mobiilil cover/center; md+ peal sinu custom size/pos --- */
          bg-[url('/portfolio/ourclients.png')]
          bg-no-repeat bg-upper
          bg-[length:100%_auto]
          bg-[position:50%_470px]
          md:bg-[length:80%_auto] md:bg-[position:145%_0%]

          /* --- pealmised gradient-katted (veidi madalamad mobiilis) --- */
          before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-24 md:before:h-40
          before:bg-gradient-to-b before:from-black before:via-black/60 before:to-transparent
          after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-24 md:after:h-40
          after:bg-gradient-to-t after:from-black after:via-black/60 after:to-transparent
        "
      >
        <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8 py-10">
          <HeroIntro
            title="Portfolio"
            label="Latest Project: Imuripoisid"
            body={
              <>
                 For Leigri Puukoda, we designed and developed a completely new website that reflects their craftsmanship and attention to detail.  
  The goal was to capture the warmth and authenticity of woodwork while giving the brand a clean, professional online presence that works flawlessly on every device. <br /><br />
  • Next.js and Tailwind CSS <br />
  • Loading and fast performance <br />
  • Responsive layout and SEO-ready structure <br />
  • Smooth animations and clear visuals
</>
            }
            ctaHref="/clients/imuripoisid"
            ctaText="Read more"
            className="mt-0 md:mt-24"
          />

          {/* --- Portfolio kaardid --- */}
          {/* Mobiilis väiksem ülemine polster, md+ peal sinu suur (et hero ja kaardid ei kattuks) */}
          <div className="mt-10 space-y-8 pt-56 md:pt-[400px] pb-10">
            <PortfolioTriple
              title="Sixapples"
              siteLabel="www.sixapples.ee"
              siteHref="https://sixapples.ee"
              readMoreHref="https://duocom2.vercel.app/blog/sixapples-ee-new-website-by-duocom"
              images={[
                { src: '/backgrounds/sixmockup.jpg' },  // vasak suur
                { src: '/backgrounds/sixmockup2.jpg' }, // parem-ülemine
                { src: '/backgrounds/sixmockup3.png' }, // parem-alumine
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
      </div>
    </main>
  );
}
