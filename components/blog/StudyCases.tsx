'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import CardShell from '@/components/ui/CardShell';
import HorizontalSlider from '@/components/ui/HorizontalSlider';

type CaseCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
};

const demo: CaseCard = {
  slug: 'case-node-hosting',
  title: 'Affordable NodeJS Hosting – What You Need to Know',
  excerpt:
    'When building a web application, the question of hosting inevitably comes up ipsum ibrum jne.',
  category: 'nodejs-hosting',
  date: '07/22/2025',
  author: 'Erik@duocom.ee',
  image: '/backgrounds/duocomabout.png',
};

const items: CaseCard[] = Array.from({ length: 8 }).map((_, i) => ({
  ...demo,
  slug: demo.slug + '-' + i,
}));

export default function StudyCases({ data = items }: { data?: CaseCard[] }) {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-[1200px] px-4 md:px-0">
        <SectionTitle>Study cases</SectionTitle>

        {/* 📱 mobiilis külgpadi nooledele; desktopis jääb nagu enne */}
        <HorizontalSlider pad={false} className="mt-6 px-5 sm:px-0">
          {data.map((p) => (
            <Link key={p.slug} href={`/cases/${p.slug}`} className="group block">
              <CardShell
                className="
                  shrink-0
                  mx-auto sm:mx-0                  /* 📱 hoia kaart keskel */
                  w-[72vw]                          /* 📱 kitsam kaart → nooled mahuvad kõrvale */
                  xs:w-[76vw]
                  sm:w-[420px] md:w-[520px]         /* 💻 ei muutu */
                  p-3 sm:p-4
                "
              >
                {/* pilt üleval, tekst all */}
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

                    <p className="text-[#AFAFAF] text-[14px] sm:text-[16px] md:text-[16px] leading-[20px] sm:leading-[22px] mt-1 line-clamp-2">
                      {p.excerpt}
                    </p>

                    <div className="mt-2 text-xs sm:text-[12px] text-[#AFAFAF] flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="truncate max-w-[60%] sm:max-w-none">{p.author}</span>
                      <span className="opacity-60">{p.date}</span>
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
