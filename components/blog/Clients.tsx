'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import CardShell from '@/components/ui/CardShell';
import HorizontalSlider from '@/components/ui/HorizontalSlider';

type ClientCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image: string;
};

const demo: ClientCard = {
  slug: 'client-node-hosting',
  title: 'Affordable NodeJS Hosting – What You Need to Know',
  excerpt:
    'When building a web application, the question of hosting inevitably comes up ipsum ibrum jne.',
  category: 'client-case',
  author: 'Erik@duocom.ee',
  image: '/backgrounds/duocomabout.png',
};

const items: ClientCard[] = Array.from({ length: 8 }).map((_, i) => ({
  ...demo,
  slug: `${demo.slug}-${i}`,
}));

export default function Clients({ data = items }: { data?: ClientCard[] }) {
  return (
    <section className="py-12 text-white">
      <div className="mx-auto max-w-[1200px] px-5 md:px-0">
        <SectionTitle>Clients</SectionTitle>

        {/* 📱 mobiilis külgpadi nooltele; desktopis 0 */}
        <HorizontalSlider pad={false} className="mt-8 px-5 sm:px-0" gapClass="gap-6">
          {data.map((p) => (
            <Link key={p.slug} href={`/clients/${p.slug}`} className="block group">
              <CardShell
                className="
                  shrink-0
                  mx-auto sm:mx-0
                  w-[72vw] xs:w-[76vw]     /* 📱 kitsam kaart → nooled mahuvad kõrval ja naaberkaart paistab */
                  sm:w-[420px] md:w-[520px] /* 💻 jääb samaks nagu enne */
                  p-3 sm:p-4
                "
              >
                {/* 📱 pilt üleval, tekst all; 💻 sama stiil (ühtne visuaal) */}
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  <div className="relative h-[160px] xs:h-[170px] sm:h-[200px] md:h-[220px] rounded-[12px] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="pr-0">
                    <span className="text-xs text-[#AFAFAF]">{p.category}</span>

                    <h4 className="text-white text-[18px] sm:text-[20px] md:text-[22px] leading-[24px] sm:leading-[27px] md:leading-[30px] mt-1 line-clamp-2">
                      {p.title}
                    </h4>

                    <p className="text-[#AFAFAF] text-[14px] sm:text-[16px] leading-[20px] sm:leading-[22px] mt-1 line-clamp-2">
                      {p.excerpt}
                    </p>

                    <div className="mt-2 text-xs sm:text-[12px] text-[#AFAFAF]">
                      {p.author}
                    </div>
                  </div>
                </div>
              </CardShell>
            </Link>
          ))}
        </HorizontalSlider>
      </div>
    </section>
  );
}
