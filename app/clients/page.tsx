import Link from 'next/link';
import HeroIntro from '@/components/sections/HeroIntro';
import PortfolioTriple from '@/components/clients/PortfolioTriple';

export default function PortfolioPage() {
  return (
    <main className="min-h-screen text-white bg-black">
      <div
        className="
    relative min-h-screen overflow-hidden
    bg-[url('/backgrounds/portfoliobg2.jpg')]
    bg-no-repeat
    bg-[length:100%_auto]        /* tee taust suuremaks, et oleks mida nihutada */
    bg-[position:30%_50%]       /* nihuta X-suunas üle parema ääre */
    md:bg-[length:80%_auto] md:bg-[position:145%_0%]
    before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-40
    before:bg-gradient-to-b before:from-black before:via-black/60 before:to-transparent
    after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-40
    after:bg-gradient-to-t after:from-black after:via-black/60 after:to-transparent
  "
      >
        <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8 py-10">
          <HeroIntro
            title="Portfolio"
            label="Latest Project: Imuripoisid"
            body={
              <>
                This project involved creating a modern, responsive website that blends clean design
                with smooth functionality. We focused on user experience, visual clarity, and performance
                across all devices. <br /><br />
                • Visual design and layout (Figma) <br />
                • Front-end development (e.g. Next.js) <br />
                • Responsive structure for all devices <br />
                • Speed optimization and SEO-ready setup
              </>
            }
            ctaHref="/clients/imuripoisid"
            ctaText="Read more"
            className="mt-16 md:mt-24"
          />

          {/* --- Portfolio kaardid (demo) --- */}
          <div className="mt-10 space-y-8 pt-[400px] pb-10">
            <PortfolioTriple
              title="Sixapples"
              siteLabel="www.sixapples.ee"
              siteHref="https://sixapples.ee"
              readMoreHref="/clients/intweb"
              images={[
                { src: '/backgrounds/sixmockup.jpg' }, // vasak suur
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
              readMoreHref="/clients/intweb"
              images={[
                { src: '/backgrounds/leigrimockup6.jpg' }, // vasak suur
                { src: '/backgrounds/leigrimockup5.jpg' }, // parem-ülemine
                { src: '/backgrounds/leigrimockup7.png' }, // parem-alumine
              ]}
            />
          </div>
          <div className="mt-10 space-y-8 py-10">
            <PortfolioTriple
              title="Puidubutiik"
              siteLabel="www.puidubutiik.ee"
              siteHref="https://puidubutiik.ee"
              readMoreHref="/clients/intweb"
              images={[
                { src: '/backgrounds/portfoliobg.jpg' }, // vasak suur
                { src: '/backgrounds/portfoliobg.jpg' }, // parem-ülemine
                { src: '/backgrounds/portfoliobg.jpg' }, // parem-alumine
              ]}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
